/**
 * Soranî (Arap harfli) → Latin harfli yazım.
 *
 * Kullanıcı kararı (2026-10-28): Soranî metinler Latin harfle öne, Arap harfli
 * yazım altta küçük gösterilir. Yazım düzeni: ڕ = ř, ڵ = ł, ح = ḧ, غ = ẍ, ع = ʿ,
 * ێ = ê, ۆ = o, ە = e, وو = û; و / ی bağlama göre w/u ve y/î.
 *
 * Arap harfli Soranî yazımı kısa "i" ünlüsünü (bizroke) yazmaz (کردن = kirdin).
 * Bu ünlü hece kurallarıyla tahmin edilir; sözlükteki elle yazılmış okunuşlar
 * (`setCkbLatinOverrides`) kuralların önüne geçer. Kurallar sözlük örneklerinin
 * ~%95'ini doğru verir; kalanlar bileşik ve alıntı kelimelerdir.
 */

const CONS: Record<string, string> = {
  'ب': 'b', 'پ': 'p', 'ت': 't', 'ج': 'c', 'چ': 'ç', 'ح': 'ḧ', 'خ': 'x', 'د': 'd', 'ر': 'r', 'ڕ': 'ř',
  'ز': 'z', 'ژ': 'j', 'س': 's', 'ش': 'ş', 'ع': 'ʿ', 'غ': 'ẍ', 'ف': 'f', 'ڤ': 'v', 'ق': 'q', 'ک': 'k',
  'گ': 'g', 'ل': 'l', 'ڵ': 'ł', 'م': 'm', 'ن': 'n', 'ه': 'h', 'ھ': 'h', 'ط': 't', 'ص': 's', 'ض': 'z',
  'ظ': 'z', 'ث': 's', 'ذ': 'z', 'ك': 'k', 'ء': "'", 'ئ': "'",
};
const VOWELS: Record<string, string> = { 'ا': 'a', 'ە': 'e', 'ێ': 'ê', 'ۆ': 'o', 'ة': 'e' };

const SONORITY: Record<string, number> = {
  b: 1, p: 1, t: 1, d: 1, k: 1, g: 1, q: 1, c: 1, 'ç': 1, "'": 1, 'ʿ': 1,
  f: 2, v: 2, s: 2, z: 2, 'ş': 2, j: 2, x: 2, 'ẍ': 2, h: 2, 'ḧ': 2,
  m: 3, n: 3, l: 4, 'ł': 4, r: 4, 'ř': 4, w: 5, y: 5,
};
const son = (c: string) => SONORITY[c] ?? 1;
// y ile başlayan ikili başlangıç (ژیان) i alır: jiyan, piyaw
const GLIDE_ONSET = new Set(['r', 'w']);

type Ph = { t: 'C' | 'V'; v: string };

function phonemes(word: string): Ph[] {
  const w = word.replace(/[‌ـ]/g, '').replace(/[ً-ْ]/g, '');
  const raw: Array<{ t: 'C' | 'V' | 'W' | 'Y'; v: string }> = [];
  let carrier = false;
  for (let i = 0; i < w.length; i++) {
    const ch = w[i];
    if (ch === 'و') {
      if (w[i + 1] === 'و') { raw.push({ t: 'V', v: 'û' }); i++; continue; }
      raw.push({ t: 'W', v: '' }); continue;
    }
    if (ch === 'ی' || ch === 'ي' || ch === 'ى') {
      // ئی + ünsüz: taşıyıcıdan sonraki ی ünlüdür (ئینتەرنێت = înternêt)
      const nx = w[i + 1];
      const vowelNext = nx !== undefined && (VOWELS[nx] !== undefined || nx === 'و' || nx === 'ی');
      if (w[i - 1] === 'ئ' && carrier && !vowelNext) { raw.push({ t: 'V', v: 'î' }); continue; }
      raw.push({ t: 'Y', v: '' }); continue;
    }
    // ئ: ünlüden önceki sessiz taşıyıcı (kelime başında ya da ünlüden sonra)
    carrier = false;
    if (ch === 'ئ' && (raw.length === 0 || raw[raw.length - 1].t === 'V')) { carrier = true; continue; }
    if (VOWELS[ch]) { raw.push({ t: 'V', v: VOWELS[ch] }); continue; }
    raw.push({ t: 'C', v: CONS[ch] ?? ch });
  }
  const out: Ph[] = [];
  raw.forEach((p, k) => {
    if (p.t === 'C' || p.t === 'V') { out.push({ t: p.t, v: p.v }); return; }
    const prevV = out.length > 0 && out[out.length - 1].t === 'V';
    const next = raw[k + 1];
    const glide = k === 0 || prevV || (next !== undefined && next.t === 'V');
    if (p.t === 'W') out.push(glide ? { t: 'C', v: 'w' } : { t: 'V', v: 'u' });
    else out.push(glide ? { t: 'C', v: 'y' } : { t: 'V', v: 'î' });
  });
  return out;
}

const okOnset = (r: string[]) =>
  r.length <= 1 || (r.length === 2 && ((GLIDE_ONSET.has(r[1]) && son(r[0]) < son(r[1])) || ((r[0] === 's' || r[0] === 'ş') && r[1] !== r[0])));

function okCoda(r: string[]) {
  if (r.length <= 1) return true;
  if (r.length > 2) return false;
  const [a, b] = r;
  if (son(b) > 2) return false; // -im, -in … : son ünsüz akıcıysa araya i girer
  if (a === 'n' && b === 't') return false; // -it
  return son(a) >= son(b) && a !== b;
}

function fixFinal(r: string[]): string[] {
  if (okCoda(r)) return r;
  return r.length > 1 ? [...fixFinal(r.slice(0, -1)), 'i', r[r.length - 1]] : r;
}
function fixInitial(r: string[]): string[] {
  if (okOnset(r)) return r;
  return r.length > 1 ? [r[0], 'i', ...fixMedial(r.slice(1))] : r;
}
function fixMedial(r: string[]): string[] {
  if (r.length <= 2) return r;
  if (okOnset(r.slice(1))) return r;
  return [r[0], ...fixInitial(r.slice(1))];
}

function bizroke(ph: Ph[]): string {
  const segs: Array<string[] | string> = [];
  let run: string[] = [];
  for (const p of ph) {
    if (p.t === 'C') run.push(p.v);
    else { segs.push(run); run = []; segs.push(p.v); }
  }
  segs.push(run);
  const out: string[] = [];
  segs.forEach((s, idx) => {
    if (typeof s === 'string') { out.push(s); return; }
    if (s.length === 0) return;
    const initial = idx === 0;
    const final = idx === segs.length - 1;
    if (initial && final) out.push(s[0], 'i', ...fixFinal(s.slice(1)));
    else if (initial) out.push(...fixInitial(s));
    else if (final) out.push(...fixFinal(s));
    else out.push(...fixMedial(s));
  });
  return out.join('');
}

/** Arap harfli kelime: yalnız harfler, harekeler ve ZWNJ (noktalama ve rakamlar ayrı ele alınır). */
const ARABIC_WORD = /[ؠ-ْٮ-ۓە-ۥۮ-ۯۺ-ۿ‌]+/g;
/** Soranî olmayan (Arapça/Farsça) kelime işaretleri: hareke, ZWNJ, yalnız Arapçada kullanılan harfler. */
const FOREIGN = /[ً-ْ‌ةىيكأإآؤثذضظطص]/;

let overrides = new Map<string, string>();

/** Sözlükteki elle yazılmış okunuşları kuralların önüne koyar (Arap harfli yazım → Latin). */
export function setCkbLatinOverrides(map: Map<string, string>) {
  overrides = map;
}

/** Eski yazım düzenini (ḷ, rr, ll) bugünkü düzene çevirir. */
export function normalizeCkbLatin(s: string) {
  return s.replace(/ḷ/g, 'ł').replace(/rr/g, 'ř').replace(/ll/g, 'ł');
}

export function ckbWordToLatin(word: string): string {
  const o = overrides.get(word);
  if (o) return o;
  if (FOREIGN.test(word)) return word;
  // Tek başına yazılmış harf (alfabe anlatımlarında): kelime gibi değil, harfin kendi değeriyle
  if (word === 'وو') return 'û';
  if (word.length === 1) return LETTER_NAMES[word] ?? VOWELS[word] ?? CONS[word] ?? word;
  return bizroke(phonemes(word));
}

const LETTER_NAMES: Record<string, string> = { 'و': 'w/u', 'ی': 'y/î', 'ئ': 'ʔ' };

/** Metindeki Arap harfi sayısı (çevrilmeyen yabancı kelimeleri anlamak için). */
export const arabicLetterCount = (text: string) => (text.match(/[ء-يٮ-ۓە-ۿ]/g) ?? []).length;

export function hasArabicScript(text: string) {
  return /[؀-ۿ]/.test(text);
}

/** Soranî metni Latin harfe çevirir; Arap harfi olmayan parçalar (Türkçe, İngilizce …) olduğu gibi kalır. */
export function ckbToLatin(text: string): string {
  const whole = overrides.get(text.trim());
  if (whole) return whole;
  return text
    .replace(ARABIC_WORD, (w) => ckbWordToLatin(w))
    // Noktalama yalnız Latin harfe çevrilmiş bir kelimeden sonra Latin olur (Arapça/Farsça parça yanında kalır)
    .replace(/([\p{Script=Latin}\d)\]»"'’]\s*)([،؟؛])/gu, (_, pre: string, p: string) => pre + ({ '،': ',', '؟': '?', '؛': ';' } as Record<string, string>)[p])
    .replace(/٪/g, '%')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06F0));
}

/** Tam cümleyse (sonu . ? ! ile biten) ilk harfi büyütür: Latin yazım kuralı. */
export function ckbSentenceCase(latin: string) {
  return isSentence(latin) ? upperFirst(latin) : latin;
}
export const isSentence = (s: string) => /[.?!…؟]["»)]?\s*$/.test(s);
export const upperFirst = (s: string) => s.replace(/^(\P{L}*)(\p{L})/u, (_, pre: string, ch: string) => pre + ch.toUpperCase());

/** Yazılan cevapları karşılaştırmak için gevşek biçim: ř→r, ł→l, ḧ→h, ẍ→x, ʿ ve ' atılır. */
export function looseCkbLatin(s: string) {
  return s.toLocaleLowerCase('tr')
    .replace(/rr/g, 'r').replace(/ll/g, 'l')
    .replace(/[řŕ]/g, 'r').replace(/[łḷ]/g, 'l').replace(/ḧ/g, 'h').replace(/ẍ/g, 'x')
    .replace(/[ʿ'’]/g, '')
    .replace(/\s+/g, ' ').trim();
}
