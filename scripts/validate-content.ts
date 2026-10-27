/** Kullanım: npm run validate:content — hata varsa çıkış kodu 1 olur. */
import { loadContentFromDisk } from './content-fs';
import { validateBundle } from '../src/content/validate';

const { bundle, issues } = loadContentFromDisk();
let errors = 0;
for (const i of issues) { console.error(`✖ [şema] ${i.file}: ${i.message}`); errors++; }
for (const i of validateBundle(bundle)) {
  const mark = i.severity === 'error' ? '✖' : '⚠';
  (i.severity === 'error' ? console.error : console.warn)(`${mark} ${i.where}: ${i.message}`);
  if (i.severity === 'error') errors++;
}
console.log(
  `\n${bundle.languages.size} dil, ${bundle.courses.size} kurs, ${bundle.lessons.size} ders, ` +
  `${[...bundle.lexicons.values()].reduce((n, m) => n + m.size, 0)} sözlük kaydı denetlendi.`,
);
if (errors) { console.error(`${errors} hata bulundu.`); process.exit(1); }
console.log('İçerik geçerli ✔');

// Bilgi: her kursun alfabe kapsamı
import('../src/lib/coverage').then(({ alphabetCoverage }) => {
  for (const c of bundle.courses.values()) {
    const cov = alphabetCoverage(c, bundle);
    if (cov) console.log(`  ${c.id}: alfabe ${cov.taught}/${cov.total}${cov.missing.length ? ` (eksik: ${cov.missing.join(' ')})` : ''}`);
  }
});
