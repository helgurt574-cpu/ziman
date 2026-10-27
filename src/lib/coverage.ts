import type { ContentBundle } from '../content/bundle';
import type { Course } from '../content/schema';

export interface AlphabetCoverage {
  total: number;
  taught: number;
  /** Henüz hiçbir hazır derste öğretilmeyen harfler (glif) */
  missing: string[];
}

/**
 * Bir kursun hazır derslerinin hedef alfabenin ne kadarını öğrettiği.
 * Öğretilmiş sayılır: dersin `targetLetters` listesinde ya da bir harf bölümünde yer alan harf.
 */
export function alphabetCoverage(course: Course, bundle: ContentBundle): AlphabetCoverage | undefined {
  const lang = bundle.languages.get(course.target);
  if (!lang) return undefined;
  const taught = new Set<string>();
  for (const level of course.levels) for (const unit of level.units) for (const ref of unit.lessons) {
    const lesson = ref.status === 'available' ? bundle.lessons.get(ref.id) : undefined;
    if (!lesson) continue;
    lesson.targetLetters.forEach((l) => taught.add(l));
    for (const s of lesson.sections) if (s.type === 'letters') s.letters.forEach((l) => taught.add(l.letterId));
  }
  const ids = lang.alphabet.map((c) => c.id);
  return {
    total: ids.length,
    taught: ids.filter((id) => taught.has(id)).length,
    missing: lang.alphabet.filter((c) => !taught.has(c.id)).map((c) => c.glyph),
  };
}
