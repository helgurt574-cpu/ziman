import { describe, expect, it } from 'vitest';
import tr from './locales/tr';
import en from './locales/en';
import kmr from './locales/kmr';
import ckb from './locales/ckb';
import ar from './locales/ar';
import fa from './locales/fa';

const keys = (o: object, prefix = ''): string[] =>
  Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]));

describe('arayüz çevirileri', () => {
  const master = new Set(keys(tr));

  it('İngilizce (yedek dil) bütün anahtarları içerir', () => {
    expect(keys(en).sort()).toEqual([...master].sort());
  });

  // Çoğul ekleri (_zero, _one, _two, _few, _many, _other) dile göre değişir; temel anahtara indirgenir
  const base = (k: string) => k.replace(/_(zero|one|two|few|many|other)$/, '');
  const masterBase = new Set([...master].map(base));

  it.each([['kmr', kmr], ['ckb', ckb], ['ar', ar], ['fa', fa]])('%s yalnızca tanımlı anahtarları kullanır', (_n, loc) => {
    expect(keys(loc).filter((k) => !masterBase.has(base(k)))).toEqual([]);
  });

  it('Arapça çoğul anahtarları Arapçanın bütün çoğul kategorilerini kapsar', () => {
    const cats = new Intl.PluralRules('ar').resolvedOptions().pluralCategories;
    const plural = keys(ar).filter((k) => /_(zero|one|two|few|many|other)$/.test(k));
    for (const b of new Set(plural.map(base))) for (const c of cats) expect(plural, `${b}_${c}`).toContain(`${b}_${c}`);
  });

  it('Soranî ve Farsça çevirilerde Arapça ك/ي yok', () => {
    expect(JSON.stringify(ckb) + JSON.stringify(fa)).not.toMatch(/[كي]/);
  });

  it('yer tutucular her dilde korunur', () => {
    const flat = (o: object) => Object.fromEntries(keys(o).map((k) => [k, k.split('.').reduce<unknown>((x, p) => (x as Record<string, unknown>)[p], o) as string]));
    const m = flat(tr);
    for (const loc of [en, kmr, ckb, ar, fa]) {
      for (const [k, v] of Object.entries(flat(loc))) {
        const ref = m[k] ?? m[`${base(k)}_other`];
        if (k.endsWith('_one') || k.endsWith('_two') || k.endsWith('_zero')) continue; // "bir dakika" gibi sayısız biçimler serbest
        const want = (ref.match(/{{\w+}}/g) ?? []).sort();
        const got = (v.match(/{{\w+}}/g) ?? []).sort();
        expect(got, k).toEqual(want);
      }
    }
  });
});
