// Masaüstü (Tauri) için dist/ kopyası: sesler hariç. Sesler pakete ayrı kaynak klasörü olarak
// eklenir (tauri.conf.json → bundle.resources) ve uygulama içinden "zaudio" adresiyle okunur.
import { cpSync, rmSync } from 'node:fs';
import { resolve, sep } from 'node:path';

const src = resolve('dist');
const dst = resolve('dist-desktop');
const audio = resolve(src, 'audio');

rmSync(dst, { recursive: true, force: true });
cpSync(src, dst, { recursive: true, filter: (p) => p !== audio && !p.startsWith(audio + sep) });
console.log('dist-desktop hazır (sesler hariç)');
