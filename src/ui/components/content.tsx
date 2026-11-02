import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp } from '../../state/AppContext';
import { directionOf, positionalForms } from '../../lib/text';
import { addWordToReview } from '../../db/repo';
import { db } from '../../db/db';
import { AudioButton, LBlock, Txt } from './common';
import { ckbToLatin, isSentence, upperFirst } from '../../lib/ckbLatin';
import { ckbLatinPrimary, isCkb, useCkbScript } from '../ckbScript';
import { useLText } from '../hooks';
import type { AlphabetCharacter, GrammarTopic, Language, LText, Sentence, VocabularyEntry } from '../../content/schema';

export function LetterCard({ letter, language, relation, note, wordIds = [] }: {
  letter: AlphabetCharacter; language: Language; relation?: 'same' | 'similar' | 'different' | 'new'; note?: LText; wordIds?: string[];
}) {
  const { t } = useTranslation();
  const { bundle } = useApp();
  const lexicon = bundle.lexicons.get(language.code);
  const forms = language.script === 'Arab' ? positionalForms(letter.glyph, letter.joinsNext ?? false) : null;
  // Alfabe kartı yazının kendisini öğretir: harf her zaman asıl (Arap) yazısıyla gösterilir
  const glyphLang = language.script === 'Arab' ? `${language.code}-Arab` : language.code;
  return (
    <article className="letter-card card" aria-label={t('alphabet.letter', { letter: letter.glyph })}>
      <div className="letter-head">
        <Txt className="letter-glyph" lang={glyphLang} text={language.hasCase && letter.upper ? `${letter.upper} ${letter.glyph}` : letter.glyph} />
        <AudioButton text={letter.spoken ?? letter.name} lang={language.code} label={t('alphabet.playLetter', { letter: letter.glyph })} />
      </div>
      <dl className="letter-meta">
        <div><dt>{t('alphabet.name')}</dt><dd><Txt text={letter.name} lang={/[\u0600-\u06FF]/.test(letter.name) ? language.code : 'und'} /></dd></div>
        {letter.translit && <div><dt>{t('alphabet.translit')}</dt><dd dir="ltr">{letter.translit}</dd></div>}
        <div><dt>IPA</dt><dd dir="ltr" className="ipa">/{letter.ipa}/</dd></div>
        <div><dt>{t('alphabet.kind')}</dt><dd>{t(`alphabet.kinds.${letter.kind}`)}</dd></div>
      </dl>
      {forms && (
        <div className="forms" aria-label={t('alphabet.forms')}>
          {(['isolated', 'initial', 'medial', 'final'] as const).map((f) => (
            <div key={f} className="form-cell">
              <Txt className="form-glyph" lang={glyphLang} text={forms[f]} />
              <span className="small muted">{t(`alphabet.positions.${f}`)}</span>
            </div>
          ))}
          {letter.joinsNext === false && <p className="small form-note">{t('alphabet.nonJoining')}</p>}
        </div>
      )}
      {relation && <span className={`tag rel-${relation}`}>{t(`alphabet.relation.${relation}`)}</span>}
      {note && <LBlock value={note} className="small" />}
      {wordIds.length > 0 && (
        <ul className="chips" aria-label={t('alphabet.examples')}>
          {wordIds.map((id) => {
            const e = lexicon?.get(id) ?? [...bundle.lexicons.values()].find((m) => m.has(id))?.get(id);
            if (!e) return null;
            const lang = id.split('.')[0];
            return (
              <li key={id} className="chip">
                {e.image && <span aria-hidden="true">{e.image} </span>}
                <Txt text={e.lemma} lang={lang} /> <AudioButton text={e.lemma} lang={lang} />
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}

export function WordCard({ entry, lang, note, courseId, expanded: initiallyExpanded = false }: {
  entry: VocabularyEntry & { provenance?: { reviewStatus: 'draft' | 'needs_native_review' | 'native_reviewed' | 'expert_verified' } };
  lang: string; note?: LText; courseId?: string; expanded?: boolean;
}) {
  const { t } = useTranslation();
  const { profile } = useApp();
  const { resolve, primary } = useLText();
  const [expanded, setExpanded] = useState(initiallyExpanded);
  const cardId = profile && courseId ? `${profile.id}:${courseId}:word:${entry.id}` : undefined;
  const inReview = useLiveQuery(() => (cardId ? db.reviewCards.get(cardId).then(Boolean) : Promise.resolve(false)), [cardId], false);

  const glossFor = (glosses: Record<string, string[]>) => {
    const l = glosses[primary] ? primary : Object.keys(glosses).find((k) => k !== lang) ?? primary;
    return { text: (glosses[l] ?? []).join(', '), lang: l };
  };

  return (
    <article className="word-card card">
      <div className="word-head">
        {entry.image && <span className="word-image" aria-hidden="true">{entry.image}</span>}
        <div className="word-main">
          <Txt as="h2" className="word-lemma" text={entry.lemma} lang={lang} />
          <div className="word-sub small muted">
            {entry.translit && <span dir="ltr">{entry.translit} · </span>}
            {entry.ipa && <span dir="ltr" className="ipa">/{entry.ipa}/ · </span>}
            <span>{t(`pos.${entry.pos}`)}</span>
            {entry.gender && entry.gender !== 'none' && <span> · {t(`gender.${entry.gender}`)}</span>}
          </div>
        </div>
        <AudioButton text={entry.lemma} lang={lang} slowToggle />
      </div>
      <ol className="senses">
        {entry.senses.map((s) => {
          const g = glossFor(s.glosses);
          return (
            <li key={s.id}>
              <Txt text={g.text} lang={g.lang} />
              {s.context && <LBlock value={s.context} className="small muted" />}
            </li>
          );
        })}
      </ol>
      {note && <LBlock value={note} className="word-note" />}
      <div className="row gap wrap">
        {courseId && profile && (
          <button type="button" className="btn btn-small" disabled={inReview}
            onClick={() => addWordToReview(profile.id, courseId, entry.id)}>
            {inReview ? `✓ ${t('words.inReview')}` : `＋ ${t('words.addToReview')}`}
          </button>
        )}
        <button type="button" className="btn btn-small btn-ghost" aria-expanded={expanded} onClick={() => setExpanded((e) => !e)}>
          {expanded ? t('common.less') : t('common.more')}
        </button>
      </div>
      {expanded && (
        <div className="word-details">
          {entry.forms.length > 0 && (
            <section>
              <h3>{t('words.forms')}</h3>
              <ul>{entry.forms.map((f) => (
                <li key={f.form}><Txt text={f.form} lang={lang} /> <span className="small muted">({Object.values(f.features).join(', ')})</span> {f.note && <LBlock value={f.note} as="span" className="small" />}</li>
              ))}</ul>
            </section>
          )}
          {entry.examples.length > 0 && (
            <section>
              <h3>{t('words.examples')}</h3>
              <ul>{entry.examples.map((x) => {
                const tr = resolve(x.translations);
                return <li key={x.text}><Txt text={x.text} lang={lang} /> <AudioButton text={x.text} lang={lang} /> — <Txt text={tr.text} lang={tr.lang} />{x.source?.startsWith('tatoeba:') && <a className="small muted source-credit" href={`https://tatoeba.org/sentences/show/${x.source.slice(8)}`} target="_blank" rel="noreferrer"> · Tatoeba</a>}</li>;
              })}</ul>
            </section>
          )}
          {entry.related.length > 0 && (
            <section>
              <h3>{t('words.related')}</h3>
              <ul>{entry.related.map((r, i) => (
                <li key={i}>
                  <span className="tag">{t(`relation.${r.type}`)}</span>{' '}
                  {r.entryId && <Txt text={r.entryId.split('.').slice(1).join('.')} lang={lang} />}
                  {r.text && <Txt text={r.text} lang={r.lang ?? lang} />}
                  {r.note && <LBlock value={r.note} as="span" className="small" />}
                </li>
              ))}</ul>
            </section>
          )}
        </div>
      )}
    </article>
  );
}

const ROLE_KEYS = ['subject', 'verb', 'object', 'noun', 'adjective', 'izafe', 'suffix', 'root', 'copula', 'question', 'negation', 'particle', 'preposition', 'time', 'place', 'other'] as const;

export function SentenceView({ sentence, showLegend = false }: { sentence: Sentence; showLegend?: boolean }) {
  const { t } = useTranslation();
  const { resolve } = useLText();
  const text = sentence.segments.map((s) => s.text).join('');
  const tr = resolve(sentence.translations);
  const lit = sentence.literal ? resolve(sentence.literal) : undefined;
  const roles = [...new Set(sentence.segments.map((s) => s.role).filter(Boolean))];
  const ckbScript = useCkbScript();
  const latin = isCkb(sentence.lang) && ckbLatinPrimary(ckbScript);
  const lang = latin ? 'ckb-Latn' : sentence.lang;
  const dir = latin ? 'ltr' : directionOf(sentence.lang);
  return (
    <figure className="sentence card">
      <div className="row gap">
        <div>
          <p className={`sentence-text ${dir === 'rtl' ? 'script-arab' : ''}`} lang={lang} dir={dir}>
            <bdi>
              {sentence.segments.map((s, i) => (
                <span key={i} className={s.role ? `seg seg-${s.role}` : undefined} title={s.role ? t(`roles.${s.role}`) : undefined}>{latin ? (i === 0 && isSentence(text) ? upperFirst(ckbToLatin(s.text)) : ckbToLatin(s.text)) : s.text}</span>
              ))}
            </bdi>
          </p>
          {latin && ckbScript === 'both' && <p className="sentence-arab script-arab small muted" lang="ckb" dir="rtl">{text}</p>}
          {isCkb(sentence.lang) && ckbScript === 'arabLatin' && <p className="sentence-latin small muted" lang="ckb-Latn" dir="ltr">{isSentence(text) ? upperFirst(ckbToLatin(text)) : ckbToLatin(text)}</p>}
        </div>
        <AudioButton text={text} lang={sentence.lang} slowToggle />
      </div>
      <figcaption>
        <Txt text={tr.text} lang={tr.lang} />
        {lit && <div className="small muted">{t('sentence.literal')}: <Txt text={lit.text} lang={lit.lang} /></div>}
        {sentence.note && <LBlock value={sentence.note} className="small" />}
      </figcaption>
      {showLegend && roles.length > 0 && (
        <ul className="legend" aria-label={t('sentence.legend')}>
          {ROLE_KEYS.filter((r) => roles.includes(r)).map((r) => <li key={r}><span className={`seg seg-${r}`}>■</span> {t(`roles.${r}`)}</li>)}
        </ul>
      )}
    </figure>
  );
}

export function GrammarTopicView({ topic, targetLang }: { topic: GrammarTopic; targetLang: string }) {
  const { t } = useTranslation();
  const { resolve } = useLText();
  return (
    <div className="grammar">
      <LBlock value={topic.explanation} />
      <div className="rule-box"><strong>{t('grammar.rule')}:</strong> <LBlock value={topic.rule} as="span" /></div>
      <h4>{t('grammar.examples')}</h4>
      {topic.examples.map((s) => <SentenceView key={s.id} sentence={s} showLegend />)}
      {topic.comparison && (<><h4>{t('grammar.comparison')}</h4><LBlock value={topic.comparison} /></>)}
      {topic.table && (
        <table className="table">
          <caption>{resolve(topic.table.caption).text}</caption>
          <thead><tr>{topic.table.headers.map((h, i) => <th key={i} scope="col">{resolve(h).text}</th>)}</tr></thead>
          <tbody>{topic.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><bdi>{c}</bdi></td>)}</tr>)}</tbody>
        </table>
      )}
      {topic.commonMistakes.length > 0 && (
        <>
          <h4>{t('grammar.mistakes')}</h4>
          <ul className="mistakes">
            {topic.commonMistakes.map((m, i) => (
              <li key={i}>
                <span className="wrong"><Txt text={m.wrong} lang={targetLang} /></span> <span className="arrow" aria-hidden="true">→</span> <span className="right"><Txt text={m.right} lang={targetLang} /></span>
                <LBlock value={m.why} className="small" />
              </li>
            ))}
          </ul>
        </>
      )}
      {topic.exceptions.length > 0 && (
        <>
          <h4>{t('grammar.exceptions')}</h4>
          <ul>{topic.exceptions.map((e, i) => <li key={i}><LBlock value={e} as="span" /></li>)}</ul>
        </>
      )}
    </div>
  );
}
