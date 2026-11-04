/**
 * Uygulamayla birlikte gelen yerleşik içerik. Vite derleme sırasında tüm
 * JSON dosyalarını pakete gömer; böylece Service Worker önbelleğiyle birlikte
 * internet olmadan da kullanılabilir.
 *
 * Diller, sözlükler, kurs haritaları ve ses listeleri açılışta yüklenir; ders
 * dosyaları ise kurs başına ayrı parçalardadır ve kurs ilk kez açıldığında
 * (ya da öğrenci kayıtlıysa açılışta) yüklenir. Binlerce dersi her açılışta
 * ayrıştırmak telefonlarda açılışı yavaşlatıyordu.
 */
import { addDocument, emptyBundle, type ContentBundle, type LoadIssue } from './bundle';
import { expandPracticeLessons } from './practice';

const coreModules = import.meta.glob(
  ['../../content/**/*.json', '!../../content/courses/*/lessons/*.json'],
  { eager: true, import: 'default' },
);
const lessonModules = import.meta.glob('../../content/courses/*/lessons/*.json', { import: 'default' });

/** kurs kimliği → o kursun ders dosyalarını yükleyen işlevler */
const lessonLoaders = new Map<string, Array<[string, () => Promise<unknown>]>>();
for (const [file, load] of Object.entries(lessonModules)) {
  const courseId = file.match(/\/courses\/([^/]+)\/lessons\//)![1];
  const list = lessonLoaders.get(courseId) ?? [];
  list.push([file, load]);
  lessonLoaders.set(courseId, list);
}

let cached: { bundle: ContentBundle; issues: LoadIssue[] } | undefined;
/** Otomatik pratik dersleri üretilsin mi? Bütün kursları birden yükleyen ağır testler kapatır (bellek). */
let practiceExpansion = true;
export const setPracticeExpansion = (on: boolean) => { practiceExpansion = on; };
const loadedCourses = new Set<string>();
const pending = new Map<string, Promise<void>>();

/** Çekirdek içerik + şimdiye kadar yüklenmiş dersler (aynı nesne, yeni dersler eklendikçe büyür). */
export function loadBuiltinContent() {
  if (cached) return cached;
  const bundle = emptyBundle();
  const issues: LoadIssue[] = [];
  // Lisans dosyası önce yüklensin (sıra yalnızca okunabilirlik için)
  const files = Object.keys(coreModules).sort((a, b) => Number(b.endsWith('licenses.json')) - Number(a.endsWith('licenses.json')));
  for (const file of files) issues.push(...addDocument(bundle, file, coreModules[file]));
  cached = { bundle, issues };
  return cached;
}

/** Bu kursun yerleşik ders dosyası var mı? (İçe aktarılan paketlerin dersleri zaten yüklüdür.) */
export const hasBuiltinLessons = (courseId: string) => lessonLoaders.has(courseId);

export const builtinLessonsLoaded = (courseId: string) => !lessonLoaders.has(courseId) || loadedCourses.has(courseId);

/** Bir kursun derslerini yükleyip yerleşik demete ekler; aynı anda gelen çağrılar tek yüklemeyi paylaşır. */
export function loadBuiltinCourseLessons(courseId: string): Promise<void> {
  if (builtinLessonsLoaded(courseId)) return Promise.resolve();
  let p = pending.get(courseId);
  if (!p) {
    const { bundle, issues } = loadBuiltinContent();
    p = Promise.all(lessonLoaders.get(courseId)!.map(async ([file, load]) => [file, await load()] as const)).then((docs) => {
      for (const [file, raw] of docs.sort((a, b) => a[0].localeCompare(b[0]))) issues.push(...addDocument(bundle, file, raw));
      // Otomatik pratik, ünite tekrarı ve seviye sınavı dersleri (bellekte üretilir, bkz. practice.ts)
      if (practiceExpansion) expandPracticeLessons(bundle, courseId);
      loadedCourses.add(courseId);
      pending.delete(courseId);
    });
    pending.set(courseId, p);
  }
  return p;
}

/** Bütün kursların dersleri (doğrulama, testler, paket dışa aktarımı). */
export async function loadAllBuiltinLessons() {
  await Promise.all([...lessonLoaders.keys()].map(loadBuiltinCourseLessons));
  return loadBuiltinContent();
}

/** Yüklenmiş yerleşik dersleri başka bir demete (kopya) ekler; pakette aynı kimlikli ders varsa ona dokunmaz. */
export function addLoadedBuiltinLessons(target: ContentBundle, courseId?: string) {
  const { bundle } = loadBuiltinContent();
  if (target === bundle) return target;
  for (const [id, lesson] of bundle.lessons) {
    if (courseId && lesson.courseId !== courseId) continue;
    if (!target.lessons.has(id)) target.lessons.set(id, lesson);
  }
  return target;
}

export const loadedBuiltinCourses = () => new Set(loadedCourses);
