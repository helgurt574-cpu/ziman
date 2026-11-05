import { beforeEach, describe, expect, it } from 'vitest';
import { ZimanDB, useDatabase, db } from './db';
import {
  activitySummary, completeLesson, createProfile, dueCards, enroll, gradeCard, loadSettings,
  recordAttempt, saveSetting, skillStats, weakExercises, markRelearn, RELEARN_AFTER_LESSONS,
} from './repo';
import { exportBackup, parseBackup, restoreBackup } from './backup';
import { loadAllBuiltinLessons } from '../content/builtin';

const { bundle } = await loadAllBuiltinLessons();
const lessonKmr = bundle.lessons.get('tr-kmr.a0.u1.l1')!;
const lessonCkb = bundle.lessons.get('tr-ckb.a0.u1.l1')!;

let n = 0;
beforeEach(async () => {
  // Her test kendi boş veri tabanıyla başlar
  useDatabase(new ZimanDB(`ziman-test-${++n}`));
  await db.open();
});

async function setup() {
  const p = await createProfile({ name: 'Test', nativeLang: 'tr', uiLang: 'tr' });
  await enroll(p.id, 'tr-kmr', '0.1.0');
  await enroll(p.id, 'tr-ckb', '0.1.0');
  return p;
}

describe('ilerleme', () => {
  it('iki kursa kayıt olunur ve ilerlemeler ayrı tutulur', async () => {
    const p = await setup();
    await completeLesson({ profileId: p.id, courseId: 'tr-kmr', lesson: lessonKmr, score: 0.9, points: 80, attempts: [] });
    const kmr = await db.lessonProgress.where('[profileId+courseId]').equals([p.id, 'tr-kmr']).toArray();
    const ckb = await db.lessonProgress.where('[profileId+courseId]').equals([p.id, 'tr-ckb']).toArray();
    expect(kmr).toHaveLength(1);
    expect(kmr[0]).toMatchObject({ status: 'completed', passed: true, bestScore: 0.9 });
    expect(ckb).toHaveLength(0);
    expect(await dueCards(p.id, 'tr-ckb')).toHaveLength(0);
    expect((await dueCards(p.id, 'tr-kmr')).length).toBe(lessonKmr.targetWords.length + lessonKmr.targetLetters.length);
  });

  it('düşük puan dersi tamamlamaz; sonraki daha düşük puan en iyi puanı silmez', async () => {
    const p = await setup();
    let pr = await completeLesson({ profileId: p.id, courseId: 'tr-ckb', lesson: lessonCkb, score: 0.5, points: 20, attempts: [] });
    expect(pr).toMatchObject({ status: 'in_progress', passed: false });
    await completeLesson({ profileId: p.id, courseId: 'tr-ckb', lesson: lessonCkb, score: 0.8, points: 60, attempts: [] });
    pr = await completeLesson({ profileId: p.id, courseId: 'tr-ckb', lesson: lessonCkb, score: 0.4, points: 10, attempts: [] });
    expect(pr).toMatchObject({ status: 'completed', passed: true, bestScore: 0.8, lastScore: 0.4, attempts: 3, points: 60 });
  });

  it('veriler veri tabanı kapatılıp yeniden açılınca korunur', async () => {
    const p = await setup();
    await completeLesson({ profileId: p.id, courseId: 'tr-kmr', lesson: lessonKmr, score: 1, points: 100, attempts: [] });
    await saveSetting('fontScale', 1.2);
    const name = db.name;
    db.close();
    useDatabase(new ZimanDB(name));
    await db.open();
    expect(await db.lessonProgress.get(`${p.id}:${lessonKmr.id}`)).toMatchObject({ status: 'completed', points: 100 });
    expect((await loadSettings()).fontScale).toBe(1.2);
    expect((await loadSettings()).activeProfileId).toBe(p.id);
  });

  it('tekrar kartı derecelendirilince ileri bir tarihe ertelenir', async () => {
    const p = await setup();
    await completeLesson({ profileId: p.id, courseId: 'tr-kmr', lesson: lessonKmr, score: 1, points: 0, attempts: [] });
    const [card] = await dueCards(p.id, 'tr-kmr');
    const before = (await dueCards(p.id, 'tr-kmr')).length;
    await gradeCard(card, 'good');
    expect((await dueCards(p.id, 'tr-kmr')).length).toBe(before - 1);
  });

  it('beceriler ayrı ölçülür ve hata geçmişi tutulur', async () => {
    const p = await setup();
    const base = { profileId: p.id, courseId: 'tr-kmr', lessonId: lessonKmr.id, answer: 'x', at: Date.now() };
    await recordAttempt({ ...base, exerciseId: 'a', skill: 'listening', correct: false, firstTry: true });
    await recordAttempt({ ...base, exerciseId: 'a', skill: 'listening', correct: true, firstTry: false });
    await recordAttempt({ ...base, exerciseId: 'b', skill: 'reading', correct: true, firstTry: true });
    const stats = await skillStats(p.id, 'tr-kmr');
    expect(stats.find((s) => s.skill === 'listening')).toMatchObject({ total: 2, firstTryRate: 0 });
    expect(stats.find((s) => s.skill === 'reading')).toMatchObject({ total: 1, firstTryRate: 1 });
    expect(await weakExercises(p.id, 'tr-kmr')).toEqual([expect.objectContaining({ exerciseId: 'a', wrong: 1 })]);
    expect(await activitySummary(p.id)).toEqual({ todayCount: 3, streak: 1 });
  });
});

describe('yedekleme', () => {
  it('dışa aktarılan yedek temiz bir veri tabanına aynen geri yüklenir', async () => {
    const p = await setup();
    await completeLesson({ profileId: p.id, courseId: 'tr-kmr', lesson: lessonKmr, score: 0.9, points: 70, attempts: [] });
    const backup = JSON.parse(JSON.stringify(await exportBackup()));

    useDatabase(new ZimanDB('ziman-restore-target'));
    await db.open();
    await restoreBackup(parseBackup(backup));
    expect(await db.profiles.count()).toBe(1);
    expect(await db.enrollments.count()).toBe(2);
    expect(await db.lessonProgress.get(`${p.id}:${lessonKmr.id}`)).toMatchObject({ bestScore: 0.9 });
    expect(await db.reviewCards.count()).toBeGreaterThan(0);
    expect((await loadSettings()).activeProfileId).toBe(p.id);
  });

  it('geçersiz yedek dosyasını reddeder', () => {
    expect(() => parseBackup({ format: 'something-else' })).toThrow(/Geçersiz yedek/);
    expect(() => parseBackup({ format: 'ziman-backup', version: 99, exportedAt: '', tables: {} })).toThrow();
  });
});

describe('yazı boyutu', () => {
  it('kayıtlı %150 bir kereliğine %100 olur; sonra seçilen değer korunur, en çok %130', async () => {
    await db.settings.put({ key: 'fontScale', value: 1.5 });
    expect((await loadSettings()).fontScale).toBe(1);
    await saveSetting('fontScale', 1.2);
    expect((await loadSettings()).fontScale).toBe(1.2);
    await saveSetting('fontScale', 1.6);
    expect((await loadSettings()).fontScale).toBe(1.3);
  });
});

describe('tam öğrenemedim', () => {
  it('işaretlenen ders birkaç ders sonra zamanı gelir; yeniden geçilince listeden çıkar', async () => {
    const p = await setup();
    await completeLesson({ profileId: p.id, courseId: 'tr-kmr', lesson: lessonKmr, score: 1, points: 10, attempts: [] });
    await markRelearn(p.id, 'tr-kmr', lessonKmr.id);
    const marked = await db.lessonProgress.get(`${p.id}:${lessonKmr.id}`);
    expect(marked?.relearnAt).toBe(1 + RELEARN_AFTER_LESSONS);
    // Başarısız yeni deneme işareti silmez; geçilen deneme siler
    await completeLesson({ profileId: p.id, courseId: 'tr-kmr', lesson: lessonKmr, score: 0.1, points: 0, attempts: [] });
    expect((await db.lessonProgress.get(`${p.id}:${lessonKmr.id}`))?.relearnAt).toBe(1 + RELEARN_AFTER_LESSONS);
    await completeLesson({ profileId: p.id, courseId: 'tr-kmr', lesson: lessonKmr, score: 1, points: 10, attempts: [] });
    expect((await db.lessonProgress.get(`${p.id}:${lessonKmr.id}`))?.relearnAt).toBeUndefined();
  });
});
