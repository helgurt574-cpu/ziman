import { describe, expect, it } from 'vitest';
import { builtinLessonsLoaded, hasBuiltinLessons, loadBuiltinContent, loadBuiltinCourseLessons } from './builtin';
import { languagePairs } from '../lib/pairs';

describe('yerleşik derslerin kurs başına yüklenmesi', () => {
  it('açılışta ders yüklenmez; kurs açılınca yalnız o kursun dersleri gelir', async () => {
    const { bundle } = loadBuiltinContent();
    expect(bundle.courses.size).toBe(30);
    expect(bundle.lessons.size).toBe(0);
    // Katalog sayıları ders dosyaları olmadan da doğru
    expect(languagePairs(bundle).find((p) => p.courseId === 'tr-kmr')!.availableLessons).toBeGreaterThan(0);

    expect(hasBuiltinLessons('tr-kmr')).toBe(true);
    expect(builtinLessonsLoaded('tr-kmr')).toBe(false);
    await Promise.all([loadBuiltinCourseLessons('tr-kmr'), loadBuiltinCourseLessons('tr-kmr')]);
    expect(builtinLessonsLoaded('tr-kmr')).toBe(true);
    const ids = [...bundle.lessons.keys()];
    expect(ids.every((id) => id.startsWith('tr-kmr.'))).toBe(true);
    const course = bundle.courses.get('tr-kmr')!;
    const available = course.levels.flatMap((l) => l.units.flatMap((u) => u.lessons)).filter((l) => l.status === 'available');
    expect(ids.length).toBe(available.length);
    expect(loadBuiltinContent().issues).toEqual([]);
  }, 60_000);
});
