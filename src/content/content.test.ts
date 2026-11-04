import { describe, expect, it } from 'vitest';
import { loadAllBuiltinLessons, setPracticeExpansion } from './builtin';
import { expandPracticeLessons, isGeneratedLesson } from './practice';
import { validateBundle } from './validate';
import { cloneBundle } from './packages';
import { bundleToPackage, emptyBundle, mergePackage } from './bundle';
import { languagePairs, orderedLanguageCodes } from '../lib/pairs';
import { checkPackage, readPackageBytes } from './packages';
import { strToU8, zipSync } from 'fflate';
import type { Lesson } from './schema';

// Otomatik pratik dersleri (~15.000) bütün kurslarda birden üretilirse test işçisi bellek sınırını aşıyor;
// hepsi `npm run validate:content` ile denetlenir. Burada yalnız birkaç kursta üretilip denetlenir.
setPracticeExpansion(false);
const { bundle, issues } = await loadAllBuiltinLessons();

// Bu testler 4.000+ dersin tamamını tarar; yük altında 5 sn varsayılanı yetmez.
describe('yerleşik içerik', { timeout: 60_000 }, () => {
  it('şema hatası yok', () => {
    expect(issues).toEqual([]);
  });

  it('çapraz doğrulamada hata yok', () => {
    expect(validateBundle(bundle).filter((i) => i.severity === 'error')).toEqual([]);
  });

  it('altı dil yüklü ve 30 yönlü eşleşme üretilir', () => {
    expect(orderedLanguageCodes(bundle)).toEqual(['tr', 'en', 'kmr', 'ckb', 'ar', 'fa']);
    const pairs = languagePairs(bundle);
    expect(pairs).toHaveLength(30);
    expect(pairs.every((p) => p.source !== p.target)).toBe(true);
  });

  it('hazır kurslar beklenen yönlerde; 30 yönün hepsi içerikli', () => {
    const ready = languagePairs(bundle).filter((p) => p.status === 'available').map((p) => p.courseId).sort();
    expect(ready).toEqual(['ar-ckb', 'ar-en', 'ar-fa', 'ar-kmr', 'ar-tr', 'ckb-ar', 'ckb-en', 'ckb-fa', 'ckb-kmr', 'ckb-tr', 'en-ar', 'en-ckb', 'en-fa', 'en-kmr', 'en-tr', 'fa-ar', 'fa-ckb', 'fa-en', 'fa-kmr', 'fa-tr', 'kmr-ar', 'kmr-ckb', 'kmr-en', 'kmr-fa', 'kmr-tr', 'tr-ar', 'tr-ckb', 'tr-en', 'tr-fa', 'tr-kmr']);
    // 30 yönün hepsinde içerik var; hiçbir yön boş "hazırlanıyor" kartı olarak kalmaz.
    expect(ready).toHaveLength(30);
    expect(languagePairs(bundle).every((p) => p.availableLessons > 0)).toBe(true);
  });

  it('İngilizce bilen biri beş dilin her birine İngilizce açıklamalı bir kursla başlayabilir', () => {
    for (const t of ['kmr', 'tr', 'ckb', 'ar', 'fa']) {
      const c = bundle.courses.get(`en-${t}`)!;
      expect(c.explanationLanguages[0]).toBe('en');
      const first = bundle.lessons.get(`en-${t}.a0.u1.l1`)!;
      expect(first.title.en).toBeTruthy();
      expect(first.title.tr).toBeUndefined();
    }
  });

  it('altı dilin her biri en az bir kursta hedef dil', () => {
    const targets = new Set([...bundle.courses.values()].filter((c) => languagePairs(bundle).find((p) => p.courseId === c.id)?.status === 'available').map((c) => c.target));
    expect([...targets].sort()).toEqual(['ar', 'ckb', 'en', 'fa', 'kmr', 'tr']);
  });

  it('hazır her kurs hedef alfabenin tamamını öğretir', async () => {
    const { alphabetCoverage } = await import('../lib/coverage');
    expect(alphabetCoverage(bundle.courses.get('tr-kmr')!, bundle)).toMatchObject({ taught: 31, total: 31, missing: [] });
    expect(alphabetCoverage(bundle.courses.get('kmr-tr')!, bundle)).toMatchObject({ taught: 29, total: 29, missing: [] });
    // Hazır her kurs hedef alfabenin tamamını öğretir
    for (const c of bundle.courses.values()) {
      const cov = alphabetCoverage(c, bundle)!;
      expect(cov.missing, c.id).toEqual([]);
    }
  });

  it('Kurmancî ve Soranî farklı yazı sistemleriyle tanımlı', () => {
    const kmr = bundle.languages.get('kmr')!;
    const ckb = bundle.languages.get('ckb')!;
    expect([kmr.script, kmr.direction]).toEqual(['Latn', 'ltr']);
    expect([ckb.script, ckb.direction]).toEqual(['Arab', 'rtl']);
    expect(kmr.alphabet).toHaveLength(31);
    expect(kmr.alphabet.map((c) => c.glyph)).toEqual(expect.arrayContaining(['ê', 'î', 'û', 'x', 'q', 'w']));
    expect(kmr.alphabet.map((c) => c.glyph)).not.toEqual(expect.arrayContaining(['ı', 'ö', 'ü', 'ğ']));
  });

  it('Soranî ve Farsça içerikte Arapça ك/ي kullanılmaz', () => {
    const texts: string[] = [];
    for (const code of ['ckb', 'fa']) {
      bundle.languages.get(code)!.alphabet.forEach((c) => texts.push(c.glyph));
      bundle.lexicons.get(code)?.forEach((e) => texts.push(e.lemma));
    }
    for (const lesson of bundle.lessons.values()) JSON.stringify(lesson).replace(/"text":"([^"]*)","lang":"ckb"/g, (_m, t: string) => { texts.push(t); return ''; });
    expect(texts.join('')).not.toMatch(/[كي]/);
  });

  it('Türkçe→Kurmancî ve Kurmancî→Türkçe kursları birbirinin ters kopyası değildir', () => {
    const a = bundle.lessons.get('tr-kmr.a0.u1.l1')!;
    const b = bundle.lessons.get('kmr-tr.a0.u1.l1')!;
    expect(a.title.tr).toBeDefined();
    expect(b.title.kmr).toBeDefined();
    // Farklı hedef harfler ve farklı öğretim sırası
    expect(a.targetLetters.some((l) => l.startsWith('kmr-'))).toBe(true);
    expect(b.targetLetters).toEqual(['tr-idotless', 'tr-i', 'tr-oe', 'tr-ue', 'tr-gg']);
    // Ortak 16 bölümlü şablon paylaşılır, ama sorular birbirinin ters çevrilmiş hali olmamalı
    const pairs = (l: Lesson) => l.sections.flatMap((s) => (s.type === 'exercises' ? s.exercises : []))
      .flatMap((e) => (e.type === 'type_answer' && e.stimulus ? [`${e.stimulus.text.toLowerCase()}|${e.answers[0].toLowerCase()}`] : []));
    const reversedA = new Set(pairs(a).map((p) => p.split('|').reverse().join('|')));
    // Temel selamlaşma gibi birkaç ortak öğe doğaldır; çoğunluğu ters kopya olmamalı
    const overlap = pairs(b).filter((p) => reversedA.has(p)).length;
    expect(overlap / pairs(b).length).toBeLessThan(0.5);
    const explA = JSON.stringify(a.sections.filter((s) => s.type === 'explanation'));
    expect(explA).not.toContain('ahenga dengdêran');
  });

  it('"roj" ve "rojbaş" ilişkisi sözlükte tanımlı', () => {
    const lex = bundle.lexicons.get('kmr')!;
    expect(lex.get('kmr.roj')!.senses[0].glosses.tr).toContain('gün');
    const rojbas = lex.get('kmr.rojbas')!;
    expect(rojbas.related.map((r) => r.entryId)).toEqual(['kmr.roj', 'kmr.bas']);
  });

  it('hiçbir içerik uzman onaylı gibi gösterilmez (henüz inceleme yapılmadı)', () => {
    for (const l of bundle.lessons.values()) expect(l.provenance.reviewStatus).not.toBe('expert_verified');
  });

  it('yapay sesler dilin kendi sesi; anadili kayıtları yalnız hikâye kaynaklarından (LIDA, Global ASP)', () => {
    const all = (l: string) => [...(bundle.audio.get(l)?.values() ?? [])];
    expect(all('ckb').filter((a) => a.origin === 'synthetic').every((a) => a.voice === 'regalabs:aran')).toBe(true);
    expect(all('ar').filter((a) => a.origin === 'synthetic').every((a) => a.voice === 'coqui:xtts-v2:claribel-dervla')).toBe(true);
    for (const l of ['kmr', 'ckb', 'tr', 'ar', 'fa', 'en']) {
      expect(all(l).filter((a) => a.origin === 'recorded').every((a) =>
        (a.voice === 'lida-stories' && a.file.startsWith(`lida/${l}/`)) || (a.voice === 'global-asp' && a.file.startsWith(`sbc/${l}/`)))).toBe(true);
    }
  });
});

describe('doğrulayıcı hataları yakalar', { timeout: 60_000 }, () => {
  const broken = (mutate: (l: Lesson) => void) => {
    const b = cloneBundle(bundle);
    const lesson = structuredClone(b.lessons.get('tr-kmr.a0.u1.l1')!);
    mutate(lesson);
    b.lessons.set(lesson.id, lesson);
    return validateBundle(b).filter((i) => i.severity === 'error').map((i) => i.message).join('\n');
  };

  it('gerekçesi olmayan yanlış seçenek', () => {
    expect(broken((l) => {
      const s = l.sections.find((x) => x.type === 'exercises' && x.assessment)!;
      if (s.type === 'exercises' && s.exercises[0].type === 'multiple_choice') delete s.exercises[0].options[1].why;
    })).toMatch(/gerekçe/);
  });

  it('olmayan kelime ve harf başvurusu', () => {
    expect(broken((l) => { l.targetWords.push('kmr.yok'); l.targetLetters.push('kmr-zz'); })).toMatch(/kmr\.yok[\s\S]*|kmr-zz/);
  });

  it('ana dil (tr) açıklaması eksik başlık', () => {
    expect(broken((l) => { l.title = { en: 'Only English' }; })).toMatch(/ana dili \(tr\) eksik/);
  });

  it('NFC olmayan metin', () => {
    expect(broken((l) => { l.title = { tr: 'dê' }; })).toMatch(/NFC/);
  });

  it('harf dökümü kelimeyle uyuşmayan kelime anatomisi', () => {
    expect(broken((l) => {
      const s = l.sections.find((x) => x.type === 'word_anatomy');
      if (s?.type === 'word_anatomy') s.words[0].letters = ['kmr-r', 'kmr-o'];
    })).toMatch(/uyuşmuyor/);
  });
});

describe('içerik paketleri', { timeout: 60_000 }, () => {
  it('kurs paketi dışa aktarılıp boş demete geri yüklenebilir', () => {
    const pkg = bundleToPackage(bundle, { id: 'pack.tr-kmr', version: '0.1.0', title: { tr: 'x' }, courseIds: ['tr-kmr'] });
    const copy = JSON.parse(JSON.stringify(pkg));
    const b = emptyBundle();
    mergePackage(b, copy);
    expect(b.lessons.has('tr-kmr.a0.u1.l1')).toBe(true);
    expect(b.audio.get('kmr')?.size).toBeGreaterThan(0);
    expect(validateBundle(b).filter((i) => i.severity === 'error')).toEqual([]);
  });

  it('bozuk paket kurulmadan reddedilir', () => {
    expect(checkPackage({ kind: 'package', id: 'x' }).pkg).toBeUndefined();
    const pkg = bundleToPackage(bundle, { id: 'pack.bad', version: '1.0.0', title: { tr: 'x' }, courseIds: ['ar-en'] });
    pkg.lessons[0].targetWords.push('en.nonexistent');
    const r = checkPackage(JSON.parse(JSON.stringify(pkg)));
    expect(r.issues.some((i) => i.severity === 'error')).toBe(true);
  });

  it('ZIP paketten package.json ve ses dosyaları okunur', () => {
    const pkg = bundleToPackage(bundle, { id: 'pack.kmr-tr', version: '0.1.0', title: { kmr: 'x' }, courseIds: ['kmr-tr'] });
    const file = pkg.audio[0].assets[0].file;
    const zip = zipSync({ 'package.json': strToU8(JSON.stringify(pkg)), [`audio/${file}`]: new Uint8Array([1, 2, 3]) });
    const { pkg: raw, assets } = readPackageBytes(zip);
    expect(checkPackage(raw).issues.filter((i) => i.severity === 'error')).toEqual([]);
    expect([...assets.keys()]).toEqual([file]);
  });
});

describe('otomatik pratik dersleri', { timeout: 120_000 }, () => {
  it('örnek kurslarda üretilir, ünitelerdeki dersleri yaklaşık ikiye katlar ve doğrulamadan geçer', () => {
    const b = cloneBundle(bundle);
    const ids = ['tr-kmr', 'tr-ckb', 'tr-ar', 'ar-en', 'en-tr'];
    const before = new Map(ids.map((id) => [id, b.courses.get(id)!.levels.flatMap((l) => l.units).reduce((n, u) => n + u.lessons.length, 0)]));
    for (const id of ids) expect(expandPracticeLessons(b, id)).toBeGreaterThan(100);
    for (const id of ids) {
      const after = b.courses.get(id)!.levels.flatMap((l) => l.units).reduce((n, u) => n + u.lessons.length, 0);
      expect(after).toBeGreaterThan(before.get(id)! * 1.8);
    }
    // Aynı kurs ikinci kez genişletilmez; üretilen dersler belirlenimci (aynı girdi → aynı çıktı)
    expect(expandPracticeLessons(b, 'tr-kmr')).toBe(0);
    const again = cloneBundle(bundle);
    expandPracticeLessons(again, 'tr-kmr');
    const sample = [...b.lessons.values()].filter((l) => l.courseId === 'tr-kmr' && isGeneratedLesson(l.id)).slice(0, 50);
    for (const l of sample) expect(JSON.stringify(again.lessons.get(l.id))).toBe(JSON.stringify(l));
    const problems = validateBundle(b).filter((i) => i.severity === 'error');
    expect(problems).toEqual([]);
    // Hiçbiri uzman onaylı görünmez; her biri ana dilde yönergeli
    for (const l of b.lessons.values()) if (isGeneratedLesson(l.id)) expect(l.provenance.reviewStatus).not.toBe('expert_verified');
  });
});
