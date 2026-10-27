/**
 * Her kurs için taşınabilir içerik paketi üretir:
 *   dist-packs/<kurs>.ziman.json   (yalnız metin)
 *   dist-packs/<kurs>.ziman.zip    (package.json + ses dosyaları)
 * Paketler USB ile taşınıp Ayarlar → İçerik paketleri ekranından internetsiz kurulabilir.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { zipSync, strToU8 } from 'fflate';
import { loadContentFromDisk } from './content-fs';
import { bundleToPackage } from '../src/content/bundle';
import { validateBundle } from '../src/content/validate';

const out = join(import.meta.dirname, '..', 'dist-packs');
const publicAudio = join(import.meta.dirname, '..', 'public', 'audio');
mkdirSync(out, { recursive: true });
const { bundle, issues } = loadContentFromDisk();
const errors = [...issues, ...validateBundle(bundle).filter((i) => i.severity === 'error')];
if (errors.length) { console.error('İçerik hatalı; önce npm run validate:content'); process.exit(1); }

const version = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'package.json'), 'utf8')).version as string;
for (const course of bundle.courses.values()) {
  const pkg = bundleToPackage(bundle, { id: `pack.${course.id}`, version, title: course.title, courseIds: [course.id] });
  const json = JSON.stringify(pkg);
  writeFileSync(join(out, `${course.id}.ziman.json`), json);
  const files: Record<string, Uint8Array> = { 'package.json': strToU8(json) };
  for (const m of pkg.audio) for (const a of m.assets) files[`audio/${a.file}`] = readFileSync(join(publicAudio, a.file));
  writeFileSync(join(out, `${course.id}.ziman.zip`), zipSync(files, { level: 6 }));
  console.log(`${course.id}: ${pkg.lessons.length} ders, ${pkg.audio.reduce((n, m) => n + m.assets.length, 0)} ses`);
}
