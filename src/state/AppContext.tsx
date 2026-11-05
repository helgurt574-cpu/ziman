import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CkbScriptContext } from '../ui/ckbScript';
import { normalizeCkbLatin, setCkbLatinOverrides } from '../lib/ckbLatin';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Enrollment, type LearnerProfile } from '../db/db';
import { DEFAULT_SETTINGS, loadSettings, saveSetting, type AppSettings } from '../db/repo';
import type { ContentBundle } from '../content/bundle';
import { addLoadedBuiltinLessons, builtinLessonsLoaded, loadBuiltinContent, loadBuiltinCourseLessons, loadedBuiltinCourses } from '../content/builtin';
import { cloneBundle } from '../content/packages';
import { loadAllContent } from '../content/packages';
import { AudioService } from '../audio/AudioService';
import { detectPlatform } from '../platform/platform';
import { SystemBars, SystemBarsStyle } from '@capacitor/core';
import { applyUiLanguage, pickInitialUiLanguage } from '../i18n';

interface AppState {
  bundle: ContentBundle;
  reloadContent: () => Promise<void>;
  settings: AppSettings;
  setSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => Promise<void>;
  profiles: LearnerProfile[];
  profile?: LearnerProfile;
  enrollments: Enrollment[];
  activeCourseId?: string;
  setActiveCourse: (courseId: string) => Promise<void>;
  audio: AudioService;
  ready: boolean;
  /** Ders dosyaları yüklenmiş kurslar (yerleşik dersler kurs başına sonradan yüklenir). */
  loadedCourses: ReadonlySet<string>;
  ensureLessons: (courseId: string) => Promise<void>;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [bundle, setBundle] = useState<ContentBundle>(() => loadBuiltinContent().bundle);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [audio] = useState(() => new AudioService(bundle, DEFAULT_SETTINGS.syntheticAudio));

  const [loadedCourses, setLoadedCourses] = useState<ReadonlySet<string>>(() => loadedBuiltinCourses());

  const reloadContent = useCallback(async () => {
    const b = await loadAllContent();
    setBundle(b);
  }, []);

  const ensureLessons = useCallback(async (courseId: string) => {
    await loadBuiltinCourseLessons(courseId);
    const builtin = loadBuiltinContent().bundle;
    setBundle((b) => {
      if (b === builtin) return cloneBundle(b); // yerinde büyüdü; yeni başvuru ki useMemo'lar yenilensin
      const missing = [...builtin.lessons.values()].some((l) => l.courseId === courseId && !b.lessons.has(l.id));
      return missing ? addLoadedBuiltinLessons(cloneBundle(b), courseId) : b;
    });
    setLoadedCourses((s) => (s.has(courseId) ? s : new Set(s).add(courseId)));
  }, []);

  useEffect(() => { audio.setBundle(bundle); }, [audio, bundle]);

  // Soranî sözlüğündeki elle yazılmış Latin okunuşlar, otomatik çevirinin önüne geçer
  useEffect(() => {
    const map = new Map<string, string>();
    for (const e of bundle.lexicons.get('ckb')?.values() ?? []) {
      if (e.translit) map.set(e.lemma, normalizeCkbLatin(e.translit));
    }
    setCkbLatinOverrides(map);
  }, [bundle]);

  useEffect(() => {
    void reloadContent();
    void loadSettings().then((s) => { setSettings(s); setSettingsLoaded(true); });
  }, [reloadContent]);

  useEffect(() => { audio.setAllowSynthetic(settings.syntheticAudio); }, [audio, settings.syntheticAudio]);

  const profiles = useLiveQuery(() => db.profiles.orderBy('createdAt').toArray(), [], undefined);
  const profile = profiles?.find((p) => p.id === settings.activeProfileId) ?? profiles?.[0];
  const enrollments = useLiveQuery(
    () => (profile ? db.enrollments.where('profileId').equals(profile.id).toArray() : Promise.resolve([] as Enrollment[])),
    [profile?.id],
    [] as Enrollment[],
  );
  const activeCourseId = [...enrollments].sort((a, b) => b.lastActiveAt - a.lastActiveAt)[0]?.courseId;

  // Kayıtlı kursların dersleri açılışta yüklensin (önce etkin kurs)
  useEffect(() => {
    if (activeCourseId) void ensureLessons(activeCourseId);
    for (const e of enrollments) void ensureLessons(e.courseId);
  }, [enrollments, activeCourseId, ensureLessons]);

  // Arayüz dili ve yön
  useEffect(() => {
    const lang = profile?.uiLang ?? pickInitialUiLanguage();
    applyUiLanguage(lang, bundle.languages.get(lang)?.direction ?? 'ltr');
  }, [profile?.uiLang, bundle]);

  // Görünüm ayarları
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-scale', String(settings.fontScale));
    root.dataset.theme = settings.theme;
    root.dataset.reduceMotion = String(settings.reduceMotion);
    // Android: durum çubuğu simgeleri temaya uysun (açık temada koyu simgeler). Telefon gece modundayken
    // simgeler beyaz kalıp açık renkli üst çubukta okunmuyordu.
    if (detectPlatform() === 'capacitor') {
      const dark = settings.theme === 'dark' || (settings.theme === 'system' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches);
      void SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => undefined);
    }
  }, [settings.fontScale, settings.theme, settings.reduceMotion]);

  const setSetting = useCallback(async <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    await saveSetting(key, value);
    setSettings((s) => ({ ...s, [key]: value }));
  }, []);

  const setActiveCourse = useCallback(async (courseId: string) => {
    if (!profile) return;
    await db.enrollments.update(`${profile.id}:${courseId}`, { lastActiveAt: Date.now() });
  }, [profile]);

  const value = useMemo<AppState>(() => ({
    bundle, reloadContent, settings, setSetting, profiles: profiles ?? [], profile, enrollments,
    activeCourseId, setActiveCourse, audio, ready: settingsLoaded && profiles !== undefined,
    loadedCourses, ensureLessons,
  }), [bundle, reloadContent, settings, setSetting, profiles, profile, enrollments, activeCourseId, setActiveCourse, audio, settingsLoaded, loadedCourses, ensureLessons]);

  return <Ctx.Provider value={value}><CkbScriptContext.Provider value={settings.ckbScript}>{children}</CkbScriptContext.Provider></Ctx.Provider>;
}

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp, AppProvider içinde kullanılmalı');
  return v;
}

/** Kursun ders dosyalarını (gerekirse) yükler; yüklenince true döner. */
export function useCourseLessons(courseId: string | undefined): boolean {
  const { loadedCourses, ensureLessons } = useApp();
  useEffect(() => { if (courseId) void ensureLessons(courseId); }, [courseId, ensureLessons]);
  return !courseId || loadedCourses.has(courseId) || builtinLessonsLoaded(courseId);
}

/** Aktif kurs ve ilgili diller (yoksa undefined). */
export function useActiveCourse() {
  const { bundle, activeCourseId } = useApp();
  const course = activeCourseId ? bundle.courses.get(activeCourseId) : undefined;
  return {
    course,
    source: course ? bundle.languages.get(course.source) : undefined,
    target: course ? bundle.languages.get(course.target) : undefined,
  };
}
