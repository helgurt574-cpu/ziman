/**
 * Otomatik pratik dersleri (Duolingo tarzı tekrar), kurs dersleri yüklenirken bellekte üretilir;
 * dosya olarak saklanmaz (15.000 dosya paket boyutunu ~140 MB artırıyor, testleri bellek sınırına
 * dayıyordu). Yeni içerik YAZILMAZ: alıştırmalar yalnız derslerde zaten bulunan, doğrulanmış kelime
 * çiftlerinden (eşleştirme, anlam soruları, sözlük) ve örnek cümlelerden kurulur; sesleri de hazırdır.
 * Aynı içerik → aynı çıktı (tohumlu karıştırma), bu yüzden ders kimlikleri ve ilerleme kalıcıdır.
 * Proje sahibinin isteği (2026-11-04): ünitelerdeki dersler iki katına çıksın, her ünite tekrar ve
 * her seviye sınavla bitsin.
 *   - her yazılmış dersin arkasına "<ders>.p" pratik dersi (~15 alıştırma; önceki derslerden karışık)
 *   - her ünitenin sonuna "<ünite>.rv" ünite tekrarı
 *   - her seviyenin sonuna "<kurs>.<seviye>.ck" ünitesinde seviye sınavı ("<…>.ck.l1")
 * Lisans: bir pratik dersi yalnız aynı lisanslı derslerin içeriğini karıştırır ve o lisansı taşır.
 * Üretilen metinler yalnız öğrencinin ana dilindedir ("x = y" karşılıkları başka dile kopyalanmaz).
 */
import { audioKey, type ContentBundle } from './bundle';
import type { Course, Exercise, Lesson, LText, Section } from './schema';

type Tr = Record<string, string>;
const T = {
  practice: { tr: 'Pratik', en: 'Practice', kmr: 'Pratîk', ckb: 'ڕاهێنان', ar: 'تدريب', fa: 'تمرین' },
  unitReview: { tr: 'Ünite tekrarı', en: 'Unit review', kmr: 'Dubarekirina yekîneyê', ckb: 'پێداچوونەوەی یەکە', ar: 'مراجعة الوحدة', fa: 'مرور واحد' },
  checkpoint: { tr: '{L} seviye sınavı', en: '{L} checkpoint', kmr: 'Ezmûna asta {L}', ckb: 'تاقیکردنەوەی ئاستی {L}', ar: 'اختبار المستوى {L}', fa: 'آزمون سطح {L}' },
  checkpointUnit: { tr: '{L} sonu', en: 'End of {L}', kmr: 'Dawiya {L}', ckb: 'کۆتایی {L}', ar: 'نهاية {L}', fa: 'پایان {L}' },
  checkpointUnitDesc: { tr: 'Bu seviyede öğrendiklerinin karışık sınavı.', en: 'A mixed test of what you learned at this level.', kmr: 'Ezmûneke tevlihev a tiştên ku te di vê astê de hîn bûn.', ckb: 'تاقیکردنەوەیەکی تێکەڵ لەوەی لەم ئاستەدا فێری بوویت.', ar: 'اختبار مختلط لما تعلّمته في هذا المستوى.', fa: 'آزمونی ترکیبی از آنچه در این سطح یاد گرفتی.' },
  listen: { tr: 'Dinle. Hangisini duydun?', en: 'Listen. Which one did you hear?', kmr: 'Guhdarî bike. Te kîjan bihîst?', ckb: 'گوێ بگرە. کامەت بیست؟', ar: 'استمع. أيّها سمعت؟', fa: 'گوش کن. کدام را شنیدی؟' },
  meaning: { tr: "'{x}' ne demek?", en: "What does '{x}' mean?", kmr: "'{x}' tê çi wateyê?", ckb: "'{x}' واتای چییە؟", ar: "ما معنى '{x}'؟", fa: "'{x}' یعنی چه؟" },
  which: { tr: "Hangisi '{y}' demek?", en: "Which one means '{y}'?", kmr: "Kîjan tê wateya '{y}'?", ckb: "کامەیان واتای '{y}' دەدات؟", ar: "أيّها يعني '{y}'؟", fa: "کدام یعنی '{y}'؟" },
  match: { tr: 'Eşleştir.', en: 'Match the pairs.', kmr: 'Li hev bîne.', ckb: 'جووتەکان بەیەکەوە ببەستە.', ar: 'طابِق الأزواج.', fa: 'جفت‌ها را به هم وصل کن.' },
  build: { tr: "Cümleyi kur: '{s}'", en: "Build the sentence: '{s}'", kmr: "Hevokê ava bike: '{s}'", ckb: "ڕستەکە دروست بکە: '{s}'", ar: "كوِّن الجملة: '{s}'", fa: "جمله را بساز: '{s}'" },
  sentenceMeaning: { tr: 'Bu cümle ne demek?', en: 'What does this sentence mean?', kmr: 'Ev hevok tê çi wateyê?', ckb: 'ئەم ڕستەیە واتای چییە؟', ar: 'ما معنى هذه الجملة؟', fa: 'این جمله یعنی چه؟' },
  secPractice: { tr: 'Alıştırmalar', en: 'Exercises', kmr: 'Rahênan', ckb: 'ڕاهێنانەکان', ar: 'التمارين', fa: 'تمرین‌ها' },
  secAssess: { tr: 'Kendini dene', en: 'Check yourself', kmr: 'Xwe biceribîne', ckb: 'خۆت تاقی بکەرەوە', ar: 'اختبر نفسك', fa: 'خودت را بسنج' },
  secReview: { tr: 'Tekrar edeceklerin', en: 'What you will practise', kmr: 'Tiştên ku tu dê dubare bikî', ckb: 'ئەوەی ڕاهێنانی لەسەر دەکەیت', ar: 'ما ستتدرّب عليه', fa: 'آنچه تمرین می‌کنی' },
  secSummary: { tr: 'Özet', en: 'Summary', kmr: 'Kurte', ckb: 'پوختە', ar: 'الخلاصة', fa: 'خلاصه' },
  objPractice: { tr: 'Önceki derste öğrendiklerini, eski kelimelerle karışık olarak pekiştir.', en: 'Reinforce what you learned in the previous lesson, mixed with earlier words.', kmr: 'Tiştên ku te di dersa berê de hîn bûn, bi peyvên kevn re tevlihev xurt bike.', ckb: 'ئەوەی لە وانەی پێشوودا فێری بوویت، تێکەڵ لەگەڵ وشە کۆنەکان، بەهێز بکە.', ar: 'رسِّخ ما تعلّمته في الدرس السابق ممزوجًا بكلمات سابقة.', fa: 'آنچه را در درس قبل یاد گرفتی، همراه با واژه‌های قبلی، تقویت کن.' },
  objReview: { tr: 'Ünitenin bütün kelime ve cümlelerini karışık tekrar et.', en: 'Review all the words and sentences of the unit, mixed together.', kmr: 'Hemû peyv û hevokên yekîneyê tevlihev dubare bike.', ckb: 'هەموو وشە و ڕستەکانی یەکەکە بە تێکەڵی دووبارە بکەرەوە.', ar: 'راجِع كل كلمات الوحدة وجملها مختلطة.', fa: 'همهٔ واژه‌ها و جمله‌های واحد را به‌صورت ترکیبی مرور کن.' },
  objCheckpoint: { tr: 'Bu seviyede öğrendiklerini sına.', en: 'Test what you learned at this level.', kmr: 'Tiştên ku te di vê astê de hîn bûn biceribîne.', ckb: 'ئەوەی لەم ئاستەدا فێری بوویت تاقی بکەرەوە.', ar: 'اختبر ما تعلّمته في هذا المستوى.', fa: 'آنچه را در این سطح یاد گرفتی بسنج.' },
  outcome: { tr: 'Kelimeleri duyunca ve görünce tanırım.', en: 'I recognise the words when I hear and see them.', kmr: 'Dema ez peyvan dibihîzim û dibînim, wan nas dikim.', ckb: 'کاتێک وشەکان دەبیستم و دەبینم دەیانناسمەوە.', ar: 'أتعرّف على الكلمات عندما أسمعها وأراها.', fa: 'واژه‌ها را وقتی می‌شنوم و می‌بینم می‌شناسم.' },
} satisfies Record<string, Tr>;

/** Otomatik üretilmiş ders mi? (pratik, ünite tekrarı, seviye sınavı) */
export const isGeneratedLesson = (id: string) => /\.(p|rv)$/.test(id) || /\.ck\.l1$/.test(id);

/** Kurs açıklama dillerinde LText; şablon dilde yoksa birincil dile düşer. */
function lt(langs: string[], t: Tr, vars: Record<string, string> = {}): LText {
  const out: LText = {};
  for (const l of langs) {
    const s = t[l] ?? t[langs[0]] ?? t.en;
    out[l] = Object.entries(vars).reduce((acc, [k, v]) => acc.replaceAll(`{${k}}`, v), s).normalize('NFC');
  }
  return out;
}
/** Dil bağımsız metin (ör. "x = y") bütün açıklama dillerinde aynı. */
const same = (langs: string[], s: string): LText => Object.fromEntries(langs.map((l) => [l, s.normalize('NFC')]));

/** Tohumlu rastgele sayı (aynı ders → aynı sıra). */
function rng(seed: string) {
  let h = [...seed].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) || 1;
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1_000_000) / 1_000_000; };
}
function shuffle<X>(a: X[], r: () => number): X[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

interface Fact { t: string; s: string; kind: 'word' | 'sentence' }


/** Bir dersten (hedef, kaynak) çiftleri: eşleştirmeler, anlam soruları, sözlük kelimeleri, örnek cümleler. */
function factsOf(bundle: ContentBundle, lesson: Lesson, src: string, tgt: string): Fact[] {
  const out: Fact[] = [];
  const add = (t: string | undefined, s: string | undefined, kind: Fact['kind']) => {
    if (!t || !s) return;
    t = t.trim(); s = s.trim();
    if (!t || !s || t === s || t.length > 140 || s.length > 160) return;
    out.push({ t, s, kind });
  };
  for (const sec of lesson.sections) {
    if (sec.type === 'vocabulary') {
      for (const w of sec.words) {
        const e = bundle.lexicons.get(tgt)?.get(w.entryId);
        const g = e?.senses[0]?.glosses[src]?.[0];
        if (e && g) add(e.lemma, g, 'word');
      }
    }
    if (sec.type === 'sentences') {
      for (const x of sec.sentences) {
        if (x.lang !== tgt) continue;
        add(x.segments.map((g) => g.text).join(''), x.translations[src], 'sentence');
      }
    }
    if (sec.type !== 'exercises') continue;
    for (const ex of sec.exercises) {
      if (ex.type === 'match_pairs') {
        for (const p of ex.pairs) {
          if (p.left.lang === tgt && p.right.lang === src) add(p.left.text, p.right.text, 'word');
          else if (p.right.lang === tgt && p.left.lang === src) add(p.right.text, p.left.text, 'word');
        }
      } else if (ex.type === 'multiple_choice' && ex.stimulus?.lang === tgt) {
        const c = ex.options.find((o) => o.id === ex.correct);
        if (c?.lang === src) add(ex.stimulus.text, c.text, 'word');
      }
    }
  }
  // Aynı hedef metin bir kez
  const seen = new Set<string>();
  return out.filter((f) => (seen.has(f.t) ? false : (seen.add(f.t), true)));
}

/** Bir dizi olgudan alıştırmalar. `pool`: çeldirici havuzu (aynı lisans). */
function exercisesFor(bundle: ContentBundle, id: string, facts: Fact[], pool: Fact[], langs: string[], src: string, tgt: string, n: { listen: number; meaning: number; which: number; match: boolean; build: number; sentence: number }) {
  const r = rng(id);
  const words = shuffle(facts.filter((f) => f.kind === 'word'), r);
  const sents = shuffle(facts.filter((f) => f.kind === 'sentence'), r);
  const wordPool = pool.filter((f) => f.kind === 'word');
  const sentPool = pool.filter((f) => f.kind === 'sentence');
  const exs: Exercise[] = [];
  let k = 0;
  const why = (f: Fact) => same(langs, `'${f.t}' = ${f.s}`);
  /** Doğru cevaptan ve birbirinden farklı iki çeldirici (anlamları da farklı). */
  const distract = (f: Fact, from: Fact[], key: 't' | 's') => {
    const picked: Fact[] = [];
    for (const d of shuffle(from, r)) {
      if (d.t === f.t || d.s === f.s || picked.some((p) => p[key] === d[key] || p.s === d.s || p.t === d.t)) continue;
      picked.push(d);
      if (picked.length === 2) break;
    }
    return picked.length === 2 ? picked : undefined;
  };
  const mc = (f: Fact, d: Fact[], optKey: 't' | 's') => {
    const opts = shuffle([f, ...d], r).map((x, i) => ({ id: 'abc'[i], text: x[optKey], lang: optKey === 't' ? tgt : src, ...(x === f ? {} : { why: why(x) }) }));
    return { options: opts, correct: opts.find((o) => o.text === f[optKey])!.id };
  };
  const used = new Set<string>();
  const take = (list: Fact[], count: number, need?: (f: Fact) => boolean) => {
    const out: Fact[] = [];
    for (const f of list) { if (out.length >= count) break; if (used.has(f.t) || (need && !need(f))) continue; out.push(f); used.add(f.t); }
    return out;
  };
  for (const f of take(words, n.listen, (x) => audioOk(bundle, tgt, x.t))) {
    const d = distract(f, wordPool, 't'); if (!d) continue;
    const { options, correct } = mc(f, d, 't');
    exs.push({ id: `${id}.e${k++}`, type: 'listen_choose', skill: 'listening', prompt: lt(langs, T.listen), audio: { text: f.t, lang: tgt }, options, correct, explanation: why(f) } as Exercise);
  }
  used.clear();
  for (const f of take(words, n.meaning)) {
    const d = distract(f, wordPool, 's'); if (!d) continue;
    const { options, correct } = mc(f, d, 's');
    exs.push({ id: `${id}.e${k++}`, type: 'multiple_choice', skill: 'vocabulary', stimulus: { text: f.t, lang: tgt }, prompt: lt(langs, T.meaning, { x: f.t }), options, correct, explanation: why(f) } as Exercise);
  }
  for (const f of take(shuffle(words, r), n.which)) {
    const d = distract(f, wordPool, 't'); if (!d) continue;
    const { options, correct } = mc(f, d, 't');
    exs.push({ id: `${id}.e${k++}`, type: 'multiple_choice', skill: 'translation', prompt: lt(langs, T.which, { y: f.s }), options, correct, explanation: why(f) } as Exercise);
  }
  if (n.match) {
    const pairs: Fact[] = [];
    for (const f of shuffle(words.length >= 4 ? words : [...words, ...wordPool], r)) {
      if (pairs.some((p) => p.t === f.t || p.s === f.s)) continue;
      pairs.push(f); if (pairs.length === 4) break;
    }
    if (pairs.length >= 3) {
      exs.push({ id: `${id}.e${k++}`, type: 'match_pairs', skill: 'vocabulary', prompt: lt(langs, T.match), pairs: pairs.map((p) => ({ left: { text: p.t, lang: tgt }, right: { text: p.s, lang: src } })), explanation: same(langs, pairs.map((p) => `${p.t} = ${p.s}`).join('; ')) } as Exercise);
    }
  }
  for (const f of take(sents, n.build, (x) => { const w = x.t.split(/\s+/); return w.length >= 3 && w.length <= 9; })) {
    const tiles = f.t.split(/\s+/);
    exs.push({ id: `${id}.e${k++}`, type: 'build', skill: 'writing', unit: 'words', lang: tgt, prompt: lt(langs, T.build, { s: f.s }), tiles, answers: [tiles], explanation: same(langs, `${f.t} = ${f.s}`) } as Exercise);
  }
  for (const f of take(sents, n.sentence)) {
    const d = distract(f, sentPool, 's'); if (!d) continue;
    const { options, correct } = mc(f, d, 's');
    exs.push({ id: `${id}.e${k++}`, type: 'multiple_choice', skill: 'reading', stimulus: { text: f.t, lang: tgt }, prompt: lt(langs, T.sentenceMeaning), options, correct, explanation: same(langs, `${f.t} = ${f.s}`) } as Exercise);
  }
  return exs;
}

/** Alıştırmaları bölümlere ayırıp ders nesnesi kurar (son üçte biri değerlendirme). */
function makeLesson(o: { id: string; courseId: string; level: Lesson['level']; title: LText; objective: LText; langs: string[]; exs: Exercise[]; facts: Fact[]; prereq: string[]; provenance: Lesson['provenance']; difficulty: number; pass?: number }): Lesson {
  const cut = Math.max(1, Math.ceil(o.exs.length * 2 / 3));
  const shown = o.facts.filter((f) => f.kind === 'word').slice(0, 6).map((f) => same(o.langs, `${f.t} = ${f.s}`));
  const sections: Section[] = [
    { id: 'review', type: 'review', slot: 'review', title: lt(o.langs, T.secReview), points: shown.length ? shown : [same(o.langs, `${o.facts[0].t} = ${o.facts[0].s}`)] },
    { id: 'practice', type: 'exercises', slot: 'interactive', title: lt(o.langs, T.secPractice), assessment: false, exercises: o.exs.slice(0, cut) },
  ] as Section[];
  if (o.exs.length > cut) sections.push({ id: 'assessment', type: 'exercises', slot: 'assessment', title: lt(o.langs, T.secAssess), assessment: true, exercises: o.exs.slice(cut) } as Section);
  sections.push({ id: 'summary', type: 'summary', slot: 'summary', title: lt(o.langs, T.secSummary), points: shown.length ? shown : [same(o.langs, `${o.facts[0].t} = ${o.facts[0].s}`)] } as Section);
  return {
    kind: 'lesson', formatVersion: 1, id: o.id, courseId: o.courseId, version: 1, level: o.level,
    title: o.title, objective: o.objective, outcomes: [lt(o.langs, T.outcome)],
    estimatedMinutes: Math.max(4, Math.round(o.exs.length * 0.6)), difficulty: o.difficulty,
    prerequisites: o.prereq, targetLetters: [], targetWords: [], grammarTopics: [],
    passThreshold: o.pass ?? 0.7, sections, provenance: o.provenance,
  } as Lesson;
}

const genProvenance = (base: Lesson['provenance']): Lesson['provenance'] => ({
  authors: ['Ziman (otomatik pratik)', ...base.authors.filter((a) => !a.startsWith('Ziman (otomatik pratik)'))],
  ...(base.source ? { source: base.source } : {}),
  license: base.license,
  reviewStatus: base.reviewStatus === 'expert_verified' ? 'needs_native_review' : base.reviewStatus,
  reviewers: [],
  reviewNotes: 'Derslerdeki mevcut kelime ve cümlelerden otomatik üretilmiş pratik (scripts/generate-practice-lessons.ts).',
});


const audioOk = (bundle: ContentBundle, lang: string, text: string) => bundle.audio.get(lang)?.has(audioKey(text)) ?? false;
const expanded = new WeakSet<Course>();

/**
 * Kursun yüklenmiş derslerinden pratik, ünite tekrarı ve seviye sınavı derslerini üretip demete ekler;
 * kurs haritasına (levels → units → lessons) da yerleştirir. Aynı kurs için ikinci çağrı bir şey yapmaz.
 */
export function expandPracticeLessons(bundle: ContentBundle, courseId: string): number {
  const orig = bundle.courses.get(courseId);
  if (!orig || expanded.has(orig)) return 0;
  // Kurs nesnesi demetler arasında paylaşılabilir (cloneBundle): yerinde değiştirmek yerine kopya kurulur
  const course: Course = { ...orig, levels: orig.levels.map((lv) => ({ ...lv, units: lv.units.map((u) => ({ ...u, lessons: [...u.lessons] })) })) };
  expanded.add(course);
  bundle.courses.set(courseId, course);
  const src = course.source;
  const tgt = course.target;
  const langs = [course.explanationLanguages[0]];
  let added = 0;
  const put = (l: Lesson) => { bundle.lessons.set(l.id, l); added++; };
  const recent: { facts: Fact[]; license: string }[] = [];
  for (const lv of course.levels) {
    const levelFacts = new Map<string, Fact[]>();
    let lastId: string | undefined;
    let levelBase: Lesson | undefined;
    for (const u of lv.units) {
      const unitFacts = new Map<string, { facts: Fact[]; base: Lesson }>();
      const refs: typeof u.lessons = [];
      for (const ref of u.lessons) {
        refs.push(ref);
        const lesson = ref.status === 'available' ? bundle.lessons.get(ref.id) : undefined;
        if (!lesson || isGeneratedLesson(ref.id)) continue;
        lastId = ref.id;
        const facts = factsOf(bundle, lesson, src, tgt);
        const lic = lesson.provenance.license;
        if (!unitFacts.has(lic)) unitFacts.set(lic, { facts: [], base: lesson });
        unitFacts.get(lic)!.facts.push(...facts);
        if (!levelFacts.has(lic)) levelFacts.set(lic, []);
        levelFacts.get(lic)!.push(...facts);
        levelBase ??= lesson;
        // Önceki 3 dersten aynı lisanslı olgular (aralıklı tekrar)
        const old = recent.slice(-3).filter((x) => x.license === lic).flatMap((x) => x.facts);
        recent.push({ facts, license: lic });
        if (facts.filter((f) => f.kind === 'word').length < 3) continue;
        const pool = [...facts, ...old, ...(levelFacts.get(lic) ?? [])];
        const mix = [...facts, ...shuffle(old, rng(ref.id + 'old')).slice(0, 4)];
        const id = `${ref.id}.p`;
        const exs = exercisesFor(bundle, id, mix, pool, langs, src, tgt, { listen: 3, meaning: 4, which: 3, match: true, build: 2, sentence: 2 });
        if (exs.length < 6) continue;
        put(makeLesson({
          id, courseId, level: lv.code, langs, exs, facts: mix, prereq: [ref.id], provenance: genProvenance(lesson.provenance),
          title: { [src]: `${lesson.title[src] ?? Object.values(lesson.title)[0]} · ${(T.practice as Tr)[src] ?? T.practice.en}` },
          objective: lt(langs, T.objPractice), difficulty: lesson.difficulty,
        }));
        refs.push({ id, status: 'available' });
        lastId = id;
      }
      // Ünite tekrarı: en çok olgusu olan lisans grubundan
      const best = [...unitFacts.values()].sort((a, b) => b.facts.length - a.facts.length)[0];
      if (best && best.facts.filter((f) => f.kind === 'word').length >= 4 && lastId) {
        const id = `${u.id}.rv`;
        const lic = best.base.provenance.license;
        const exs = exercisesFor(bundle, id, best.facts, [...best.facts, ...(levelFacts.get(lic) ?? [])], langs, src, tgt, { listen: 4, meaning: 5, which: 4, match: true, build: 3, sentence: 3 });
        if (exs.length >= 8) {
          put(makeLesson({
            id, courseId, level: lv.code, langs, exs, facts: best.facts, prereq: [lastId], provenance: genProvenance(best.base.provenance),
            title: lt(langs, T.unitReview), objective: lt(langs, T.objReview), difficulty: best.base.difficulty,
          }));
          refs.push({ id, status: 'available' });
          lastId = id;
        }
      }
      u.lessons = refs;
    }
    // Seviye sınavı: seviyenin en büyük lisans grubundan 80 olgu
    const bestLic = [...levelFacts.entries()].sort((a, b) => b[1].length - a[1].length)[0];
    if (bestLic && bestLic[1].filter((f) => f.kind === 'word').length >= 8 && lastId && levelBase) {
      const unitId = `${courseId}.${lv.code.toLowerCase()}.ck`;
      const id = `${unitId}.l1`;
      const base = [...bundle.lessons.values()].find((l) => l.courseId === courseId && l.level === lv.code && l.provenance.license === bestLic[0] && !isGeneratedLesson(l.id)) ?? levelBase;
      const facts = shuffle(bestLic[1], rng(id)).slice(0, 80);
      const exs = exercisesFor(bundle, id, facts, bestLic[1], langs, src, tgt, { listen: 5, meaning: 6, which: 5, match: true, build: 2, sentence: 3 });
      if (exs.length >= 10) {
        put(makeLesson({
          id, courseId, level: lv.code, langs, exs, facts, prereq: [lastId], provenance: genProvenance(base.provenance),
          title: lt(langs, T.checkpoint, { L: lv.code }), objective: lt(langs, T.objCheckpoint), difficulty: Math.min(5, base.difficulty + 1), pass: 0.8,
        }));
        lv.units.push({ id: unitId, title: lt(langs, T.checkpointUnit, { L: lv.code }), description: lt(langs, T.checkpointUnitDesc), icon: '🏆', lessons: [{ id, status: 'available' }] });
      }
    }
  }
  return added;
}
