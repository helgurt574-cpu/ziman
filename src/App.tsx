import { useEffect } from 'react';
import { HashRouter, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppProvider, useApp } from './state/AppContext';
import { useLanguageName } from './ui/hooks';
import { Onboarding } from './ui/pages/Onboarding';
import { Home, PracticeHub, TopStats } from './ui/pages/Home';
import { CourseMap, CoursesPage } from './ui/pages/Courses';
import { LessonPlayer } from './ui/lesson/LessonPlayer';
import { AlphabetPage, GrammarPage, SpeakingPage, WordsPage } from './ui/pages/Study';
import { ReviewPage } from './ui/pages/Review';
import { PracticePage } from './ui/pages/Practice';
import { ProgressPage } from './ui/pages/ProgressPage';
import { LibraryPage } from './ui/pages/Library';
import { SettingsPage } from './ui/pages/Settings';

/** HashRouter: aynı derleme file:// (Tauri/Capacitor) ve web sunucusunda çalışsın diye. */
export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </AppProvider>
  );
}

function Shell() {
  const { t } = useTranslation();
  const { ready, profile, activeCourseId } = useApp();
  const langName = useLanguageName();
  const location = useLocation();
  // Yeni sayfa en üstten açılır (ders yolu kendi kaydırma yerini ayrıca geri yükler, bkz. LessonPath)
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  if (!ready) return <div className="loading" role="status">{t('common.loading')}</div>;
  if (!profile && location.pathname !== '/welcome') return <Navigate to="/welcome" replace />;
  if (location.pathname === '/welcome') return <Onboarding mode="new" />;
  const inLesson = location.pathname.startsWith('/lesson/');
  const [src, tgt] = activeCourseId?.split('-') ?? [];

  return (
    <div className={`shell ${inLesson ? 'in-lesson' : ''}`}>
      <a className="skip-link" href="#main">{t('common.skip')}</a>
      {!inLesson && (
        <header className="topbar">
          <NavLink to="/" className="brand-link" aria-label={t('areas.home')}>Ziman</NavLink>
          {activeCourseId && (
            <NavLink to={`/course/${activeCourseId}`} className="course-pill">
              {langName(src)} <span className="arrow" aria-hidden="true">→</span> {langName(tgt)}
            </NavLink>
          )}
          <NavLink to="/courses" className="btn btn-small btn-ghost">{t('courses.all')}</NavLink>
          <span className="spacer" />
          <TopStats />
          <NavLink to="/settings" className="profile-chip" aria-label={`${t('settings.profile')}: ${profile?.name ?? ''}`}><span aria-hidden="true">👤</span> {profile?.name}</NavLink>
        </header>
      )}
      <main id="main" className="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-course" element={<Onboarding mode="add-course" />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/course/:courseId" element={<CourseMap />} />
          <Route path="/lesson/:lessonId" element={<LessonPlayer />} />
          <Route path="/alphabet" element={<AlphabetPage />} />
          <Route path="/alphabet/:lang" element={<AlphabetPage />} />
          <Route path="/grammar" element={<GrammarPage />} />
          <Route path="/words" element={<WordsPage />} />
          <Route path="/speaking" element={<SpeakingPage />} />
          <Route path="/practice" element={<PracticeHub />} />
          <Route path="/practice/:mode" element={<PracticePage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!inLesson && (
        <nav className="bottom-nav" aria-label={t('common.mainNav')}>
          <NavLink to="/" end><span aria-hidden="true">🏠</span><span className="nav-label">{t('areas.home')}</span></NavLink>
          <NavLink to="/practice" end><span aria-hidden="true">🏋️</span><span className="nav-label">{t('areas.practice')}</span></NavLink>
          <NavLink to="/review"><span aria-hidden="true">🃏</span><span className="nav-label">{t('areas.review')}</span></NavLink>
          <NavLink to="/progress"><span aria-hidden="true">📈</span><span className="nav-label">{t('areas.progress')}</span></NavLink>
          <NavLink to="/settings"><span aria-hidden="true">⚙️</span><span className="nav-label">{t('areas.settings')}</span></NavLink>
        </nav>
      )}
    </div>
  );
}
