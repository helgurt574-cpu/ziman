import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp, useActiveCourse, useCourseLessons } from '../../state/AppContext';
import { db, type LessonProgress } from '../../db/db';
import { activitySummary } from '../../db/repo';
import { courseIdFor } from '../../lib/pairs';
import { lessonStates, nextLessonId } from './progressModel';
import { useLanguageName, useLText } from '../hooks';
import { Notice, ProgressBar } from '../components/common';
import { LessonPath } from '../components/LessonPath';
import { CkbEmbedContext } from '../ckbScript';
import { ExplanationLang } from '../hooks';

/** Pratik sayfasındaki alanlar (derslerin dışındaki beceri çalışmaları). Her biri kendi rengiyle. */
const PRACTICE_AREAS = [
  { key: 'endless', icon: '♾️', to: '/practice/endless', color: 1 },
  { key: 'alphabet', icon: '🔤', to: '/alphabet', color: 2 },
  { key: 'words', icon: '📚', to: '/words', color: 4 },
  { key: 'grammar', icon: '🧩', to: '/grammar', color: 3 },
  { key: 'listening', icon: '🎧', to: '/practice/listening', color: 6 },
  { key: 'speaking', icon: '🎙️', to: '/speaking', color: 5 },
  { key: 'reading', icon: '📖', to: '/practice/reading', color: 4 },
  { key: 'writing', icon: '✍️', to: '/practice/writing', color: 2 },
  { key: 'translation', icon: '🔁', to: '/practice/translation', color: 3 },
  { key: 'review', icon: '🃏', to: '/review', color: 1 },
  { key: 'exams', icon: '📝', to: '/practice/exams', color: 4 },
  { key: 'library', icon: '🏛️', to: '/library', color: 6 },
  { key: 'lessons', icon: '🗺️', to: '/courses', color: 5 },
] as const;

/** Ana sayfa: günlük hedef ve tek bir ders yolu (Duolingo tarzı). */
export function Home() {
  const { t } = useTranslation();
  const { bundle, profile, settings, activeCourseId } = useApp();
  const { course } = useActiveCourse();
  const lessonsReady = useCourseLessons(course?.id);
  const langName = useLanguageName();
  const { l } = useLText();
  const progress = useLiveQuery(
    () => (profile && activeCourseId ? db.lessonProgress.where('[profileId+courseId]').equals([profile.id, activeCourseId]).toArray() : Promise.resolve([] as LessonProgress[])),
    [profile?.id, activeCourseId], [],
  );
  const activity = useLiveQuery(() => (profile ? activitySummary(profile.id) : Promise.resolve({ todayCount: 0, streak: 0 })), [profile?.id], { todayCount: 0, streak: 0 });

  const states = course && lessonsReady ? lessonStates(course, bundle, progress, settings.unlockAll) : new Map();
  // "Tam öğrenemedim" denilen ve zamanı gelen dersler (kurstaki tamamlanmış ders sayısına göre)
  const doneCount = progress.filter((p) => p.status === 'completed').length;
  const relearnDue = progress.filter((p) => p.relearnAt !== undefined && doneCount >= p.relearnAt);
  const next = course ? nextLessonId(course, states) : undefined;
  const available = [...states.values()].filter((s) => s.state !== 'planned').length;
  const [src, tgt] = activeCourseId?.split('-') ?? [];

  return (
    <div className="home">
      <div className="home-head">
        <div>
          <h1>{t('home.hello', { name: profile?.name })}</h1>
          {activeCourseId && <p className="lead muted">{t('home.learning', { target: langName(tgt), source: langName(src) })}</p>}
        </div>
        {settings.gamification && (
          <div className="goal-card card">
            <span className="goal-icon" aria-hidden="true">🎯</span>
            <div className="goal-body">
              <span className="small"><strong>{t('home.dailyGoal')}</strong> · {activity.todayCount}/{settings.dailyGoal}</span>
              <ProgressBar value={activity.todayCount / settings.dailyGoal} label={t('home.dailyGoal')} />
            </div>
          </div>
        )}
      </div>

      {!course && activeCourseId && activeCourseId === courseIdFor(src, tgt) && (
        <Notice kind="info">{t('courses.noContentYet')}</Notice>
      )}
      {!activeCourseId && <p><Link className="btn btn-primary" to="/courses">{t('courses.all')}</Link></p>}

      {course && !lessonsReady && <p role="status" className="muted">{t('common.loading')}</p>}
      {course && lessonsReady && !next && available > 0 && <Notice kind="ok">{t('home.allDone')}</Notice>}
      {relearnDue.length > 0 && (
        <section className="relearn-card card" aria-labelledby="relearn-title">
          <h2 id="relearn-title">🔁 {t('home.relearnTitle')}</h2>
          <p className="small muted">{t('home.relearnHint')}</p>
          <ul className="plain-list">
            {relearnDue.map((p) => {
              const lesson = bundle.lessons.get(p.lessonId);
              return lesson ? <li key={p.id}><Link className="btn btn-primary" to={`/lesson/${lesson.id}`}>{l(lesson.title)}</Link></li> : null;
            })}
          </ul>
        </section>
      )}
      {course && lessonsReady && (
        <ExplanationLang.Provider value={course.source}>
          <CkbEmbedContext.Provider value={course.target === 'ckb'}>
            <LessonPath course={course} bundle={bundle} states={states} current={next} scrollToCurrent scrollKey={`home:${course.id}`} />
          </CkbEmbedContext.Provider>
        </ExplanationLang.Provider>
      )}
    </div>
  );
}

/** Pratik: derslerin dışındaki bütün beceri alanları, renkli büyük kutular. */
export function PracticeHub() {
  const { t } = useTranslation();
  const { profile, activeCourseId } = useApp();
  const due = useLiveQuery(
    () => (profile && activeCourseId
      ? db.reviewCards.where('[profileId+courseId]').equals([profile.id, activeCourseId]).filter((c) => c.due <= Date.now()).count()
      : Promise.resolve(0)),
    [profile?.id, activeCourseId], 0,
  );
  return (
    <div>
      <h1>{t('practiceHub.title')}</h1>
      <p className="lead muted">{t('practiceHub.intro')}</p>
      <nav aria-label={t('home.areas')}>
        <ul className="area-grid">
          {PRACTICE_AREAS.map((a) => (
            <li key={a.key}>
              <Link to={a.to} className={`area area-c${a.color}`}>
                <span className="area-icon" aria-hidden="true">{a.icon}</span>
                <span className="area-name">{t(`areas.${a.key}`)}</span>
                {a.key === 'review' && due > 0 && <span className="tag tag-info">{due}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Üst çubuktaki küçük göstergeler: seri, toplam puan, bekleyen tekrar kartı. */
export function TopStats() {
  const { t } = useTranslation();
  const { profile, settings, activeCourseId } = useApp();
  const activity = useLiveQuery(() => (profile ? activitySummary(profile.id) : Promise.resolve({ todayCount: 0, streak: 0 })), [profile?.id], { todayCount: 0, streak: 0 });
  const points = useLiveQuery(
    async () => (profile && activeCourseId
      ? (await db.lessonProgress.where('[profileId+courseId]').equals([profile.id, activeCourseId]).toArray()).reduce((n, p) => n + (p.points ?? 0), 0)
      : 0),
    [profile?.id, activeCourseId], 0,
  );
  const due = useLiveQuery(
    () => (profile && activeCourseId
      ? db.reviewCards.where('[profileId+courseId]').equals([profile.id, activeCourseId]).filter((c) => c.due <= Date.now()).count()
      : Promise.resolve(0)),
    [profile?.id, activeCourseId], 0,
  );
  if (!settings.gamification && !settings.streaks) return null;
  return (
    <div className="top-stats">
      {settings.streaks && (
        <span className={`top-stat streak ${activity.streak ? '' : 'off'}`} title={t('home.streak')}>
          <span aria-hidden="true">🔥</span>{activity.streak}<span className="sr-only"> {t('home.streak')}</span>
        </span>
      )}
      {settings.gamification && (
        <span className="top-stat gems" title={t('results.points', { count: points })}>
          <span aria-hidden="true">⭐</span>{points}<span className="sr-only"> {t('results.points', { count: points })}</span>
        </span>
      )}
      <Link to="/review" className="top-stat due" title={t('home.dueCards')}>
        <span aria-hidden="true">🃏</span>{due}<span className="sr-only"> {t('home.dueCards')}</span>
      </Link>
    </div>
  );
}
