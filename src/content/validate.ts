/**
 * Şema doğrulamasının ötesindeki pedagojik ve çapraz başvuru kontrolleri.
 * `npm run validate:content`, testler ve paket içe aktarma aynı kuralları kullanır.
 */
import type { ContentBundle } from './bundle';
import type { Exercise, Lesson, LText } from './schema';

export interface ValidationIssue {
  severity: 'error' | 'warning';
  where: string;
  message: string;
}

/** Soranî ve Farsça metinlerde Arapça kef/ye yerine Farsça kef/ye kullanılmalı. */
const ARABIC_ONLY_IN_KURDISH_PERSIAN = /[كي]/; // ك ي

export function validateBundle(b: ContentBundle): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (where: string, message: string) => issues.push({ severity: 'error', where, message });
  const warn = (where: string, message: string) => issues.push({ severity: 'warning', where, message });

  const checkLicense = (where: string, id: string) => {
    if (!b.licenses.has(id)) err(where, `Tanımsız lisans: ${id}`);
  };

  // Diller
  for (const lang of b.languages.values()) {
    const where = `language:${lang.code}`;
    checkLicense(where, lang.provenance.license);
    const ids = new Set<string>();
    for (const ch of lang.alphabet) {
      if (ids.has(ch.id)) err(where, `Yinelenen harf kimliği: ${ch.id}`);
      ids.add(ch.id);
      if (lang.script === 'Arab' && ch.joinsNext === undefined) err(where, `${ch.id}: Arap yazılı dillerde joinsNext zorunlu`);
      if (lang.hasCase && !ch.upper) warn(where, `${ch.id}: büyük harf biçimi eksik`);
      for (const p of ch.phonemes) if (!lang.phonemes.some((ph) => ph.id === p)) err(where, `${ch.id}: tanımsız ses birimi ${p}`);
    }
    if (lang.code === 'ckb' || lang.code === 'fa') {
      for (const ch of lang.alphabet) {
        if (ARABIC_ONLY_IN_KURDISH_PERSIAN.test(ch.glyph)) err(where, `${ch.id}: Arapça ك/ي yerine ک/ی kullanılmalı`);
      }
    }
  }

  // Sözlükler
  for (const [code, entries] of b.lexicons) {
    if (!b.languages.has(code)) err(`lexicon:${code}`, `Sözlük dili tanımsız: ${code}`);
    for (const e of entries.values()) {
      const where = `lexicon:${code}/${e.id}`;
      checkLicense(where, e.provenance.license);
      checkNfc(where, e.lemma, err);
      if ((code === 'ckb' || code === 'fa') && ARABIC_ONLY_IN_KURDISH_PERSIAN.test(e.lemma)) err(where, 'Arapça ك/ي kullanılmış');
      for (const r of e.related) {
        if (r.entryId && !entries.has(r.entryId)) err(where, `İlişkili kelime bulunamadı: ${r.entryId}`);
      }
    }
  }

  // Kurslar
  for (const course of b.courses.values()) {
    const where = `course:${course.id}`;
    checkLicense(where, course.provenance.license);
    if (course.source === course.target) err(where, 'Kaynak ve hedef dil aynı olamaz');
    if (!b.languages.has(course.source)) err(where, `Kaynak dil tanımsız: ${course.source}`);
    if (!b.languages.has(course.target)) err(where, `Hedef dil tanımsız: ${course.target}`);
    if (course.explanationLanguages[0] !== course.source) {
      err(where, 'İlk açıklama dili öğrencinin ana dili (source) olmalı');
    }
    for (const t of course.grammarTopics) {
      requireLang(`${where}/grammar:${t.id}`, { title: t.title, explanation: t.explanation, rule: t.rule }, course.source, err);
      for (const s of t.examples) if (s.lang !== course.target) warn(`${where}/grammar:${t.id}`, `Örnek cümle hedef dilde değil: ${s.id}`);
    }
    const seen = new Set<string>();
    for (const level of course.levels) {
      for (const unit of level.units) {
        for (const ref of unit.lessons) {
          if (seen.has(ref.id)) err(where, `Ders iki kez listelenmiş: ${ref.id}`);
          seen.add(ref.id);
          if (ref.status === 'available' && !b.lessons.has(ref.id)) err(where, `Ders dosyası yok: ${ref.id}`);
          if (ref.status === 'planned' && !ref.title) err(where, `Planlanan ders başlıksız: ${ref.id}`);
          if (ref.status === 'planned' && b.lessons.has(ref.id)) warn(where, `${ref.id} dosyası var ama 'planned' işaretli`);
        }
      }
      if (level.status !== 'planned' && level.units.every((u) => u.lessons.every((l) => l.status === 'planned'))) {
        err(where, `${level.code} 'available/partial' işaretli ama hazır dersi yok`);
      }
      if (level.status === 'available' && level.units.some((u) => u.lessons.some((l) => l.status === 'planned'))) {
        err(where, `${level.code} 'available' işaretli ama planlanan dersler içeriyor; 'partial' kullanın`);
      }
    }
  }

  // Dersler
  for (const lesson of b.lessons.values()) validateLesson(b, lesson, err, warn);

  return issues;
}

function validateLesson(
  b: ContentBundle,
  lesson: Lesson,
  err: (w: string, m: string) => void,
  warn: (w: string, m: string) => void,
) {
  const where = `lesson:${lesson.id}`;
  const course = b.courses.get(lesson.courseId);
  if (!course) { err(where, `Kurs bulunamadı: ${lesson.courseId}`); return; }
  const listed = course.levels.some((lv) => lv.units.some((u) => u.lessons.some((r) => r.id === lesson.id && r.status === 'available')));
  if (!listed) err(where, 'Ders kursun müfredatında "available" olarak listelenmemiş');
  if (!b.licenses.has(lesson.provenance.license)) err(where, `Tanımsız lisans: ${lesson.provenance.license}`);

  const src = course.source;
  const target = b.languages.get(course.target);
  const letters = new Set(target?.alphabet.map((c) => c.id) ?? []);
  const words = b.lexicons.get(course.target) ?? new Map();
  const sourceWords = b.lexicons.get(course.source) ?? new Map();

  requireLang(where, { title: lesson.title, objective: lesson.objective }, src, err);
  lesson.outcomes.forEach((o, i) => requireLang(`${where}/outcomes[${i}]`, { outcome: o }, src, err));
  for (const p of lesson.prerequisites) if (!b.lessons.has(p) && !isPlanned(b, p)) err(where, `Ön koşul bulunamadı: ${p}`);
  for (const l of lesson.targetLetters) if (!letters.has(l)) err(where, `Hedef harf tanımsız: ${l}`);
  for (const w of lesson.targetWords) if (!words.has(w)) err(where, `Hedef kelime sözlükte yok: ${w}`);
  for (const g of lesson.grammarTopics) if (!course.grammarTopics.some((t) => t.id === g)) err(where, `Dilbilgisi konusu yok: ${g}`);

  const sectionIds = new Set<string>();
  const exerciseIds = new Set<string>();
  let hasAssessment = false;
  for (const s of lesson.sections) {
    const sw = `${where}/${s.id}`;
    if (sectionIds.has(s.id)) err(sw, 'Yinelenen bölüm kimliği');
    sectionIds.add(s.id);
    requireLang(sw, { title: s.title }, src, err);
    switch (s.type) {
      case 'letters':
        for (const l of s.letters) {
          if (!letters.has(l.letterId)) err(sw, `Harf tanımsız: ${l.letterId}`);
          requireLang(sw, { note: l.note }, src, err);
          for (const w of l.words) if (!words.has(w) && !sourceWords.has(w)) err(sw, `Kelime yok: ${w}`);
        }
        break;
      case 'word_anatomy':
        for (const w of s.words) {
          const entry = words.get(w.entryId);
          if (!entry) { err(sw, `Kelime yok: ${w.entryId}`); continue; }
          for (const l of w.letters) if (!letters.has(l)) err(sw, `Harf tanımsız: ${l}`);
          const glyphs = w.letters.map((id) => target?.alphabet.find((c) => c.id === id)?.glyph ?? '').join('');
          // Harekeler (Arapça/Farsça kısa ünlü işaretleri) harf sayılmaz
          const bare = entry.lemma.replace(/[\u064B-\u065F\u0670]/g, '').toLocaleLowerCase(target?.caseLocale ?? 'und');
          if (glyphs !== bare) {
            err(sw, `Harf dökümü kelimeyle uyuşmuyor: ${glyphs} ≠ ${entry.lemma}`);
          }
        }
        break;
      case 'vocabulary':
        for (const w of s.words) if (!words.has(w.entryId)) err(sw, `Kelime yok: ${w.entryId}`);
        break;
      case 'grammar':
        if (!course.grammarTopics.some((t) => t.id === s.topicId)) err(sw, `Dilbilgisi konusu yok: ${s.topicId}`);
        break;
      case 'exercises':
        if (s.assessment) hasAssessment = true;
        for (const ex of s.exercises) {
          if (exerciseIds.has(ex.id)) err(sw, `Yinelenen alıştırma kimliği: ${ex.id}`);
          exerciseIds.add(ex.id);
          validateExercise(`${sw}/${ex.id}`, ex, src, err, warn);
        }
        break;
      default:
        break;
    }
  }
  if (!hasAssessment) warn(where, 'Değerlendirme (assessment) bölümü yok');
  if (!lesson.sections.some((s) => s.type === 'summary')) warn(where, 'Özet bölümü yok');
}

function validateExercise(
  where: string, ex: Exercise, src: string,
  err: (w: string, m: string) => void, warn: (w: string, m: string) => void,
) {
  requireLang(where, { prompt: ex.prompt, explanation: ex.explanation }, src, err);
  switch (ex.type) {
    case 'multiple_choice':
    case 'listen_choose': {
      const ids = ex.options.map((o) => o.id);
      if (new Set(ids).size !== ids.length) err(where, 'Seçenek kimlikleri benzersiz değil');
      if (!ids.includes(ex.correct)) err(where, `Doğru seçenek yok: ${ex.correct}`);
      for (const o of ex.options) {
        checkNfc(where, o.text, err);
        if (o.id !== ex.correct) {
          if (!o.why) err(where, `Yanlış seçenek '${o.text}' için gerekçe (why) zorunlu`);
          else requireLang(where, { why: o.why }, src, err);
        }
      }
      break;
    }
    case 'true_false':
      requireLang(where, { statement: ex.statement }, src, err);
      break;
    case 'build':
      for (const ans of ex.answers) {
        const pool = [...ex.tiles];
        for (const piece of ans) {
          const i = pool.indexOf(piece);
          if (i < 0) { err(where, `Cevap parçası kutucuklarda yok: ${piece}`); break; }
          pool.splice(i, 1);
        }
      }
      break;
    case 'type_answer':
      ex.answers.forEach((a) => checkNfc(where, a, err));
      if (ex.mode === 'dictation' && !ex.audio) err(where, 'Dikte alıştırmasında audio zorunlu');
      for (const nm of ex.nearMisses) {
        requireLang(where, { why: nm.why }, src, err);
        if (ex.answers.includes(nm.answer)) err(where, `Yakın hata aynı zamanda doğru cevap: ${nm.answer}`);
      }
      break;
    case 'match_pairs': {
      const lefts = ex.pairs.map((p) => p.left.text);
      const rights = ex.pairs.map((p) => p.right.text);
      if (new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length) err(where, 'Eşleştirme öğeleri benzersiz olmalı');
      if (ex.pairs.length > 6) warn(where, 'Altıdan fazla eşleştirme mobilde zor okunur');
      break;
    }
  }
}

function isPlanned(b: ContentBundle, lessonId: string): boolean {
  for (const c of b.courses.values())
    for (const lv of c.levels) for (const u of lv.units) if (u.lessons.some((l) => l.id === lessonId)) return true;
  return false;
}

function requireLang(where: string, fields: Record<string, LText | undefined>, lang: string, err: (w: string, m: string) => void) {
  for (const [name, value] of Object.entries(fields)) {
    if (!value) continue;
    if (!value[lang]) err(where, `'${name}' alanında öğrencinin ana dili (${lang}) eksik`);
    for (const v of Object.values(value)) checkNfc(where, v, err);
  }
}

function checkNfc(where: string, s: string, err: (w: string, m: string) => void) {
  if (s.normalize('NFC') !== s) err(where, `Metin Unicode NFC biçiminde değil: "${s}"`);
}
