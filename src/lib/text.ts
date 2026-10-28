import { ckbToLatin, hasArabicScript, looseCkbLatin } from './ckbLatin';
/**
 * Çok dilli metin işlemleri: cevap karşılaştırma, harekeler, yazı yönü,
 * Arap yazısında harf biçimleri. Kurmancî ê/î/û gibi işaretler anlam
 * taşıdığından asla sessizce silinmez; yalnızca "yakın hata" tespiti için
 * katlanır ve öğrenciye gerekçesiyle gösterilir.
 */

const HARAKAT = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g; // tenvin, hareke, şedde, sükun, üstün elif, Kuran işaretleri
const TATWEEL = /\u0640/g;
const INVISIBLE = /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g; // sıfır genişlikli ve yön işaretleri
const EDGE_PUNCT = /^[\s.,!?;:"'«»“”‘’()\-–—،؛؟。]+|[\s.,!?;:"'«»“”‘’()\-–—،؛؟。]+$/gu;

export interface NormalizeOptions {
  caseLocale?: string;
  ignoreHarakat?: boolean;
}

export function normalizeAnswer(input: string, opts: NormalizeOptions = {}): string {
  let s = input.normalize('NFC').replace(INVISIBLE, '').replace(TATWEEL, '');
  if (opts.ignoreHarakat !== false) s = s.replace(HARAKAT, '');
  s = s.replace(EDGE_PUNCT, '').replace(/\s+/g, ' ').trim();
  s = s.toLocaleLowerCase(opts.caseLocale || undefined);
  // İç noktalama (virgül vb.) etrafındaki boşlukları sadeleştir
  return s.replace(/\s*([,،])\s*/g, '$1 ');
}

/** Klavye kaynaklı Arap yazısı varyantları (Arapça klavyeyle Soranî/Farsça yazmak). */
const ARABIC_KEYBOARD_VARIANTS: Record<string, string> = { 'ك': 'ک', 'ي': 'ی', 'ى': 'ی' };

export function unifyArabicKeyboard(s: string): string {
  return s.replace(/[كيى]/g, (c) => ARABIC_KEYBOARD_VARIANTS[c] ?? c);
}

/** İşaretleri katlar: ê→e, ü→u, ı→i, ڕ→ر ... Yalnızca "yakın hata" tespiti için. */
const FOLD_EXTRA: Record<string, string> = {
  'ı': 'i', 'ł': 'l', 'ڕ': 'ر', 'ڵ': 'ل', 'ۆ': 'و', 'ێ': 'ی', 'ە': 'ه', 'ڤ': 'ف',
};
export function foldMarks(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[ıłڕڵۆێەڤ]/g, (c) => FOLD_EXTRA[c] ?? c)
    .normalize('NFC');
}

export type TypedVerdict =
  | { status: 'correct'; matched: string; canonical: string; alternative: boolean; note?: 'keyboard_variant' }
  | { status: 'near_miss'; canonical: string; why?: Record<string, string>; reason: 'known' | 'marks' }
  | { status: 'wrong'; canonical: string };

export interface TypedAnswerSpec {
  answers: string[];
  nearMisses?: { answer: string; why: Record<string, string> }[];
  ignoreHarakat?: boolean;
  lang: string;
}

export function checkTypedAnswer(input: string, spec: TypedAnswerSpec, caseLocale?: string): TypedVerdict {
  const canonical = spec.answers[0];
  const isArabScript = /^(ckb|fa)(-|$)/.test(spec.lang);
  const norm = (s: string) => {
    const n = normalizeAnswer(s, { caseLocale, ignoreHarakat: spec.ignoreHarakat });
    return isArabScript ? unifyArabicKeyboard(n) : n;
  };
  const given = norm(input);
  if (!given) return { status: 'wrong', canonical };

  // Soranî: Latin harfle yazılan cevap da kabul edilir (ř/rr, ł/ll, ḧ/h … gevşek karşılaştırma)
  if (/^ckb(-|$)/.test(spec.lang) && !hasArabicScript(input)) {
    const latinGiven = looseCkbLatin(input);
    const asLatin = (a: string) => looseCkbLatin(ckbToLatin(a));
    for (const a of spec.answers) {
      if (asLatin(a) === latinGiven) return { status: 'correct', matched: a, canonical, alternative: a !== canonical };
    }
    for (const nm of spec.nearMisses ?? []) {
      if (asLatin(nm.answer) === latinGiven) return { status: 'near_miss', canonical, why: nm.why, reason: 'known' };
    }
    const fold = (x: string) => x.normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
    if (spec.answers.some((a) => fold(asLatin(a)) === fold(latinGiven))) return { status: 'near_miss', canonical, reason: 'marks' };
    return { status: 'wrong', canonical };
  }

  for (const a of spec.answers) {
    if (norm(a) === given) {
      const usedVariant = isArabScript && normalizeAnswer(input, { caseLocale }) !== unifyArabicKeyboard(normalizeAnswer(input, { caseLocale }));
      return { status: 'correct', matched: a, canonical, alternative: a !== canonical, note: usedVariant ? 'keyboard_variant' : undefined };
    }
  }
  for (const nm of spec.nearMisses ?? []) {
    if (norm(nm.answer) === given) return { status: 'near_miss', canonical, why: nm.why, reason: 'known' };
  }
  const folded = foldMarks(given);
  if (spec.answers.some((a) => foldMarks(norm(a)) === folded)) {
    return { status: 'near_miss', canonical, reason: 'marks' };
  }
  return { status: 'wrong', canonical };
}

export function sequenceEquals(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((x, i) => x === b[i]);
}

// --- Arap yazısı harf biçimleri -------------------------------------------

export const TATWEEL_CHAR = '\u0640';

export interface PositionalForms { isolated: string; initial: string; medial: string; final: string }

/**
 * Bir harfin dört konum biçimini, yazı tipinin kendi şekillendirmesine
 * bırakarak (tatwil ile) üretir. Sola bağlanmayan harflerde baş biçim tek
 * biçimle, orta biçim son biçimle aynıdır.
 */
export function positionalForms(glyph: string, joinsNext: boolean): PositionalForms {
  const t = TATWEEL_CHAR;
  return joinsNext
    ? { isolated: glyph, initial: glyph + t, medial: t + glyph + t, final: t + glyph }
    : { isolated: glyph, initial: glyph, medial: t + glyph, final: t + glyph };
}

// --- Yön ------------------------------------------------------------------

const RTL_CODES = new Set(['ar', 'ckb', 'fa', 'ckb-Arab', 'he', 'ur', 'ps']);

/** Dil koduna göre yazı yönü; 'ckb-Latn' gibi Latin alt etiketleri LTR'dir. */
export function directionOf(lang: string | undefined): 'ltr' | 'rtl' | 'auto' {
  if (!lang || lang === 'und') return 'auto';
  if (/-Latn$/i.test(lang)) return 'ltr';
  if (/-Arab$/i.test(lang)) return 'rtl';
  return RTL_CODES.has(lang.split('-')[0]) ? 'rtl' : 'ltr';
}

/** Metnin ilk güçlü yön karakterine göre yön tahmini (kullanıcı girdisi için). */
export function detectDirection(text: string): 'ltr' | 'rtl' | 'auto' {
  for (const ch of text) {
    if (/[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(ch)) return 'rtl';
    if (/\p{L}/u.test(ch)) return 'ltr';
  }
  return 'auto';
}

/** Kelimeleri dil duyarlı biçimde böler (Intl.Segmenter varsa onu kullanır). */
export function splitWords(text: string, lang: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (Seg) {
    return [...new Seg(lang, { granularity: 'word' }).segment(text)]
      .filter((s) => s.isWordLike)
      .map((s) => s.segment);
  }
  return text.split(/[\s\p{P}]+/u).filter(Boolean);
}

export function shuffle<T>(items: readonly T[], seed = Math.random()): T[] {
  // Basit deterministik karıştırma (testlerde seed verilebilir)
  const arr = [...items];
  let s = Math.floor(seed * 2 ** 31) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 48271) % 2147483647;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
