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

/** Ana ekrandaki 14 alan. `status`: hazır mı, kısmi mi, sonraki aşamada mı. */
const AREAS = [
  { key: 'lessons', icon: '🗺️', to: (c?: string) => (c ? `/course/${c}` : '/courses'), status: 'ready' },
  { key: 'alphabet', icon: '🔤', to: () => '/alphabet', status: 'ready' },
  { key: 'grammar', icon: '🧩', to: () => '/grammar', status: 'partial' },
  { key: 'words', icon: '📚', to: () => '/words', status: 'ready' },
  { key: 'listening', icon: '🎧', to: () => '/practice/listening', status: 'partial' },
  { key: 'speaking', icon: '🎙️', to: () => '/speaking', status: 'partial' },
  { key: 'reading', icon: '📖', to: () => '/practice/reading', status: 'partial' },
  { key: 'writing', icon: '✍️', to: () => '/practice/writing', status: 'partial' },
  { key: 'translation', icon: '🔁', to: () => '/practice/translation', status: 'partial' },
  { key: 'library', icon: '🏛️', to: () => '/library', status: 'partial' },
  { key: 'review', icon: '🃏', to: () => '/review', status: 'ready' },
  { key: 'exams', icon: '📝', to: () => '/practice/exams', status: 'partial' },
  { key: 'progress', icon: '📈', to: () => '/progress', status: 'ready' },
  { key: 'settings', icon: '⚙️', to: () => '/settings', status: 'ready' },
] as const;

export function Home() {
  const { t } = useTranslation();
  const { bundle, profile, settings, activeCourseId } = useApp();
  const { course } = useActiveCourse();
  const lessonsReady = useCourseLessons(course?.id);
  const { l } = useLText();
  const langName = useLanguageName();
  const progress = useLiveQuery(
    () => (profile && activeCourseId ? db.lessonProgress.where('[profileId+courseId]').equals([profile.id, activeCourseId]).toArray() : Promise.resolve([] as LessonProgress[])),
    [profile?.id, activeCourseId], [],
  );
  const due = useLiveQuery(
    () => (profile && activeCourseId
      ? db.reviewCards.where('[profileId+courseId]').equals([profile.id, activeCourseId]).filter((c) => c.due <= Date.now()).count()
      : Promise.resolve(0)),
    [profile?.id, activeCourseId], 0,
  );
  const activity = useLiveQuery(() => (profile ? activitySummary(profile.id) : Promise.resolve({ todayCount: 0, streak: 0 })), [profile?.id], { todayCount: 0, streak: 0 });

  const states = course && lessonsReady ? lessonStates(course, bundle, progress, settings.unlockAll) : new Map();
  const next = course ? nextLessonId(course, states) : undefined;
  const nextLesson = next ? bundle.lessons.get(next) : undefined;
  const completed = [...states.values()].filter((s) => s.state === 'completed').length;
  const available = [...states.values()].filter((s) => s.state !== 'planned').length;
  const [src, tgt] = activeCourseId?.split('-') ?? [];

  return (
    <div className="home">
      <h1>{t('home.hello', { name: profile?.name })}</h1>
      {activeCourseId && (
        <p className="lead">{t('home.learning', { target: langName(tgt), source: langName(src) })}</p>
      )}

      {!course && activeCourseId && activeCourseId === courseIdFor(src, tgt) && (
        <Notice kind="info">{t('courses.noContentYet')}</Notice>
      )}

      {course && !lessonsReady && <p role="status" className="muted">{t('common.loading')}</p>}
      {nextLesson && (
        <Link to={`/lesson/${nextLesson.id}`} className="card continue-card">
          <span className="small muted">{completed ? t('home.continue') : t('home.start')}</span>
          <strong className="continue-title">{l(nextLesson.title)}</strong>
          <span className="small">{nextLesson.level} · {t('lesson.minutes', { count: nextLesson.estimatedMinutes })}</span>
        </Link>
      )}
      {course && !nextLesson && available > 0 && <Notice kind="ok">{t('home.allDone')}</Notice>}

      <div className="stats-row">
        {course && (
          <div className="card stat">
            <span className="stat-num">{completed}/{available}</span>
            <span className="small muted">{t('home.lessonsDone')}</span>
            <ProgressBar value={available ? completed / available : 0} label={t('home.lessonsDone')} />
          </div>
        )}
        <Link to="/review" className="card stat">
          <span className="stat-num">{due}</span>
          <span className="small muted">{t('home.dueCards')}</span>
        </Link>
        {settings.gamification && (
          <div className="card stat">
            <span className="stat-num">{activity.todayCount}/{settings.dailyGoal}</span>
            <span className="small muted">{t('home.dailyGoal')}</span>
            <ProgressBar value={activity.todayCount / settings.dailyGoal} label={t('home.dailyGoal')} />
          </div>
        )}
        {settings.streaks && (
          <div className="card stat">
            <span className="stat-num">🔥 {activity.streak}</span>
            <span className="small muted">{t('home.streak')}</span>
          </div>
        )}
      </div>

      <nav aria-label={t('home.areas')}>
        <ul className="area-grid">
          {AREAS.map((a) => (
            <li key={a.key}>
              <Link to={a.to(activeCourseId)} className="area card">
                <span className="area-icon" aria-hidden="true">{a.icon}</span>
                <span className="area-name">{t(`areas.${a.key}`)}</span>
                {a.key === 'review' && due > 0 && <span className="tag tag-info">{due}</span>}
                {a.status === 'partial' && <span className="tag tag-muted">{t('areas.partial')}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
