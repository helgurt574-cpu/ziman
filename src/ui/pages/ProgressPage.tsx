import { useTranslation } from 'react-i18next';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp, useActiveCourse, useCourseLessons } from '../../state/AppContext';
import { db, type LessonProgress, type ReviewCard } from '../../db/db';
import { activitySummary, skillStats, weakExercises } from '../../db/repo';
import { lessonStates } from './progressModel';
import { Notice, ProgressBar } from '../components/common';
import { useLText } from '../hooks';
import type { Skill } from '../../content/schema';

const SKILLS: Skill[] = ['letter_recognition', 'pronunciation', 'vocabulary', 'grammar', 'reading', 'listening', 'writing', 'speaking', 'translation', 'retention'];

export function ProgressPage() {
  const { t } = useTranslation();
  const { bundle, profile, settings } = useApp();
  const { course } = useActiveCourse();
  const { l } = useLText();
  const pid = profile?.id;
  const cid = course?.id;
  const lessonsReady = useCourseLessons(cid);
  const progress = useLiveQuery(() => (pid && cid ? db.lessonProgress.where('[profileId+courseId]').equals([pid, cid]).toArray() : Promise.resolve([] as LessonProgress[])), [pid, cid], []);
  const stats = useLiveQuery(() => (pid && cid ? skillStats(pid, cid) : Promise.resolve([])), [pid, cid], []);
  const weak = useLiveQuery(() => (pid && cid ? weakExercises(pid, cid) : Promise.resolve([])), [pid, cid], []);
  const cards = useLiveQuery(() => (pid && cid ? db.reviewCards.where('[profileId+courseId]').equals([pid, cid]).toArray() : Promise.resolve([] as ReviewCard[])), [pid, cid], []);
  const activity = useLiveQuery(() => (pid ? activitySummary(pid) : Promise.resolve({ todayCount: 0, streak: 0 })), [pid], { todayCount: 0, streak: 0 });
  if (!course || !profile) return <Notice kind="info">{t('common.chooseCourse')}</Notice>;
  if (!lessonsReady) return <p role="status" className="muted">{t('common.loading')}</p>;

  const states = lessonStates(course, bundle, progress, settings.unlockAll);
  const done = [...states.values()].filter((s) => s.state === 'completed').length;
  const available = [...states.values()].filter((s) => s.state !== 'planned').length;
  const points = progress.reduce((n, p) => n + p.points, 0);
  const mature = cards.filter((c) => c.interval >= 21).length;
  const badges = [
    { id: 'first', ok: done >= 1 }, { id: 'five', ok: done >= 5 },
    { id: 'hundred', ok: points >= 100 }, { id: 'week', ok: activity.streak >= 7 },
  ];
  const exerciseTitle = (lessonId: string, exId: string) => {
    const lesson = bundle.lessons.get(lessonId);
    for (const s of lesson?.sections ?? []) if (s.type === 'exercises') { const ex = s.exercises.find((e) => e.id === exId); if (ex) return `${l(lesson!.title)} — ${l(ex.prompt)}`; }
    return exId;
  };

  return (
    <div>
      <h1>{t('areas.progress')}</h1>
      <div className="stats-row">
        <div className="card stat"><span className="stat-num">{done}/{available}</span><span className="small muted">{t('home.lessonsDone')}</span></div>
        {settings.gamification && <div className="card stat"><span className="stat-num">⭐ {points}</span><span className="small muted">{t('progress.points')}</span></div>}
        <div className="card stat"><span className="stat-num">{cards.length}</span><span className="small muted">{t('progress.cards', { mature })}</span></div>
      </div>

      <h2>{t('progress.skills')}</h2>
      <p className="small muted">{t('progress.skillsHelp')}</p>
      <ul className="skill-bars">
        {SKILLS.map((s) => {
          const st = stats.find((x) => x.skill === s);
          return (
            <li key={s}>
              <span className="skill-name">{t(`skills.${s}`)}</span>
              {st && st.total > 0 ? (
                <>
                  <ProgressBar value={st.firstTryRate} label={t(`skills.${s}`)} />
                  <span className="small">{Math.round(st.firstTryRate * 100)}% · {t('progress.attempts', { count: st.total })}</span>
                </>
              ) : <span className="small muted">{s === 'speaking' || s === 'pronunciation' ? t('progress.notMeasured') : t('progress.noData')}</span>}
            </li>
          );
        })}
      </ul>
      <Notice kind="info">{t('progress.cefrDisclaimer')}</Notice>

      {weak.length > 0 && (
        <>
          <h2>{t('progress.weak')}</h2>
          <ul>{weak.map((w) => <li key={w.lessonId + w.exerciseId}>{exerciseTitle(w.lessonId, w.exerciseId)} <span className="small muted">({w.wrong}/{w.total})</span></li>)}</ul>
        </>
      )}

      {settings.gamification && (
        <>
          <h2>{t('progress.badges')}</h2>
          <ul className="badges">
            {badges.map((b) => <li key={b.id} className={b.ok ? 'badge on' : 'badge'}>{b.ok ? '🏅' : '○'} {t(`badges.${b.id}`)}</li>)}
          </ul>
        </>
      )}
    </div>
  );
}
