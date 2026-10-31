import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { useApp, useActiveCourse, useCourseLessons } from '../../state/AppContext';
import { foldMarks } from '../../lib/text';
import { GrammarTopicView, LetterCard, WordCard } from '../components/content';
import { LBlock, Notice, Recorder, AudioButton, Txt } from '../components/common';
import { useLanguageName, useLText } from '../hooks';
import type { LText, Lesson } from '../../content/schema';

/** Etkileşimli alfabe panosu. Kursa özgü karşılaştırma notları varsa onları da gösterir. */
export function AlphabetPage() {
  const { t } = useTranslation();
  const { lang: langParam } = useParams();
  const { bundle } = useApp();
  const { course } = useActiveCourse();
  useCourseLessons(course?.id); // kursa özgü harf notları derslerden gelir
  const langName = useLanguageName();
  const code = langParam ?? course?.target;
  const language = code ? bundle.languages.get(code) : undefined;
  const [filter, setFilter] = useState<'all' | 'vowel' | 'consonant'>('all');

  const notes = useMemo(() => {
    const m = new Map<string, { relation: 'same' | 'similar' | 'different' | 'new'; note: LText; words: string[] }>();
    if (!course || course.target !== code) return m;
    for (const lesson of bundle.lessons.values()) {
      if (lesson.courseId !== course.id) continue;
      for (const s of lesson.sections) if (s.type === 'letters') s.letters.forEach((x) => m.set(x.letterId, { relation: x.relation, note: x.note, words: x.words }));
    }
    return m;
  }, [bundle, course, code]);

  if (!language) return <Notice kind="info">{t('common.chooseCourse')} <Link to="/courses">{t('areas.lessons')}</Link></Notice>;
  const letters = language.alphabet.filter((c) => filter === 'all' || (filter === 'vowel' ? c.kind === 'vowel' : c.kind !== 'vowel'));
  return (
    <div>
      <h1>{t('alphabet.title', { lang: langName(language.code) })}</h1>
      <p className="lead">{t('alphabet.intro', { count: language.alphabet.length, dir: t(`alphabet.dir.${language.direction}`) })}</p>
      {language.variety && <p className="small muted">{language.variety}</p>}
      <div className="row gap wrap" role="group" aria-label={t('alphabet.filter')}>
        {(['all', 'vowel', 'consonant'] as const).map((f) => (
          <button key={f} type="button" className={`btn btn-small ${filter === f ? 'btn-primary' : 'btn-ghost'}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{t(`alphabet.filters.${f}`)}</button>
        ))}
      </div>
      <div className="letter-grid">
        {letters.map((ch) => {
          const n = notes.get(ch.id);
          return <LetterCard key={ch.id} letter={ch} language={language} relation={n?.relation} note={n?.note} wordIds={n?.words} />;
        })}
      </div>
    </div>
  );
}

type ExplanationSection = Extract<Lesson['sections'][number], { type: 'explanation' }>;
/** Dilbilgisi sayfasında gösterilmeyen üniteler: alfabe, Latin harf tanıtımı ve hikâyeler */
const NON_GRAMMAR_UNIT = /\.(sbc|lida|lat)$|\.a0\.u1$/;

/** Dilbilgisi: kursun ayrı konu listesi (varsa) + derslerdeki dilbilgisi anlatımları, seviye ve üniteye göre. */
export function GrammarPage() {
  const { t } = useTranslation();
  const { bundle } = useApp();
  const { course } = useActiveCourse();
  const ready = useCourseLessons(course?.id);
  const { l } = useLText();
  const [open, setOpen] = useState<string>();
  const levels = useMemo(() => {
    if (!course || !ready) return [];
    return course.levels.map((lv) => ({
      code: lv.code,
      units: lv.units.filter((u) => !NON_GRAMMAR_UNIT.test(u.id)).map((u) => ({
        unit: u,
        isGrammar: /\.g\d+$/.test(u.id),
        lessons: u.lessons.flatMap((ref) => {
          const lesson = bundle.lessons.get(ref.id);
          const expl = lesson?.sections.find((x): x is ExplanationSection => x.type === 'explanation');
          return lesson && expl ? [{ lesson, expl }] : [];
        }),
      })).filter((u) => u.lessons.length > 0),
    })).filter((lv) => lv.units.length > 0);
  }, [bundle, course, ready]);
  if (!course) return <Notice kind="info">{t('common.chooseCourse')}</Notice>;
  const empty = course.grammarTopics.length === 0 && levels.length === 0;
  return (
    <div>
      <h1>{t('areas.grammar')}</h1>
      {empty && ready && <Notice kind="info">{t('grammar.none')}</Notice>}
      {course.grammarTopics.map((g) => (
        <section key={g.id} className="card">
          <h2><button type="button" className="link-btn" aria-expanded={open === g.id} onClick={() => setOpen(open === g.id ? undefined : g.id)}>{l(g.title)}</button></h2>
          {open === g.id && <GrammarTopicView topic={g} targetLang={course.target} />}
        </section>
      ))}
      {levels.length > 0 && <p className="lead">{t('grammar.fromLessons')}</p>}
      {levels.map((lv) => (
        <section key={lv.code} aria-labelledby={`gr-${lv.code}`}>
          <h2 id={`gr-${lv.code}`}>{lv.code}</h2>
          {lv.units.map(({ unit, isGrammar, lessons }) => (
            <section key={unit.id} className="card">
              <h3>
                <button type="button" className="link-btn" aria-expanded={open === unit.id} onClick={() => setOpen(open === unit.id ? undefined : unit.id)}>
                  {unit.icon && <span aria-hidden="true">{unit.icon} </span>}{l(unit.title)}
                </button>
                {isGrammar && <> <span className="tag tag-info">{t('grammar.grammarUnit')}</span></>}
              </h3>
              {open === unit.id && lessons.map(({ lesson, expl }) => (
                <div key={lesson.id} className="grammar-lesson">
                  <h4>{l(lesson.title)}</h4>
                  <div className="prose">
                    {expl.paragraphs.map((p, i) => <LBlock key={i} value={p} />)}
                    {expl.callout && <aside className="callout"><LBlock value={expl.callout} as="span" /></aside>}
                  </div>
                  <Link className="btn btn-small btn-ghost" to={`/lesson/${lesson.id}`}>{t('grammar.openLesson')} <span className="arrow" aria-hidden="true">→</span></Link>
                </div>
              ))}
            </section>
          ))}
        </section>
      ))}
    </div>
  );
}

/** Çift yönlü sözlük: hedef dilde ya da ana dildeki karşılıkta arama. */
const WORDS_PAGE = 120;

export function WordsPage() {
  const { t } = useTranslation();
  const { bundle } = useApp();
  const { course } = useActiveCourse();
  const [q, setQ] = useState('');
  const [dir, setDir] = useState<'target' | 'source'>('target');
  const [tag, setTag] = useState('');
  // Binlerce kart birden çizilmesin (telefonlar ve testler için ağır): ilk sayfa + "daha fazla"
  const [limit, setLimit] = useState(WORDS_PAGE);
  const langName = useLanguageName();
  if (!course) return <Notice kind="info">{t('common.chooseCourse')}</Notice>;
  const entries = [...(bundle.lexicons.get(course.target)?.values() ?? [])];
  const tags = [...new Set(entries.flatMap((e) => e.tags))].sort();
  const needle = foldMarks(q.trim().toLocaleLowerCase());
  const results = entries.filter((e) => {
    if (tag && !e.tags.includes(tag)) return false;
    if (!needle) return true;
    if (dir === 'target') {
      return [e.lemma, e.translit ?? '', ...e.forms.map((f) => f.form)].some((x) => foldMarks(x.toLocaleLowerCase()).includes(needle));
    }
    return e.senses.some((s) => (s.glosses[course.source] ?? []).some((g) => foldMarks(g.toLocaleLowerCase()).includes(needle)));
  });
  return (
    <div>
      <h1>{t('words.title')}</h1>
      <div className="search-bar">
        <div className="row gap" role="group" aria-label={t('words.direction')}>
          <button type="button" className={`btn btn-small ${dir === 'target' ? 'btn-primary' : 'btn-ghost'}`} aria-pressed={dir === 'target'} onClick={() => setDir('target')}>{langName(course.target)} <span className="arrow" aria-hidden="true">→</span> {langName(course.source)}</button>
          <button type="button" className={`btn btn-small ${dir === 'source' ? 'btn-primary' : 'btn-ghost'}`} aria-pressed={dir === 'source'} onClick={() => setDir('source')}>{langName(course.source)} <span className="arrow" aria-hidden="true">→</span> {langName(course.target)}</button>
        </div>
        <label className="sr-only" htmlFor="word-search">{t('words.search')}</label>
        <input id="word-search" type="search" className="text-input" value={q} onChange={(e) => { setQ(e.target.value); setLimit(WORDS_PAGE); }} placeholder={t('words.search')}
          lang={dir === 'target' ? course.target : course.source} dir="auto" />
        <label className="sr-only" htmlFor="word-tag">{t('words.topic')}</label>
        <select id="word-tag" className="text-input" value={tag} onChange={(e) => { setTag(e.target.value); setLimit(WORDS_PAGE); }}>
          <option value="">{t('words.allTopics')}</option>
          {tags.map((x) => <option key={x} value={x}>{t(`topics.${x}`, { defaultValue: x })}</option>)}
        </select>
      </div>
      <p className="small muted" aria-live="polite">{t('words.count', { count: results.length })}</p>
      <div className="word-grid">
        {results.slice(0, limit).map((e) => <WordCard key={e.id} entry={e} lang={course.target} courseId={course.id} />)}
      </div>
      {results.length > limit && (
        <button type="button" className="btn" onClick={() => setLimit(limit + WORDS_PAGE)}>
          {t('words.more', { count: Math.min(WORDS_PAGE, results.length - limit) })}
        </button>
      )}
    </div>
  );
}

/** Derslerdeki konuşma çalışmalarının toplu listesi. */
export function SpeakingPage() {
  const { t } = useTranslation();
  const { bundle } = useApp();
  const { course } = useActiveCourse();
  const { l } = useLText();
  const lessonsReady = useCourseLessons(course?.id);
  if (!course) return <Notice kind="info">{t('common.chooseCourse')}</Notice>;
  if (!lessonsReady) return <p role="status" className="muted">{t('common.loading')}</p>;
  const lessons = [...bundle.lessons.values()].filter((x) => x.courseId === course.id);
  return (
    <div>
      <h1>{t('areas.speaking')}</h1>
      <Notice kind="info">{t('speaking.honest')}</Notice>
      {lessons.map((lesson) => lesson.sections.filter((s) => s.type === 'speaking').map((s) => s.type === 'speaking' && (
        <section key={lesson.id + s.id}>
          <h2>{l(lesson.title)}</h2>
          {s.prompts.map((p, i) => (
            <div key={i} className="speak-row card">
              <div className="row gap"><Txt text={p.text} lang={p.lang} className="speak-text" /><AudioButton text={p.text} lang={p.lang} slowToggle /></div>
              <LBlock value={p.translation} className="small muted" />
              <Recorder />
            </div>
          ))}
        </section>
      )))}
    </div>
  );
}
