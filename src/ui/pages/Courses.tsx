import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp, useCourseLessons } from '../../state/AppContext';
import { db, type LessonProgress } from '../../db/db';
import { enroll } from '../../db/repo';
import { languagePairs, orderedLanguageCodes } from '../../lib/pairs';
import { lessonStates } from './progressModel';
import { alphabetCoverage } from '../../lib/coverage';
import { CkbEmbedContext } from '../ckbScript';
import { ExplanationLang, useLanguageName, useLText } from '../hooks';
import { LBlock, Notice, ProgressBar, ReviewBadge, Txt } from '../components/common';

/** Bütün yönlü dil eşleşmeleri: n·(n−1) kurs, hazır olan ve olmayan açıkça ayrılır. */
export function CoursesPage() {
  const { t } = useTranslation();
  const { bundle, profile, enrollments } = useApp();
  const langName = useLanguageName();
  const pairs = languagePairs(bundle);
  const codes = orderedLanguageCodes(bundle);
  return (
    <div>
      <h1>{t('courses.title')}</h1>
      <p className="lead">{t('courses.intro', { pairs: pairs.length, langs: codes.length, ready: pairs.filter((p) => p.status === 'available').length })}</p>
      <div className="table-wrap">
        <table className="table pair-matrix">
          <caption>{t('courses.matrixCaption')}</caption>
          <thead>
            <tr><th scope="col">{t('courses.from')} ↓ / {t('courses.to')} <span className="arrow" aria-hidden="true">→</span></th>{codes.map((c) => <th key={c} scope="col">{langName(c)}</th>)}</tr>
          </thead>
          <tbody>
            {codes.map((s) => (
              <tr key={s}>
                <th scope="row">{langName(s)}</th>
                {codes.map((tgt) => {
                  if (s === tgt) return <td key={tgt} className="cell-self" aria-label={t('courses.same')}>—</td>;
                  const p = pairs.find((x) => x.source === s && x.target === tgt)!;
                  const mine = enrollments.some((e) => e.courseId === p.courseId);
                  return (
                    <td key={tgt}>
                      <Link to={`/course/${p.courseId}`} className={`pair-cell ${p.status}`}>
                        {p.status === 'available' ? t('courses.lessonsReady', { count: p.availableLessons }) : t('courses.planned')}
                        {mine && profile && ' ★'}
                      </Link>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">{t('courses.legend')}</p>
    </div>
  );
}

export function CourseMap() {
  const { courseId = '' } = useParams();
  return (
    <ExplanationLang.Provider value={courseId.split('-')[0]}>
      <CkbEmbedContext.Provider value={courseId.endsWith('-ckb')}>
        <CourseMapInner />
      </CkbEmbedContext.Provider>
    </ExplanationLang.Provider>
  );
}

function CourseMapInner() {
  const { courseId = '' } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { bundle, profile, enrollments, setActiveCourse, activeCourseId, settings } = useApp();
  const { l } = useLText();
  const langName = useLanguageName();
  const course = bundle.courses.get(courseId);
  const [source, target] = courseId.split('-');
  const enrolled = enrollments.some((e) => e.courseId === courseId);
  const lessonsReady = useCourseLessons(course ? courseId : undefined);
  const progress = useLiveQuery(
    () => (profile ? db.lessonProgress.where('[profileId+courseId]').equals([profile.id, courseId]).toArray() : Promise.resolve([] as LessonProgress[])),
    [profile?.id, courseId], [],
  );

  const join = async () => {
    if (!profile) return;
    await enroll(profile.id, courseId, course?.version ?? '0.0.0');
    await setActiveCourse(courseId);
  };
  const activate = async () => { await setActiveCourse(courseId); navigate('/'); };

  if (!bundle.languages.has(source) || !bundle.languages.has(target)) return <Notice kind="error">{t('courses.unknown')}</Notice>;

  const header = (
    <header className="course-head">
      <h1>{course ? l(course.title) : t('courses.pairTitle', { target: langName(target), source: langName(source) })}</h1>
      {profile && source !== profile.nativeLang && <Notice kind="info">{t('courses.otherSource', { lang: langName(source) })}</Notice>}
      <div className="row gap wrap">
        {!enrolled && profile && <button type="button" className="btn btn-primary" onClick={join}>{t('courses.enroll')}</button>}
        {enrolled && activeCourseId !== courseId && <button type="button" className="btn btn-secondary" onClick={activate}>{t('courses.makeActive')}</button>}
        <Link to={`/alphabet/${target}`} className="btn btn-ghost">🔤 {t('areas.alphabet')}</Link>
      </div>
    </header>
  );

  if (!course) {
    return (
      <div>
        {header}
        <Notice kind="warn">{t('courses.noContentYet')}</Notice>
        <p>{t('courses.noContentHelp')}</p>
      </div>
    );
  }

  if (!lessonsReady) return <div>{header}<p role="status" className="muted">{t('common.loading')}</p></div>;
  const states = lessonStates(course, bundle, progress, settings.unlockAll);
  const coverage = alphabetCoverage(course, bundle);
  return (
    <div>
      {header}
      <LBlock value={course.description} className="lead" />
      <p><ReviewBadge status={course.provenance.reviewStatus} /> <span className="small muted">v{course.version}</span></p>
      {coverage && (
        <div className="coverage card">
          <div className="row gap wrap">
            <strong>{t('courses.alphabetCoverage', { taught: coverage.taught, total: coverage.total })}</strong>
            <ProgressBar value={coverage.taught / coverage.total} label={t('courses.alphabetCoverage', { taught: coverage.taught, total: coverage.total })} />
          </div>
          {coverage.missing.length > 0 && (
            <p className="small muted">{t('courses.alphabetMissing')}: <Txt text={coverage.missing.join(' ')} lang={course.target} /></p>
          )}
        </div>
      )}
      <ol className="level-list">
        {course.levels.map((level) => (
          <li key={level.code} className={`level level-${level.status}`}>
            <h2>
              <span className="level-code">{level.code}</span>{' '}
              <span className={`tag ${level.status === 'planned' ? 'tag-muted' : level.status === 'partial' ? 'tag-warn' : 'tag-ok'}`}>{t(`courses.levelStatus.${level.status}`)}</span>
            </h2>
            {level.units.length === 0 && <p className="muted small">{t('courses.levelEmpty')}</p>}
            {level.units.map((unit) => (
              <section key={unit.id} className="unit card" aria-labelledby={`u-${unit.id}`}>
                <h3 id={`u-${unit.id}`}><span aria-hidden="true">{unit.icon} </span><Txt text={l(unit.title)} lang={source} /></h3>
                <LBlock value={unit.description} className="small muted" />
                <ol className="lesson-path">
                  {unit.lessons.map((ref, i) => {
                    const st = states.get(ref.id)!;
                    const lesson = bundle.lessons.get(ref.id);
                    const title = lesson ? l(lesson.title) : l(ref.title);
                    const icon = { completed: '✓', available: String(i + 1), locked: '🔒', planned: '…' }[st.state];
                    const inner = (
                      <>
                        <span className={`node node-${st.state}`} aria-hidden="true">{icon}</span>
                        <Txt className="lesson-title" text={title} lang={source} />
                        <span className="small muted">
                          {t(`courses.lessonState.${st.state}`)}
                          {st.progress && ` · ${Math.round(st.progress.bestScore * 100)}%`}
                          {st.updated && ` · ${t('courses.updated')}`}
                        </span>
                      </>
                    );
                    return (
                      <li key={ref.id}>
                        {st.state === 'available' || st.state === 'completed'
                          ? <Link className={`lesson-link ${st.state}`} to={`/lesson/${ref.id}`}>{inner}</Link>
                          : <div className={`lesson-link ${st.state}`} aria-disabled="true">{inner}</div>}
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </li>
        ))}
      </ol>
      <p className="small muted"><Txt text={bundle.languages.get(target)!.endonym} lang={target} /> · {t('courses.honesty')}</p>
    </div>
  );
}
