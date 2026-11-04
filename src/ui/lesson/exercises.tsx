/**
 * Alıştırma bileşenleri. Her bileşen cevabı kendisi değerlendirir ve
 * `onChecked` ile gerekçeli bir sonuç (Verdict) döndürür; geri bildirim
 * paneli ve "devam" akışı LessonPlayer/PracticeSession tarafından yönetilir.
 */
import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../state/AppContext';
import { checkTypedAnswer, directionOf, sequenceEquals, shuffle } from '../../lib/text';
import { AudioButton, LBlock, LetterKeys, Notice, Txt } from '../components/common';
import { ckbLatinPrimary, isCkb, useCkbScript } from '../ckbScript';

/** Soranî Latin yazımında standart klavyede olmayan harfler (Arap harfiyle yazmak da kabul edilir). */
const CKB_LATIN_KEYS = ['ê', 'î', 'û', 'ç', 'ş', 'ř', 'ł', 'ḧ', 'ẍ'];
import { useAudioVersion, useLText } from '../hooks';
import type { Exercise, LText } from '../../content/schema';

export interface Verdict {
  correct: boolean;
  skipped?: boolean;
  answer: string;
  /** Seçilen yanlış seçeneğin ya da bilinen hatanın gerekçesi */
  why?: LText;
  canonical?: { text: string; lang: string };
  reason?: 'marks' | 'keyboard_variant' | 'alternative' | 'pair_mistakes';
}

interface Props<E extends Exercise> {
  exercise: E;
  locked: boolean;
  onChecked: (v: Verdict) => void;
}

export function ExerciseView(props: Props<Exercise>) {
  const ex = props.exercise;
  return (
    <div className="exercise" data-exercise-type={ex.type} data-exercise-id={ex.id}>
      <ExerciseHeader exercise={ex} />
      {ex.type === 'multiple_choice' && <MultipleChoice {...props} exercise={ex} />}
      {ex.type === 'listen_choose' && <ListenChoose {...props} exercise={ex} />}
      {ex.type === 'true_false' && <TrueFalse {...props} exercise={ex} />}
      {ex.type === 'build' && <Build {...props} exercise={ex} />}
      {ex.type === 'type_answer' && <TypeAnswer {...props} exercise={ex} />}
      {ex.type === 'match_pairs' && <MatchPairs {...props} exercise={ex} />}
    </div>
  );
}

function ExerciseHeader({ exercise }: { exercise: Exercise }) {
  const { t } = useTranslation();
  return (
    <header className="exercise-head">
      <span className="tag">{t(`skills.${exercise.skill}`)}</span>
      <LBlock value={exercise.prompt} as="h2" className="exercise-prompt" />
      {exercise.stimulus && (
        <div className="stimulus">
          <Txt text={exercise.stimulus.text} lang={exercise.stimulus.lang} className={exercise.stimulus.lang === 'und' ? 'stimulus-emoji' : 'stimulus-text'} />
          {exercise.stimulus.lang !== 'und' && <AudioButton text={exercise.stimulus.text} lang={exercise.stimulus.lang} />}
        </div>
      )}
    </header>
  );
}

function CheckButton({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  const { t } = useTranslation();
  return <button type="button" className="btn btn-primary btn-check" disabled={disabled} onClick={onClick}>{t('exercise.check')}</button>;
}

function Choices({ options, correct, locked, selected, onSelect }: {
  options: { id: string; text: string; lang: string }[]; correct: string; locked: boolean; selected?: string; onSelect: (id: string) => void;
}) {
  const { t } = useTranslation();
  const order = useMemo(() => shuffle(options), [options]);
  return (
    <div className="choices" role="radiogroup" aria-label={t('exercise.options')}>
      {order.map((o) => {
        const state = locked ? (o.id === correct ? 'correct' : o.id === selected ? 'wrong' : '') : o.id === selected ? 'selected' : '';
        return (
          <button key={o.id} type="button" role="radio" aria-checked={selected === o.id} disabled={locked}
            className={`choice ${state}`} onClick={() => onSelect(o.id)}>
            <Txt text={o.text} lang={o.lang} />
          </button>
        );
      })}
    </div>
  );
}

function MultipleChoice({ exercise, locked, onChecked }: Props<Extract<Exercise, { type: 'multiple_choice' }>>) {
  const [sel, setSel] = useState<string>();
  const check = () => {
    const opt = exercise.options.find((o) => o.id === sel)!;
    const right = exercise.options.find((o) => o.id === exercise.correct)!;
    onChecked({ correct: sel === exercise.correct, answer: opt.text, why: opt.why, canonical: { text: right.text, lang: right.lang } });
  };
  return (
    <>
      <Choices options={exercise.options} correct={exercise.correct} locked={locked} selected={sel} onSelect={setSel} />
      {!locked && <CheckButton disabled={!sel} onClick={check} />}
    </>
  );
}

/** Ses gerektiren alıştırma için ses yoksa dürüstçe atla (puana sayılmaz). */
function AudioRequired({ lang, onSkip }: { lang: string; onSkip: () => void }) {
  const { t } = useTranslation();
  const { bundle, profile } = useApp();
  const name = bundle.languages.get(lang)?.names[profile?.uiLang ?? 'tr'] ?? lang;
  return (
    <Notice kind="warn">
      <p>{t('exercise.needsAudio', { lang: name })}</p>
      <button type="button" className="btn btn-secondary" onClick={onSkip}>{t('exercise.skip')}</button>
    </Notice>
  );
}

function ListenChoose({ exercise, locked, onChecked }: Props<Extract<Exercise, { type: 'listen_choose' }>>) {
  const { t } = useTranslation();
  const { audio } = useApp();
  useAudioVersion();
  const [sel, setSel] = useState<string>();
  if (!audio.canPlay(exercise.audio.text, exercise.audio.lang)) {
    return <AudioRequired lang={exercise.audio.lang} onSkip={() => onChecked({ correct: false, skipped: true, answer: '' })} />;
  }
  const check = () => {
    const opt = exercise.options.find((o) => o.id === sel)!;
    const right = exercise.options.find((o) => o.id === exercise.correct)!;
    onChecked({ correct: sel === exercise.correct, answer: opt.text, why: opt.why, canonical: { text: right.text, lang: right.lang } });
  };
  return (
    <>
      <div className="listen-box">
        <AudioButton text={exercise.audio.text} lang={exercise.audio.lang} slowToggle autoPlay label={t('exercise.listen')} />
        <span className="muted">{t('exercise.listenAgainHint')}</span>
      </div>
      <Choices options={exercise.options} correct={exercise.correct} locked={locked} selected={sel} onSelect={setSel} />
      {!locked && <CheckButton disabled={!sel} onClick={check} />}
    </>
  );
}

function TrueFalse({ exercise, locked, onChecked }: Props<Extract<Exercise, { type: 'true_false' }>>) {
  const { t } = useTranslation();
  const [sel, setSel] = useState<boolean>();
  return (
    <>
      <LBlock value={exercise.statement} className="statement" />
      <div className="choices two" role="radiogroup" aria-label={t('exercise.options')}>
        {[true, false].map((v) => {
          const state = locked ? (v === exercise.answer ? 'correct' : v === sel ? 'wrong' : '') : v === sel ? 'selected' : '';
          return (
            <button key={String(v)} type="button" role="radio" aria-checked={sel === v} disabled={locked} className={`choice ${state}`} onClick={() => setSel(v)}>
              {v ? `✓ ${t('exercise.true')}` : `✗ ${t('exercise.false')}`}
            </button>
          );
        })}
      </div>
      {!locked && (
        <CheckButton disabled={sel === undefined} onClick={() => onChecked({
          correct: sel === exercise.answer, answer: sel ? t('exercise.true') : t('exercise.false'),
          canonical: { text: exercise.answer ? t('exercise.true') : t('exercise.false'), lang: 'und' },
        })} />
      )}
    </>
  );
}

function Build({ exercise, locked, onChecked }: Props<Extract<Exercise, { type: 'build' }>>) {
  const { t } = useTranslation();
  const tiles = useMemo(() => shuffle(exercise.tiles.map((text, i) => ({ text, i }))), [exercise]);
  const [picked, setPicked] = useState<number[]>([]);
  const sep = exercise.unit === 'words' ? ' ' : '';
  const ckbScript = useCkbScript();
  const dir = isCkb(exercise.lang) && ckbLatinPrimary(ckbScript) ? 'ltr' : directionOf(exercise.lang);
  const built = picked.map((i) => exercise.tiles[i]);
  const joined = built.join(sep);
  const check = () => {
    const ok = exercise.answers.some((a) => sequenceEquals(a, built));
    onChecked({ correct: ok, answer: joined, canonical: { text: exercise.answers[0].join(sep), lang: exercise.lang } });
  };
  return (
    <>
      <div className={`build-answer ${dir === 'rtl' ? 'script-arab' : ''}`} lang={exercise.lang} dir={dir} aria-live="polite" aria-label={t('exercise.yourAnswer')}>
        {picked.length === 0 && <span className="muted placeholder">{t('exercise.tapTiles')}</span>}
        {picked.map((i, pos) => (
          <button key={`${i}-${pos}`} type="button" className="tile placed" disabled={locked}
            onClick={() => setPicked((p) => p.filter((_, k) => k !== pos))} aria-label={t('exercise.removeTile', { tile: exercise.tiles[i] })}>
            <Txt text={exercise.tiles[i]} lang={exercise.lang} />
          </button>
        ))}
        {exercise.unit !== 'words' && picked.length > 1 && <span className="build-preview" aria-hidden="true">= {joined}</span>}
      </div>
      <div className="tiles" lang={exercise.lang} dir={dir} role="group" aria-label={t('exercise.tiles')}>
        {tiles.map(({ text, i }) => (
          <button key={i} type="button" className="tile" disabled={locked || picked.includes(i)} onClick={() => setPicked((p) => [...p, i])}>
            <Txt text={text} lang={exercise.lang} />
          </button>
        ))}
      </div>
      {!locked && <CheckButton disabled={picked.length === 0} onClick={check} />}
    </>
  );
}

function TypeAnswer({ exercise, locked, onChecked }: Props<Extract<Exercise, { type: 'type_answer' }>>) {
  const { t } = useTranslation();
  const { audio, bundle } = useApp();
  useAudioVersion();
  const [value, setValue] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const baseLang = exercise.lang.split('-')[0];
  const ckbScript = useCkbScript();
  const ckbLatin = isCkb(exercise.lang) && ckbLatinPrimary(ckbScript);
  const dir = ckbLatin ? 'auto' : directionOf(exercise.lang);
  const keys = ckbLatin ? CKB_LATIN_KEYS : exercise.keyboard;
  if (exercise.mode === 'dictation' && exercise.audio && !audio.canPlay(exercise.audio.text, exercise.audio.lang)) {
    return <AudioRequired lang={exercise.audio.lang} onSkip={() => onChecked({ correct: false, skipped: true, answer: '' })} />;
  }
  const insert = (k: string) => {
    const el = input.current;
    if (!el) { setValue((v) => v + k); return; }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + k + value.slice(end);
    setValue(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start + k.length, start + k.length); });
  };
  const check = () => {
    const v = checkTypedAnswer(value, exercise, bundle.languages.get(baseLang)?.caseLocale);
    const canonical = { text: exercise.answers[0], lang: exercise.lang };
    if (v.status === 'correct') {
      onChecked({ correct: true, answer: value, canonical, reason: v.note ?? (v.alternative ? 'alternative' : undefined) });
    } else if (v.status === 'near_miss') {
      onChecked({ correct: false, answer: value, canonical, why: v.why, reason: v.reason === 'marks' ? 'marks' : undefined });
    } else {
      onChecked({ correct: false, answer: value, canonical });
    }
  };
  return (
    <>
      {exercise.mode === 'dictation' && exercise.audio && (
        <div className="listen-box">
          <AudioButton text={exercise.audio.text} lang={exercise.audio.lang} slowToggle autoPlay label={t('exercise.listen')} />
        </div>
      )}
      <form className="type-form" onSubmit={(e) => { e.preventDefault(); if (!locked && value.trim()) check(); }}>
        <label className="sr-only" htmlFor={`in-${exercise.id}`}>{t('exercise.yourAnswer')}</label>
        <input id={`in-${exercise.id}`} ref={input} className={`text-input ${dir === 'rtl' ? 'script-arab' : ''}`} lang={baseLang} dir={dir}
          value={value} onChange={(e) => setValue(e.target.value)} disabled={locked}
          autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} placeholder={t('exercise.typeHere')} />
        {!locked && <LetterKeys keys={keys} onKey={insert} lang={ckbLatin ? 'ckb-Latn' : baseLang} />}
        {!locked && <button type="submit" className="btn btn-primary btn-check" disabled={!value.trim()}>{t('exercise.check')}</button>}
      </form>
    </>
  );
}

function MatchPairs({ exercise, locked, onChecked }: Props<Extract<Exercise, { type: 'match_pairs' }>>) {
  const { t } = useTranslation();
  const lefts = useMemo(() => shuffle(exercise.pairs.map((p, i) => ({ ...p.left, i }))), [exercise]);
  const rights = useMemo(() => shuffle(exercise.pairs.map((p, i) => ({ ...p.right, i }))), [exercise]);
  const [left, setLeft] = useState<number>();
  const [matched, setMatched] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [flash, setFlash] = useState<number>();

  const pickRight = (i: number) => {
    if (left === undefined) return;
    if (left === i) {
      const next = [...matched, i];
      setMatched(next);
      setLeft(undefined);
      if (next.length === exercise.pairs.length) {
        onChecked({
          correct: mistakes === 0, answer: t('exercise.pairsMistakes', { count: mistakes }),
          reason: mistakes ? 'pair_mistakes' : undefined,
        });
      }
    } else {
      setMistakes((m) => m + 1);
      setFlash(i);
      setTimeout(() => setFlash(undefined), 600);
    }
  };

  return (
    <div className="match">
      <p className="sr-only" aria-live="polite">{t('exercise.pairsProgress', { done: matched.length, total: exercise.pairs.length })}</p>
      <div className="match-col" role="group" aria-label={t('exercise.leftColumn')}>
        {lefts.map((x) => (
          <button key={x.i} type="button" className={`choice ${matched.includes(x.i) ? 'correct' : left === x.i ? 'selected' : ''}`}
            disabled={locked || matched.includes(x.i)} aria-pressed={left === x.i} onClick={() => setLeft(x.i)}>
            <Txt text={x.text} lang={x.lang} />
          </button>
        ))}
      </div>
      <div className="match-col" role="group" aria-label={t('exercise.rightColumn')}>
        {rights.map((x) => (
          <button key={x.i} type="button" className={`choice ${matched.includes(x.i) ? 'correct' : flash === x.i ? 'wrong' : ''}`}
            disabled={locked || matched.includes(x.i) || left === undefined} onClick={() => pickRight(x.i)}>
            <Txt text={x.text} lang={x.lang} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Kontrolden sonra gösterilen gerekçeli geri bildirim paneli. */
export function Feedback({ verdict, exercise, onContinue }: { verdict: Verdict; exercise: Exercise; onContinue: () => void }) {
  const { t } = useTranslation();
  const { resolve } = useLText();
  const btn = useRef<HTMLButtonElement>(null);
  if (verdict.skipped) {
    return (
      <div className="feedback feedback-skip" role="status">
        <p>{t('exercise.skipped')}</p>
        <button ref={btn} type="button" className="btn btn-primary" onClick={onContinue} autoFocus>{t('common.continue')}</button>
      </div>
    );
  }
  const why = verdict.why ? resolve(verdict.why) : undefined;
  const explanation = resolve(exercise.explanation);
  return (
    <div className={`feedback ${verdict.correct ? 'feedback-ok' : 'feedback-bad'}`} role="status" aria-live="assertive">
      <h3>{verdict.correct ? `✓ ${t('exercise.correct')}` : `✗ ${t('exercise.incorrect')}`}</h3>
      {!verdict.correct && verdict.canonical && verdict.canonical.lang !== 'und' && (
        <p>{t('exercise.correctAnswer')}: <strong><Txt text={verdict.canonical.text} lang={verdict.canonical.lang} /></strong></p>
      )}
      {!verdict.correct && verdict.canonical?.lang === 'und' && <p>{t('exercise.correctAnswer')}: <strong>{verdict.canonical.text}</strong></p>}
      {!verdict.correct && verdict.answer && verdict.reason !== 'pair_mistakes' && (
        <p className="small">{t('exercise.yourAnswer')}: <bdi className="strike">{verdict.answer}</bdi></p>
      )}
      {why && <p className="why"><strong>{t('exercise.why')}</strong> <Txt text={why.text} lang={why.lang} /></p>}
      {verdict.reason === 'marks' && <p className="why">{t('exercise.marksHint')}</p>}
      {verdict.reason === 'keyboard_variant' && <p className="small">{t('exercise.keyboardVariant')}</p>}
      {verdict.reason === 'alternative' && verdict.canonical && (
        <p className="small">{t('exercise.alsoCorrect')}: <Txt text={verdict.canonical.text} lang={verdict.canonical.lang} /></p>
      )}
      {verdict.reason === 'pair_mistakes' && <p className="small">{verdict.answer}</p>}
      {explanation.text && <p className="explanation"><Txt text={explanation.text} lang={explanation.lang} /></p>}
      <button ref={btn} type="button" className="btn btn-primary" onClick={onContinue} autoFocus>{t('common.continue')}</button>
    </div>
  );
}
