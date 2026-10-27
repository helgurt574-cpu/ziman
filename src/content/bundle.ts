/**
 * Ham JSON belgelerinden (yerleşik içerik, içe aktarılan paket) çalışma
 * zamanında kullanılan içerik demetini oluşturur. Tarayıcıya ve Node'a
 * bağımlı değildir; hem uygulama hem doğrulama betiği kullanır.
 */
import {
  AudioManifest, ContentLicense, Course, Language, Lesson, Lexicon, ContentPackage,
  type AudioAsset, type VocabularyEntry, type Provenance,
} from './schema';
import { normalizeAnswer } from '../lib/text';

export interface ResolvedAudio extends AudioAsset {
  language: string;
  /** builtin ya da içe aktarılan paket kimliği (dosyanın nereden okunacağı) */
  origin_package: string;
  provenance: Provenance;
}

/** Ses araması için anahtar: büyük/küçük harf ve kenar noktalaması önemsiz. */
export const audioKey = (text: string) => normalizeAnswer(text, { ignoreHarakat: false });
import { z } from 'zod';

export interface ContentBundle {
  licenses: Map<string, ContentLicense>;
  languages: Map<string, Language>;
  /** dil → (kelime kimliği → kayıt) */
  lexicons: Map<string, Map<string, VocabularyEntry & { provenance: Provenance }>>;
  courses: Map<string, Course>;
  lessons: Map<string, Lesson>;
  /** dil → (normalleştirilmiş metin → ses) */
  audio: Map<string, Map<string, ResolvedAudio>>;
  /** Hangi paketten geldi (yerleşik ya da içe aktarılan paket kimliği) */
  origins: Map<string, string>;
}

export interface LoadIssue {
  file: string;
  message: string;
}

export function emptyBundle(): ContentBundle {
  return {
    licenses: new Map(), languages: new Map(), lexicons: new Map(),
    courses: new Map(), lessons: new Map(), audio: new Map(), origins: new Map(),
  };
}

const LicenseFile = z.object({ licenses: z.array(ContentLicense) });

function formatZodError(err: z.ZodError): string {
  return err.issues
    .slice(0, 8)
    .map((i) => `${i.path.join('.') || '(kök)'}: ${i.message}`)
    .join('; ');
}

/** Tek bir ham belgeyi türüne göre ayrıştırıp demete ekler. */
export function addDocument(bundle: ContentBundle, file: string, raw: unknown, origin = 'builtin'): LoadIssue[] {
  const kind = (raw as { kind?: string } | null)?.kind;
  const issues: LoadIssue[] = [];
  const parse = <T>(schema: z.ZodType<T>): T | undefined => {
    const r = schema.safeParse(raw);
    if (!r.success) {
      issues.push({ file, message: formatZodError(r.error) });
      return undefined;
    }
    return r.data;
  };

  if (kind === undefined && raw && typeof raw === 'object' && 'licenses' in raw) {
    const d = parse(LicenseFile);
    d?.licenses.forEach((l) => bundle.licenses.set(l.id, l));
    return issues;
  }
  switch (kind) {
    case 'language': {
      const d = parse(Language);
      if (d) { bundle.languages.set(d.code, d); bundle.origins.set(`language:${d.code}`, origin); }
      break;
    }
    case 'lexicon': {
      const d = parse(Lexicon);
      if (d) addLexicon(bundle, d);
      break;
    }
    case 'course': {
      const d = parse(Course);
      if (d) { bundle.courses.set(d.id, d); bundle.origins.set(`course:${d.id}`, origin); }
      break;
    }
    case 'lesson': {
      const d = parse(Lesson);
      if (d) bundle.lessons.set(d.id, d);
      break;
    }
    case 'audio': {
      const d = parse(AudioManifest);
      if (d) addAudio(bundle, d, origin);
      break;
    }
    case 'package': {
      const d = parse(ContentPackage);
      if (d) mergePackage(bundle, d);
      break;
    }
    default:
      issues.push({ file, message: `Bilinmeyen belge türü: ${String(kind)}` });
  }
  return issues;
}

function addLexicon(bundle: ContentBundle, lex: Lexicon) {
  let map = bundle.lexicons.get(lex.language);
  if (!map) { map = new Map(); bundle.lexicons.set(lex.language, map); }
  for (const e of lex.entries) map.set(e.id, { ...e, provenance: e.provenance ?? lex.provenance });
}

function addAudio(bundle: ContentBundle, m: AudioManifest, origin: string) {
  let map = bundle.audio.get(m.language);
  if (!map) { map = new Map(); bundle.audio.set(m.language, map); }
  for (const a of m.assets) {
    const key = audioKey(a.text);
    const existing = map.get(key);
    // Anadili kaydı her zaman yapay sesten önceliklidir
    if (existing && existing.origin === 'recorded' && a.origin === 'synthetic') continue;
    map.set(key, { ...a, language: m.language, origin_package: origin, provenance: m.provenance });
  }
}

export function mergePackage(bundle: ContentBundle, pkg: ContentPackage) {
  pkg.licenses.forEach((l) => bundle.licenses.set(l.id, l));
  pkg.languages.forEach((l) => { bundle.languages.set(l.code, l); bundle.origins.set(`language:${l.code}`, pkg.id); });
  pkg.lexicons.forEach((l) => addLexicon(bundle, l));
  pkg.courses.forEach((c) => { bundle.courses.set(c.id, c); bundle.origins.set(`course:${c.id}`, pkg.id); });
  pkg.lessons.forEach((l) => bundle.lessons.set(l.id, l));
  pkg.audio.forEach((m) => addAudio(bundle, m, pkg.id));
}

/** Demetin bir alt kümesini taşınabilir pakete dönüştürür (USB ile aktarım için). */
export function bundleToPackage(
  bundle: ContentBundle,
  opts: { id: string; version: string; title: Record<string, string>; courseIds: string[] },
): ContentPackage {
  const courses = opts.courseIds.map((id) => {
    const c = bundle.courses.get(id);
    if (!c) throw new Error(`Kurs bulunamadı: ${id}`);
    return c;
  });
  const langCodes = new Set(courses.flatMap((c) => [c.source, c.target, ...c.explanationLanguages]));
  const lessons = [...bundle.lessons.values()].filter((l) => opts.courseIds.includes(l.courseId));
  const lexicons: Lexicon[] = [];
  for (const code of langCodes) {
    const entries = bundle.lexicons.get(code);
    if (!entries || entries.size === 0) continue;
    const list = [...entries.values()];
    lexicons.push({ kind: 'lexicon', formatVersion: 1, language: code, provenance: list[0].provenance, entries: list });
  }
  // Bağımsız kopya: paketi düzenleyen kod çalışan içerik demetini değiştirmesin
  return structuredClone({
    kind: 'package', formatVersion: 1, id: opts.id, version: opts.version, title: opts.title,
    createdAt: new Date().toISOString(),
    licenses: [...bundle.licenses.values()],
    languages: [...langCodes].map((c) => bundle.languages.get(c)).filter((l): l is Language => !!l),
    lexicons, courses, lessons,
    audio: [...langCodes].flatMap((code) => {
      const items = [...(bundle.audio.get(code)?.values() ?? [])].filter((a) => a.origin_package === 'builtin');
      // Her kaynak (yapay ses, anadili kayıtları…) kendi atfı ve lisansıyla ayrı manifestte kalır
      const groups = new Map<typeof items[number]['provenance'], typeof items>();
      for (const a of items) {
        const g = groups.get(a.provenance);
        if (g) g.push(a); else groups.set(a.provenance, [a]);
      }
      return [...groups].map(([provenance, group]) => ({
        kind: 'audio' as const, formatVersion: 1 as const, language: code, provenance,
        assets: group.map(({ language: _l, origin_package: _o, provenance: _p, ...a }) => a),
      }));
    }),
  } satisfies ContentPackage);
}
