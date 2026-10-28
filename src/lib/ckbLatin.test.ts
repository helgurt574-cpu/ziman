import { describe, expect, it } from 'vitest';
import ckbLexicon from '../../content/lexicon/ckb.json';
import { ckbSentenceCase, ckbToLatin, ckbWordToLatin, looseCkbLatin, normalizeCkbLatin, setCkbLatinOverrides } from './ckbLatin';

describe('Soranî Latin yazım', () => {
  it('ünlüleri ve özel harfleri çevirir', () => {
    expect(ckbWordToLatin('باران')).toBe('baran');
    expect(ckbWordToLatin('ئەمڕۆ')).toBe('emřo');
    expect(ckbWordToLatin('سوور')).toBe('sûr');
    expect(ckbWordToLatin('گۆشت')).toBe('goşt');
  });

  it('w / u ve y / î ayrımını bağlamdan yapar', () => {
    expect(ckbWordToLatin('شەو')).toBe('şew');
    expect(ckbWordToLatin('دوکان')).toBe('dukan');
    expect(ckbWordToLatin('بەیانی')).toBe('beyanî');
    expect(ckbWordToLatin('دایک')).toBe('dayk');
  });

  it('yazılmayan kısa i ünlüsünü (bizroke) ekler', () => {
    expect(ckbWordToLatin('کردن')).toBe('kirdin');
    expect(ckbWordToLatin('بچم')).toBe('biçim');
    expect(ckbWordToLatin('سک')).toBe('sik');
    expect(ckbWordToLatin('زستان')).toBe('zistan');
    expect(ckbWordToLatin('باشم')).toBe('başim');
  });

  it('sözlükteki elle yazılmış okunuşların en az %90\'ını kurallarla verir', () => {
    const lex = ckbLexicon as { entries: Array<{ lemma: string; translit?: string }> };
    const pairs = lex.entries.filter((e) => e.translit).map((e) => [e.lemma, normalizeCkbLatin(e.translit!).toLowerCase()] as const);
    expect(pairs.length).toBeGreaterThan(100);
    const ok = pairs.filter(([a, b]) => ckbToLatin(a).toLowerCase() === b).length;
    expect(ok / pairs.length).toBeGreaterThan(0.9);
  });

  it('cümleyi çevirir, noktalamayı ve Latin parçaları korur', () => {
    expect(ckbToLatin('من مامۆستام.')).toBe('min mamostam.');
    expect(ckbToLatin('هەوا چۆنە؟')).toBe('hewa çone?');
    expect(ckbToLatin('Hava nasıl? = هەوا چۆنە؟')).toBe('Hava nasıl? = hewa çone?');
    expect(ckbToLatin('دەچم (gidiyorum)، دەچیت')).toBe('deçim (gidiyorum), deçît');
  });

  it('Arapça/Farsça kelimeleri (hareke, ZWNJ, Arapçaya özgü harf) çevirmez', () => {
    expect(ckbToLatin('كَيْفَ')).toBe('كَيْفَ');
    expect(ckbToLatin('می‌بارد')).toBe('می‌بارد');
  });

  it('tek başına yazılmış harfi harf değeriyle verir', () => {
    expect(ckbToLatin('ڕ = ř')).toBe('ř = ř');
    expect(ckbToLatin('وو')).toBe('û');
    expect(ckbToLatin('ێ')).toBe('ê');
  });

  it('sözlük okunuşları kuralların önüne geçer', () => {
    setCkbLatinOverrides(new Map([['گەرم', 'germ']]));
    expect(ckbWordToLatin('گەرم')).toBe('germ');
    setCkbLatinOverrides(new Map());
    expect(ckbWordToLatin('گەرم')).toBe('gerim');
  });

  it('tam cümlenin ilk harfi büyür, kelime ve ifade küçük kalır', () => {
    expect(ckbSentenceCase('min mamostam.')).toBe('Min mamostam.');
    expect(ckbSentenceCase('hewa çone?')).toBe('Hewa çone?');
    expect(ckbSentenceCase('baran')).toBe('baran');
  });

  it('gevşek karşılaştırma klavyesiz yazımı kabul eder', () => {
    expect(looseCkbLatin('Emrro')).toBe(looseCkbLatin('emřo'));
    expect(looseCkbLatin('silaw')).toBe(looseCkbLatin('siław'));
  });
});
