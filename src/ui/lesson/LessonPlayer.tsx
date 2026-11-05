import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CkbEmbedContext, ckbLatinPrimary, isCkb, useCkbEmbed, useCkbScript } from '../ckbScript';
import { ckbToLatin } from '../../lib/ckbLatin';
import { useApp, useCourseLessons } from '../../state/AppContext';
import { completeLesson, enroll, markRelearn, recordAttempt, RELEARN_AFTER_LESSONS } from '../../db/repo';
import { LBlock, Notice, ProgressBar, Txt } from '../components/common';
import { ExerciseView, Feedback, type Verdict } from './exercises';
import { SectionView } from './sections';
import { ExplanationLang, useAudioVersion, useLanguageName, useLText } from '../hooks';
import { directionOf } from '../../lib/text';
import type { Exercise, Lesson, Section, Skill, TemplateSlot } from '../../content/schema';
import type { LessonProgress } from '../../db/db';

type Step =
  | { kind: 'intro' }
  | { kind: 'section'; section: Exclude<Section, { type: 'exercises' }> }
  | { kind: 'exercise'; section: Extract<Section, { type: 'exercises' }>; exercise: Exercise; retry: boolean };

interface Outcome { firstTry: boolean | null; skipped: boolean; assessment: boolean; skill: Skill; retryCorrect?: boolean; unanswered?: boolean }

export const TEMPLATE_SLOTS: TemplateSlot[] = [
  'objective', 'review', 'explanation', 'interactive', 'audio', 'vocabulary', 'grammar', 'sentences', 'listening',
  'reading_writing', 'speaking', 'translate_to_target', 'translate_to_source', 'assessment', 'feedback', 'summary',
];

export function buildSteps(lesson: Lesson): Step[] {
  const steps: Step[] = [{ kind: 'intro' }];
  for (const s of lesson.sections) {
    if (s.type === 'exercises') s.exercises.forEach((exercise) => steps.push({ kind: 'exercise', section: s, exercise, retry: false }));
    else steps.push({ kind: 'section', section: s });
  }
  return steps;
}

/** Değerlendirme bölümündeki ilk deneme başarısı; ses yüzünden atlananlar sayılmaz. */
export function computeScore(outcomes: Map<string, Outcome>) {
  const all = [...outcomes.values()].filter((o) => !o.skipped && o.firstTry !== null);
  const assess = all.filter((o) => o.assessment);
  const basis = assess.length ? assess : all;
  const score = basis.length ? basis.filter((o) => o.firstTry).length / basis.length : 0;
  const points = all.reduce((p, o) => p + (o.firstTry ? 10 : o.retryCorrect ? 5 : 0), 0);
  return { score, points, counted: basis.length };
}

/**
 * Öğrenci sayfalar arasında serbestçe atlayabilir. Cevaplanmadan geçilen alıştırmalar
 * dürüstlük için yanlış sayılır (yalnız değerlendirme puanını etkiler).
 */
export function markUnanswered(lesson: Lesson, outcomes: Map<string, Outcome>): number {
  let n = 0;
  for (const s of lesson.sections) {
    if (s.type !== 'exercises') continue;
    for (const e of s.exercises) {
      if (outcomes.has(e.id)) continue;
      outcomes.set(e.id, { firstTry: false, skipped: false, assessment: s.assessment, skill: e.skill, unanswered: true });
      n++;
    }
  }
  return n;
}

/** Adımın kalıcı anahtarı (yarım kalan dersi kaydedip geri yüklemek için) */
const stepKey = (s: Step) => (s.kind === 'intro' ? 'i' : s.kind === 'section' ? `s:${s.section.id}` : `e:${s.section.id}:${s.exercise.id}:${s.retry ? 1 : 0}`);

function stepsFromKeys(lesson: Lesson, keys: string[]): Step[] | undefined {
  const out: Step[] = [];
  for (const k of keys) {
    if (k === 'i') { out.push({ kind: 'intro' }); continue; }
    const [kind, secId, exId, retry] = k.split(':');
    const section = lesson.sections.find((x) => x.id === secId);
    if (!section) return undefined;
    if (kind === 's' && section.type !== 'exercises') out.push({ kind: 'section', section });
    else if (kind === 'e' && section.type === 'exercises') {
      const exercise = section.exercises.find((e) => e.id === exId);
      if (!exercise) return undefined;
      out.push({ kind: 'exercise', section, exercise, retry: retry === '1' });
    } else return undefined;
  }
  return out;
}

/** Yarım kalan ders: adım sırası, nerede kalındığı ve verilen cevaplar (cihazda, ders sürümüne bağlı). */
interface SavedRun { keys: string[]; index: number; outcomes: [string, Outcome][] }
const runKey = (profileId: string, lesson: Lesson) => `ziman-lesson-run:${profileId}:${lesson.id}:v${lesson.version}`;
function loadRun(profileId: string | undefined, lesson: Lesson): { steps: Step[]; index: number; outcomes: Map<string, Outcome> } | undefined {
  if (!profileId) return undefined;
  try {
    const raw = localStorage.getItem(runKey(profileId, lesson));
    if (!raw) return undefined;
    const r = JSON.parse(raw) as SavedRun;
    const steps = stepsFromKeys(lesson, r.keys);
    if (!steps || r.index <= 0 || r.index >= steps.length) return undefined;
    return { steps, index: r.index, outcomes: new Map(r.outcomes) };
  } catch {
    return undefined;
  }
}

/**
 * Dersten çıkış: öğrenci dersi hangi sayfadan açtıysa oraya döner (ders yolu orada kaldığı yeri
 * hatırlar). Uygulama doğrudan derste açıldıysa (geçmiş yok) kurs sayfasına gider.
 */
function useLeaveLesson(courseId: string) {
  const navigate = useNavigate();
  return (e?: { preventDefault: () => void }) => {
    e?.preventDefault();
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate(`/course/${courseId}`);
  };
}

export function LessonPlayer() {
  const { t } = useTranslation();
  const { lessonId = '' } = useParams();
  const { bundle } = useApp();
  const ready = useCourseLessons(lessonId.split('.')[0] || undefined);
  const lesson = bundle.lessons.get(lessonId);
  if (!lesson) return ready ? <Notice kind="error">404</Notice> : <p role="status" className="muted">{t('common.loading')}</p>;
  const course = bundle.courses.get(lesson.courseId);
  return (
    <ExplanationLang.Provider value={course?.source}>
      <CkbEmbedContext.Provider value={course?.target === 'ckb'}>
        <LessonRun key={lesson.id + lesson.version} lesson={lesson} />
      </CkbEmbedContext.Provider>
    </ExplanationLang.Provider>
  );
}

function LessonRun({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { bundle, profile, settings } = useApp();
  const { resolve } = useLText();
  const course = bundle.courses.get(lesson.courseId)!;
  // Yarım kalan ders kaldığı yerden sürer (öğrenci "ilerleme kaydedilmiyor" demişti, 2026-11-05)
  const [saved] = useState(() => loadRun(profile?.id, lesson));
  const [steps, setSteps] = useState<Step[]>(() => saved?.steps ?? buildSteps(lesson));
  const [index, setIndex] = useState(saved?.index ?? 0);
  const [resumed, setResumed] = useState(!!saved);
  const [verdict, setVerdict] = useState<Verdict>();
  const [outcomes] = useState(() => saved?.outcomes ?? new Map<string, Outcome>());
  const [result, setResult] = useState<{ progress: LessonProgress; score: number; points: number; counted: number; unanswered: number }>();
  const [answered, setAnswered] = useState(0);
  useEffect(() => {
    if (!profile || result) return;
    const key = runKey(profile.id, lesson);
    if (index === 0 && outcomes.size === 0) { localStorage.removeItem(key); return; }
    const run: SavedRun = { keys: steps.map(stepKey), index, outcomes: [...outcomes.entries()] };
    try { localStorage.setItem(key, JSON.stringify(run)); } catch { /* depolama dolu: sessizce geç */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, steps, answered, profile?.id]);
  const restart = () => {
    if (profile) localStorage.removeItem(runKey(profile.id, lesson));
    navigate(0);
  };
  const headingRef = useRef<HTMLHeadingElement>(null);
  const leave = useLeaveLesson(course.id);

  const step = steps[index];
  const isLast = index === steps.length - 1;
  const label = (s: Step) => resolve(s.kind === 'intro' ? lesson.title : s.section.title);
  const ckbScript = useCkbScript();
  const ckbEmbed = useCkbEmbed();
  // Açılır listede ruby gösterilemez: Soranî parçalar yalnız öndeki yazıyla
  const plainLabel = (s: Step) => {
    const l = label(s);
    return ckbLatinPrimary(ckbScript) && (isCkb(l.lang) || ckbEmbed) ? ckbToLatin(l.text) : l.text;
  };

  const go = (i: number) => {
    setVerdict(undefined);
    setResumed(false);
    setIndex(i);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const finish = async () => {
    if (!profile) return;
    await enroll(profile.id, course.id, course.version);
    const unanswered = markUnanswered(lesson, outcomes);
    const { score, points, counted } = computeScore(outcomes);
    const progress = await completeLesson({ profileId: profile.id, courseId: course.id, lesson, score, points, attempts: [] });
    localStorage.removeItem(runKey(profile.id, lesson));
    setResult({ progress, score, points, counted, unanswered });
  };

  const onChecked = async (v: Verdict) => {
    if (step.kind !== 'exercise' || !profile) return;
    setVerdict(v);
    setAnswered((n) => n + 1);
    const { exercise, section, retry } = step;
    if (v.skipped) {
      outcomes.set(exercise.id, { firstTry: null, skipped: true, assessment: section.assessment, skill: exercise.skill });
      return;
    }
    if (!retry) {
      outcomes.set(exercise.id, { firstTry: v.correct, skipped: false, assessment: section.assessment, skill: exercise.skill });
      if (!v.correct) {
        // Yanlış yapılanlar özetten önce yeniden sorulur (eksik öğrenmenin tekrarı)
        setSteps((prev) => {
          const summaryAt = prev.findIndex((s, i) => i > index && s.kind === 'section' && s.section.type === 'summary');
          const at = summaryAt === -1 ? prev.length : summaryAt;
          return [...prev.slice(0, at), { kind: 'exercise', section, exercise, retry: true }, ...prev.slice(at)];
        });
      }
    } else {
      const o = outcomes.get(exercise.id);
      if (o) o.retryCorrect = v.correct;
    }
    await recordAttempt({
      profileId: profile.id, courseId: course.id, lessonId: lesson.id, exerciseId: exercise.id,
      skill: exercise.skill, correct: v.correct, firstTry: !retry, answer: v.answer.slice(0, 200), at: Date.now(),
    });
  };

  if (result) return <LessonResults lesson={lesson} result={result} outcomes={outcomes} gamification={settings.gamification} onRetry={() => navigate(0)} />;

  const progressValue = index / Math.max(1, steps.length - 1);
  return (
    <div className="lesson">
      <div className="lesson-top">
        <Link to={`/course/${course.id}`} onClick={leave} className="btn btn-small btn-exit" aria-label={t('lesson.exit')}><span aria-hidden="true">✕</span> {t('lesson.exit')}</Link>
        <ProgressBar value={progressValue} label={t('lesson.progress', { current: index + 1, total: steps.length })} />
        <label className="page-jump small">
          <span className="sr-only">{t('lesson.jumpTo')}</span>
          <select value={index} onChange={(e) => go(Number(e.target.value))} title={t('lesson.jumpTo')}>
            {steps.map((s, i) => (
              <option key={i} value={i}>
                {i + 1}. {s.kind === 'exercise' && s.retry ? '↻ ' : ''}{plainLabel(s)}
                {s.kind === 'exercise' && outcomes.has(s.exercise.id) && !s.retry ? ` ✓` : ''}
              </option>
            ))}
          </select>
          <span aria-hidden="true"> / {steps.length}</span>
        </label>
      </div>

      {resumed && (
        <Notice kind="info">
          {t('lesson.resumed')}{' '}
          <button type="button" className="link-btn" onClick={restart}>{t('lesson.restart')}</button>
        </Notice>
      )}
      <section className="lesson-step" aria-labelledby="step-title">
        <div className="step-kicker small muted">
          {step.kind === 'exercise' && step.retry ? `↻ ${t('lesson.retry')} · ` : ''}
          {step.kind !== 'intro' && t(`slots.${step.section.slot}`)}
        </div>
        <h1 id="step-title" ref={headingRef} tabIndex={-1} lang={label(step).lang} dir={isCkb(label(step).lang) && ckbLatinPrimary(ckbScript) ? 'ltr' : directionOf(label(step).lang)}><Txt text={label(step).text} lang={label(step).lang} /></h1>

        {step.kind === 'intro' && <LessonIntro lesson={lesson} />}
        {step.kind === 'section' && <SectionView section={step.section} course={course} />}
        {step.kind === 'exercise' && (
          <ExerciseView key={`${index}-${step.exercise.id}`} exercise={step.exercise} locked={!!verdict} onChecked={onChecked} />
        )}
      </section>

      {step.kind === 'exercise' && verdict && (
        <Feedback verdict={verdict} exercise={step.exercise} onContinue={() => (isLast ? finish() : go(index + 1))} />
      )}

      {step.kind === 'exercise' && !verdict && (
        <nav className="lesson-nav" aria-label={t('lesson.navigation')}>
          <button type="button" className="btn btn-ghost" disabled={index === 0} onClick={() => go(index - 1)}><span className="arrow" aria-hidden="true">←</span> {t('common.back')}</button>
          {isLast
            ? <button type="button" className="btn btn-secondary" onClick={finish}>{t('lesson.finish')}</button>
            : <button type="button" className="btn btn-ghost" onClick={() => go(index + 1)}>{t('lesson.skipExercise')} <span className="arrow" aria-hidden="true">→</span></button>}
        </nav>
      )}

      {step.kind !== 'exercise' && (
        <nav className="lesson-nav" aria-label={t('lesson.navigation')}>
          <button type="button" className="btn btn-ghost" disabled={index === 0} onClick={() => go(index - 1)}><span className="arrow" aria-hidden="true">←</span> {t('common.back')}</button>
          {isLast
            ? <button type="button" className="btn btn-primary" onClick={finish}>{t('lesson.finish')}</button>
            : <button type="button" className="btn btn-primary" onClick={() => go(index + 1)} autoFocus={index === 0}>{index === 0 ? t('lesson.start') : t('common.continue')} <span className="arrow" aria-hidden="true">→</span></button>}
        </nav>
      )}
    </div>
  );
}

/** Dersin hedef dildeki seslendirilebilir metinleri (örnek cümleler, konuşma, dinleme alıştırmaları). */
function lessonAudioTexts(lesson: Lesson, lang: string): string[] {
  const out: string[] = [];
  for (const s of lesson.sections) {
    if (s.type === 'sentences') s.sentences.forEach((x) => x.lang === lang && out.push(x.segments.map((g) => g.text).join('')));
    if (s.type === 'speaking') s.prompts.forEach((p) => p.lang === lang && out.push(p.text));
    if (s.type === 'exercises') s.exercises.forEach((e) => {
      if (e.type === 'listen_choose' && e.audio.lang === lang) out.push(e.audio.text);
      if (e.type === 'type_answer' && e.audio?.lang === lang) out.push(e.audio.text);
    });
  }
  return out;
}

function LessonIntro({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();
  const { bundle, audio } = useApp();
  useAudioVersion();
  const course = bundle.courses.get(lesson.courseId)!;
  const support = audio.textsSupport(lessonAudioTexts(lesson, course.target), course.target);
  const present = new Set<TemplateSlot>(['objective', 'feedback', ...lesson.sections.map((s) => s.slot)]);
  const targetName = useLanguageName()(course.target);
  return (
    <div className="intro">
      <LBlock value={lesson.objective} className="lead" />
      <h2>{t('lesson.outcomes')}</h2>
      <ul className="checklist">{lesson.outcomes.map((o, i) => <li key={i}><LBlock value={o} as="span" /></li>)}</ul>
      <dl className="meta-grid">
        <div><dt>{t('lesson.level')}</dt><dd>{lesson.level}</dd></div>
        <div><dt>{t('lesson.duration')}</dt><dd>{t('lesson.minutes', { count: lesson.estimatedMinutes })}</dd></div>
        <div><dt>{t('lesson.difficulty')}</dt><dd aria-label={`${lesson.difficulty}/5`}>{'●'.repeat(lesson.difficulty)}{'○'.repeat(5 - lesson.difficulty)}</dd></div>
      </dl>
      {support === 'none' && <Notice kind="warn">{t('audio.noneForLanguage', { lang: targetName })}</Notice>}
      <details className="template">
        <summary>{t('lesson.templateCoverage', { count: present.size, total: TEMPLATE_SLOTS.length })}</summary>
        <ol className="slot-list">
          {TEMPLATE_SLOTS.map((s) => <li key={s} className={present.has(s) ? 'slot-on' : 'slot-off'}>{present.has(s) ? '✓' : '–'} {t(`slots.${s}`)}</li>)}
        </ol>
      </details>
    </div>
  );
}

function LessonResults({ lesson, result, outcomes, gamification, onRetry }: {
  lesson: Lesson; result: { progress: LessonProgress; score: number; points: number; counted: number; unanswered: number };
  outcomes: Map<string, Outcome>; gamification: boolean; onRetry: () => void;
}) {
  const { t } = useTranslation();
  const { profile } = useApp();
  const leave = useLeaveLesson(lesson.courseId);
  const [relearn, setRelearn] = useState(false);
  const passed = result.score >= lesson.passThreshold;
  const skipped = [...outcomes.values()].filter((o) => o.skipped).length;
  const bySkill = new Map<Skill, { ok: number; n: number }>();
  for (const o of outcomes.values()) {
    if (o.skipped || o.firstTry === null || o.unanswered) continue;
    const s = bySkill.get(o.skill) ?? { ok: 0, n: 0 };
    s.n++; if (o.firstTry) s.ok++;
    bySkill.set(o.skill, s);
  }
  return (
    <section className="results card" aria-labelledby="res-title">
      <h1 id="res-title">{passed ? `🎉 ${t('results.passed')}` : t('results.notPassed')}</h1>
      <LBlock value={lesson.title} className="lead" />
      <p className="score">{Math.round(result.score * 100)}%</p>
      <p className="muted">{t('results.basis', { count: result.counted, threshold: Math.round(lesson.passThreshold * 100) })}</p>
      {skipped > 0 && <Notice kind="info">{t('results.skipped', { count: skipped })}</Notice>}
      {result.unanswered > 0 && <Notice kind="warn">{t('results.unanswered', { count: result.unanswered })}</Notice>}
      {gamification && <p>⭐ {t('results.points', { count: result.points })}</p>}
      <h2>{t('results.bySkill')}</h2>
      <ul className="skill-list">
        {[...bySkill.entries()].map(([skill, s]) => (
          <li key={skill}><span>{t(`skills.${skill}`)}</span> <span>{s.ok}/{s.n}</span></li>
        ))}
      </ul>
      <p className="small muted">{t('results.cardsAdded')}</p>
      {/* Öğrenci dersi tam öğrenemediğini söyleyebilir: birkaç ders sonra ana sayfada yeniden önüne gelir */}
      {relearn
        ? <Notice kind="ok">{t('results.relearnDone', { count: RELEARN_AFTER_LESSONS })}</Notice>
        : (
          <p>
            <button type="button" className="btn btn-ghost" onClick={async () => {
              if (!profile) return;
              await markRelearn(profile.id, lesson.courseId, lesson.id);
              setRelearn(true);
            }}>🔁 {t('results.relearn')}</button>
          </p>
        )}
      <div className="row gap wrap">
        <Link className="btn btn-primary" to={`/course/${lesson.courseId}`} onClick={leave}>{t('results.backToMap')}</Link>
        <Link className="btn btn-secondary" to="/review">{t('results.goReview')}</Link>
        <button type="button" className="btn btn-ghost" onClick={onRetry}>{t('results.retry')}</button>
      </div>
    </section>
  );
}
