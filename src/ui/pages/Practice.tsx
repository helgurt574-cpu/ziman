import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp, useActiveCourse, useCourseLessons } from '../../state/AppContext';
import { db, type LessonProgress } from '../../db/db';
import { recordAttempt, weakExercises } from '../../db/repo';
import { shuffle } from '../../lib/text';
import { lessonStates } from './progressModel';
import { ExerciseView, Feedback, type Verdict } from '../lesson/exercises';
import { Notice, ProgressBar } from '../components/common';
import type { Exercise, Skill } from '../../content/schema';

const MODES: Record<string, (ex: Exercise, assessment: boolean) => boolean> = {
  listening: (ex) => ex.skill === 'listening',
  reading: (ex) => ex.skill === 'reading' || ex.skill === 'letter_recognition',
  writing: (ex) => ex.skill === 'writing',
  translation: (ex) => ex.skill === 'translation',
  exams: (_ex, assessment) => assessment,
  // Sonsuz pratik: bitirdiğin derslerin bütün alıştırmaları, her turda yeni karışım
  endless: () => true,
};
const ENDLESS_ROUND = 15;
const EXAM_SECONDS = 180;

interface Item { exercise: Exercise; lessonId: string }

/**
 * Beceri bazlı alıştırma oturumu: öğrencinin açılmış derslerindeki uygun
 * alıştırmaları toplar; hata geçmişinde sık yanlış yapılanları öne alır.
 */
export function PracticePage() {
  const { mode = 'listening' } = useParams();
  const { t } = useTranslation();
  const { bundle, profile, settings } = useApp();
  const { course } = useActiveCourse();
  const lessonsReady = useCourseLessons(course?.id);
  const progress = useLiveQuery(
    () => (profile && course ? db.lessonProgress.where('[profileId+courseId]').equals([profile.id, course.id]).toArray() : Promise.resolve([] as LessonProgress[])),
    [profile?.id, course?.id],
  );
  const weak = useLiveQuery(() => (profile && course ? weakExercises(profile.id, course.id, 20) : Promise.resolve([])), [profile?.id, course?.id]);
  const [session, setSession] = useState<Item[]>();
  const [timed, setTimed] = useState(false);

  const pool = useMemo<Item[]>(() => {
    if (!course || !progress || !lessonsReady) return [];
    const states = lessonStates(course, bundle, progress, settings.unlockAll);
    const filter = MODES[mode];
    if (!filter) return [];
    const items: Item[] = [];
    // Sonsuz pratikte yalnız bitirilen dersler; henüz hiç ders bitmediyse yoldaki ilk üç ders
    const endlessIds = mode === 'endless'
      ? (() => {
        const done = [...states.values()].filter((st) => st.state === 'completed').map((st) => st.id);
        return new Set(done.length ? done : [...states.values()].filter((st) => st.state === 'available').slice(0, 3).map((st) => st.id));
      })()
      : undefined;
    for (const [id, st] of states) {
      if (st.state !== 'available' && st.state !== 'completed') continue;
      if (endlessIds && !endlessIds.has(id)) continue;
      const lesson = bundle.lessons.get(id)!;
      for (const s of lesson.sections) if (s.type === 'exercises') for (const ex of s.exercises) if (filter(ex, s.assessment)) items.push({ exercise: ex, lessonId: id });
    }
    return items;
  }, [bundle, course, progress, mode, settings.unlockAll, lessonsReady]);

  if (!course || !profile) return <Notice kind="info">{t('common.chooseCourse')}</Notice>;
  if (!MODES[mode]) return <Notice kind="error">404</Notice>;

  const start = () => {
    const weakIds = new Set((weak ?? []).map((w) => w.exerciseId));
    const prioritized = [...shuffle(pool.filter((i) => weakIds.has(i.exercise.id))), ...shuffle(pool.filter((i) => !weakIds.has(i.exercise.id)))];
    setSession(prioritized.slice(0, mode === 'endless' ? ENDLESS_ROUND : 10));
  };

  if (session) {
    return (
      <Session key={session.map((x) => x.exercise.id).join()} items={session} courseId={course.id}
        timeLimit={mode === 'exams' && timed ? EXAM_SECONDS : undefined} onExit={() => setSession(undefined)}
        onAgain={mode === 'endless' ? start : undefined} />
    );
  }

  return (
    <div>
      <h1>{t(`areas.${mode}`)}</h1>
      <p className="lead">{t(`practice.intro.${mode}`)}</p>
      <p className="muted">{t('practice.available', { count: pool.length })}</p>
      {pool.length === 0 ? (
        <Notice kind="info">{t('practice.empty')} <Link to={`/course/${course.id}`}>{t('areas.lessons')}</Link></Notice>
      ) : (
        <div className="row gap wrap">
          {mode === 'exams' && (
            <label className="check"><input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} /> {t('practice.timed', { minutes: EXAM_SECONDS / 60 })}</label>
          )}
          <button type="button" className="btn btn-primary" onClick={start}>{t('practice.start')}</button>
        </div>
      )}
      {(weak?.length ?? 0) > 0 && <p className="small muted">{t('practice.weakFirst', { count: weak!.length })}</p>}
    </div>
  );
}

function Session({ items, courseId, timeLimit, onExit, onAgain }: { items: Item[]; courseId: string; timeLimit?: number; onExit: () => void; onAgain?: () => void }) {
  const { t } = useTranslation();
  const { profile } = useApp();
  const [i, setI] = useState(0);
  const [verdict, setVerdict] = useState<Verdict>();
  const [score, setScore] = useState({ ok: 0, n: 0, skipped: 0 });
  const [left, setLeft] = useState(timeLimit);
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (left === undefined || over) return;
    if (left <= 0) { setOver(true); return; }
    const h = setTimeout(() => setLeft((s) => (s ?? 0) - 1), 1000);
    return () => clearTimeout(h);
  }, [left, over]);

  if (over || i >= items.length) {
    return (
      <section className="results card">
        <h1>{t('practice.done')}</h1>
        {over && i < items.length && <Notice kind="warn">{t('practice.timeUp')}</Notice>}
        <p className="score">{score.n ? Math.round((score.ok / score.n) * 100) : 0}%</p>
        <p>{t('practice.result', { ok: score.ok, n: score.n })}</p>
        {score.skipped > 0 && <p className="small muted">{t('results.skipped', { count: score.skipped })}</p>}
        <div className="row gap wrap" style={{ justifyContent: 'center' }}>
          {onAgain && <button type="button" className="btn btn-primary" onClick={onAgain}>♾️ {t('practice.again')}</button>}
          <button type="button" className={onAgain ? 'btn btn-ghost' : 'btn btn-primary'} onClick={onExit}>{t('common.back')}</button>
        </div>
      </section>
    );
  }
  const { exercise, lessonId } = items[i];
  const onChecked = async (v: Verdict) => {
    setVerdict(v);
    if (v.skipped) { setScore((s) => ({ ...s, skipped: s.skipped + 1 })); return; }
    setScore((s) => ({ ...s, n: s.n + 1, ok: s.ok + (v.correct ? 1 : 0) }));
    if (profile) {
      await recordAttempt({ profileId: profile.id, courseId, lessonId, exerciseId: exercise.id, skill: exercise.skill as Skill, correct: v.correct, firstTry: true, answer: v.answer.slice(0, 200), at: Date.now() });
    }
  };
  return (
    <div className="lesson">
      <div className="lesson-top">
        <button type="button" className="btn btn-ghost btn-small" onClick={onExit}>✕ {t('lesson.exit')}</button>
        <ProgressBar value={i / items.length} label={t('lesson.progress', { current: i + 1, total: items.length })} />
        {left !== undefined && <span className="timer" role="timer" aria-live="off">⏱ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>}
      </div>
      <section className="lesson-step">
        <ExerciseView key={`${i}-${exercise.id}`} exercise={exercise} locked={!!verdict} onChecked={onChecked} />
      </section>
      {verdict && <Feedback verdict={verdict} exercise={exercise} onContinue={() => { setVerdict(undefined); setI(i + 1); }} />}
    </div>
  );
}
