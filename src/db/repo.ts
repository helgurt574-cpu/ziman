/** Uygulamanın veri erişim işlemleri. Arayüz bileşenleri doğrudan Dexie'ye değil buraya bağlanır. */
import { db, type AttemptRecord, type Enrollment, type LearnerProfile, type LessonProgress, type ReviewCard } from './db';
import { sm2, type Grade } from '../lib/srs';
import type { Lesson, Skill } from '../content/schema';
import type { CkbScript } from '../ui/ckbScript';

export const newId = () =>
  (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`);

// --- Ayarlar ----------------------------------------------------------------

export interface AppSettings {
  activeProfileId?: string;
  theme: 'system' | 'light' | 'dark';
  fontScale: number; // 0.85 - 1.3
  gamification: boolean; // puan, rozet, günlük hedef
  streaks: boolean; // seri göstergesi
  dailyGoal: number; // günlük alıştırma hedefi
  syntheticAudio: boolean; // yapay (TTS/eSpeak) sesleri kullan
  reduceMotion: boolean;
  /** İnceleme modu: bütün hazır dersler kilitsiz açılır (öğretmen/uzman incelemesi için). */
  unlockAll: boolean;
  /** Soranî yazısı: Arap harfli önde + Latin okunuş altta (varsayılan), Latin önde + Arap harfli altta,
   *  yalnız Latin ya da yalnız Arap harfli. */
  ckbScript: CkbScript;
}

export const DEFAULT_SETTINGS: AppSettings = {
  // Varsayılan açık, renkli tema (proje sahibinin isteği, 2026-11-04); koyu tema Ayarlar'da
  theme: 'light', fontScale: 1, gamification: true, streaks: true, dailyGoal: 20,
  syntheticAudio: true, reduceMotion: false,
  // İçerik inceleme aşamasında kilitler kapalı (proje sahibinin isteği, 2026-10-27)
  unlockAll: true,
  // Soranî Arap harfli asıl yazımla önde, Latin okunuş altta (proje sahibinin isteği, 2026-11-02;
  // önceki karar 2026-10-28: Latin önde)
  ckbScript: 'arabLatin',
};

export async function loadSettings(): Promise<AppSettings> {
  const rows = await db.settings.toArray();
  const out: Record<string, unknown> = { ...DEFAULT_SETTINGS };
  for (const r of rows) out[r.key] = r.value;
  // Bir kerelik: yazı boyutu %100'e döner (2026-11-05). Bazı cihazlarda %150 kayıtlı kalmıştı ve yeni
  // ölçekli düzende ekrana sığmıyordu; öğrenci isterse yeniden değiştirebilir (en çok %130).
  if (!rows.some((r) => r.key === FONT_RESET_KEY)) {
    out.fontScale = DEFAULT_SETTINGS.fontScale;
    await db.settings.bulkPut([{ key: 'fontScale', value: DEFAULT_SETTINGS.fontScale }, { key: FONT_RESET_KEY, value: true }]);
  }
  out.fontScale = Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, Number(out.fontScale) || 1));
  return out as unknown as AppSettings;
}

const FONT_RESET_KEY = 'fontScaleReset-2026-11-05';
export const MIN_FONT_SCALE = 0.85;
export const MAX_FONT_SCALE = 1.3;

export async function saveSetting<K extends keyof AppSettings>(key: K, value: AppSettings[K]) {
  await db.settings.put({ key, value });
  // Öğrencinin kendi seçtiği yazı boyutu bir kerelik sıfırlamadan etkilenmez
  if (key === 'fontScale') await db.settings.put({ key: FONT_RESET_KEY, value: true });
}

// --- Profiller ve kurslar --------------------------------------------------

export async function createProfile(p: Omit<LearnerProfile, 'id' | 'createdAt'>): Promise<LearnerProfile> {
  const profile: LearnerProfile = { ...p, id: newId(), createdAt: Date.now() };
  await db.profiles.add(profile);
  await saveSetting('activeProfileId', profile.id);
  return profile;
}

export async function updateProfile(id: string, changes: Partial<LearnerProfile>) {
  await db.profiles.update(id, changes);
}

export async function deleteProfile(id: string) {
  await db.transaction('rw', [db.profiles, db.enrollments, db.lessonProgress, db.attempts, db.reviewCards], async () => {
    await db.profiles.delete(id);
    await db.enrollments.where('profileId').equals(id).delete();
    await db.lessonProgress.where('profileId').equals(id).delete();
    await db.attempts.where('profileId').equals(id).delete();
    await db.reviewCards.where('profileId').equals(id).delete();
  });
}

export async function enroll(profileId: string, courseId: string, courseVersion: string): Promise<Enrollment> {
  const id = `${profileId}:${courseId}`;
  const existing = await db.enrollments.get(id);
  if (existing) return existing;
  const e: Enrollment = { id, profileId, courseId, courseVersion, enrolledAt: Date.now(), lastActiveAt: Date.now() };
  await db.enrollments.add(e);
  return e;
}

export async function unenroll(profileId: string, courseId: string) {
  await db.enrollments.delete(`${profileId}:${courseId}`);
}

// --- Ders ilerlemesi -------------------------------------------------------

export interface LessonResult {
  profileId: string;
  courseId: string;
  lesson: Lesson;
  score: number; // değerlendirme bölümündeki ilk deneme başarısı (0-1)
  points: number;
  attempts: Omit<AttemptRecord, 'id' | 'profileId' | 'courseId' | 'lessonId'>[];
}

export async function recordAttempt(a: Omit<AttemptRecord, 'id'>) {
  await db.attempts.add(a);
}

/** Dersi kaydeder; en iyi puan korunur, tekrar kartları oluşturulur. */
export async function completeLesson(r: LessonResult): Promise<LessonProgress> {
  const now = Date.now();
  const id = `${r.profileId}:${r.lesson.id}`;
  const passed = r.score >= r.lesson.passThreshold;
  return db.transaction('rw', [db.lessonProgress, db.enrollments, db.reviewCards], async () => {
    const prev = await db.lessonProgress.get(id);
    const progress: LessonProgress = {
      id, profileId: r.profileId, courseId: r.courseId, lessonId: r.lesson.id,
      lessonVersion: r.lesson.version,
      status: passed || prev?.status === 'completed' ? 'completed' : 'in_progress',
      bestScore: Math.max(prev?.bestScore ?? 0, r.score),
      lastScore: r.score,
      passed: passed || !!prev?.passed,
      attempts: (prev?.attempts ?? 0) + 1,
      points: Math.max(prev?.points ?? 0, r.points),
      completedAt: passed ? (prev?.completedAt ?? now) : prev?.completedAt,
      updatedAt: now,
      // Yeniden geçilen ders tekrar listesinden çıkar
      ...(prev?.relearnAt !== undefined && !passed ? { relearnAt: prev.relearnAt } : {}),
    };
    await db.lessonProgress.put(progress);
    await db.enrollments.update(`${r.profileId}:${r.courseId}`, { lastLessonId: r.lesson.id, lastActiveAt: now });
    await ensureReviewCards(r.profileId, r.courseId, [
      ...r.lesson.targetWords.map((refId) => ({ kind: 'word' as const, refId })),
      ...r.lesson.targetLetters.map((refId) => ({ kind: 'letter' as const, refId })),
    ]);
    return progress;
  });
}

/** Kaç ders sonra "tam öğrenemedim" dersi yeniden önüne gelsin */
export const RELEARN_AFTER_LESSONS = 3;

/** "Tam öğrenemedim, sonra tekrar göster": birkaç ders sonra ana sayfada yeniden önerilir. */
export async function markRelearn(profileId: string, courseId: string, lessonId: string) {
  const done = await db.lessonProgress.where('[profileId+courseId]').equals([profileId, courseId]).filter((p) => p.status === 'completed').count();
  await db.lessonProgress.update(`${profileId}:${lessonId}`, { relearnAt: done + RELEARN_AFTER_LESSONS });
}

export async function clearRelearn(profileId: string, lessonId: string) {
  const p = await db.lessonProgress.get(`${profileId}:${lessonId}`);
  if (p && p.relearnAt !== undefined) {
    const { relearnAt: _drop, ...rest } = p;
    await db.lessonProgress.put(rest);
  }
}

export async function ensureReviewCards(profileId: string, courseId: string, refs: { kind: 'word' | 'letter'; refId: string }[]) {
  const now = Date.now();
  for (const { kind, refId } of refs) {
    const id = `${profileId}:${courseId}:${kind}:${refId}`;
    if (await db.reviewCards.get(id)) continue;
    await db.reviewCards.add({ id, profileId, courseId, kind, refId, createdAt: now, scheduler: sm2.id, ...sm2.initial(now) });
  }
}

export async function addWordToReview(profileId: string, courseId: string, entryId: string) {
  await ensureReviewCards(profileId, courseId, [{ kind: 'word', refId: entryId }]);
}

export async function gradeCard(card: ReviewCard, grade: Grade, now = Date.now()) {
  const next = sm2.review(card, grade, now);
  await db.reviewCards.put({ ...card, ...next });
  return next;
}

export async function dueCards(profileId: string, courseId: string, now = Date.now()): Promise<ReviewCard[]> {
  const cards = await db.reviewCards.where('[profileId+courseId]').equals([profileId, courseId]).toArray();
  return cards.filter((c) => c.due <= now).sort((a, b) => a.due - b.due);
}

// --- Beceri istatistikleri --------------------------------------------------

export interface SkillStat { skill: Skill; total: number; correct: number; firstTryRate: number }

export async function skillStats(profileId: string, courseId: string): Promise<SkillStat[]> {
  const rows = await db.attempts.where('[profileId+courseId]').equals([profileId, courseId]).toArray();
  const map = new Map<Skill, { total: number; correct: number; first: number; firstOk: number }>();
  for (const r of rows) {
    const s = map.get(r.skill) ?? { total: 0, correct: 0, first: 0, firstOk: 0 };
    s.total++;
    if (r.correct) s.correct++;
    if (r.firstTry) { s.first++; if (r.correct) s.firstOk++; }
    map.set(r.skill, s);
  }
  return [...map.entries()].map(([skill, s]) => ({ skill, total: s.total, correct: s.correct, firstTryRate: s.first ? s.firstOk / s.first : 0 }));
}

/** En sık yanlış yapılan alıştırmalar (tekrar önceliği için). */
export async function weakExercises(profileId: string, courseId: string, limit = 5) {
  const rows = await db.attempts.where('[profileId+courseId]').equals([profileId, courseId]).toArray();
  const counts = new Map<string, { lessonId: string; exerciseId: string; wrong: number; total: number }>();
  for (const r of rows) {
    const k = `${r.lessonId}/${r.exerciseId}`;
    const c = counts.get(k) ?? { lessonId: r.lessonId, exerciseId: r.exerciseId, wrong: 0, total: 0 };
    c.total++;
    if (!r.correct) c.wrong++;
    counts.set(k, c);
  }
  return [...counts.values()].filter((c) => c.wrong > 0).sort((a, b) => b.wrong - a.wrong).slice(0, limit);
}

/** Bugünkü (yerel saat) alıştırma sayısı ve art arda çalışılan gün sayısı. */
export async function activitySummary(profileId: string, now = new Date()) {
  const rows = await db.attempts.where('profileId').equals(profileId).toArray();
  const dayKey = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; };
  const days = new Set(rows.map((r) => dayKey(r.at)));
  const today = dayKey(now.getTime());
  const todayCount = rows.filter((r) => dayKey(r.at) === today).length;
  let streak = 0;
  const cursor = new Date(now);
  if (!days.has(today)) cursor.setDate(cursor.getDate() - 1);
  while (days.has(dayKey(cursor.getTime()))) { streak++; cursor.setDate(cursor.getDate() - 1); }
  return { todayCount, streak };
}
