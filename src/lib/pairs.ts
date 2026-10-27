import type { ContentBundle } from '../content/bundle';
import type { Course } from '../content/schema';

export interface LanguagePair {
  source: string;
  target: string;
  courseId: string;
  course?: Course;
  /** available: en az bir hazır ders var; planned: müfredat henüz yazılmadı */
  status: 'available' | 'planned';
  availableLessons: number;
  plannedLessons: number;
}

/** Arayüzde gösterim sırası; listede olmayan yeni diller alfabetik olarak sona eklenir. */
export const LANGUAGE_ORDER = ['tr', 'en', 'kmr', 'ckb', 'ar', 'fa'];

export function orderedLanguageCodes(bundle: ContentBundle): string[] {
  const rank = (c: string) => { const i = LANGUAGE_ORDER.indexOf(c); return i < 0 ? LANGUAGE_ORDER.length : i; };
  return [...bundle.languages.keys()].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

export const courseIdFor = (source: string, target: string) => `${source}-${target}`;

/** Yüklü bütün diller arasındaki tüm yönlü eşleşmeler (n·(n−1)). */
export function languagePairs(bundle: ContentBundle): LanguagePair[] {
  const codes = orderedLanguageCodes(bundle);
  const pairs: LanguagePair[] = [];
  for (const source of codes) {
    for (const target of codes) {
      if (source === target) continue;
      const courseId = courseIdFor(source, target);
      const course = bundle.courses.get(courseId);
      let available = 0;
      let planned = 0;
      course?.levels.forEach((lv) => lv.units.forEach((u) => u.lessons.forEach((l) => {
        // Ders dosyaları kurs açılınca yüklenir; hazır sayısı kurs haritasından gelir (dosya varlığını içerik doğrulaması garanti eder).
        if (l.status === 'available') available++;
        else planned++;
      })));
      pairs.push({ source, target, courseId, course, status: available > 0 ? 'available' : 'planned', availableLessons: available, plannedLessons: planned });
    }
  }
  return pairs;
}
