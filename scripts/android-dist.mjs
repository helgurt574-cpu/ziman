// Android için dist/ kopyası. APK en fazla 65.535 dosya alabildiği için (bizde ~93.000 ses var)
// sesler tek tek değil, dil klasörü başına ~1 MB'lık paket dosyalarında (audio-packs/<klasör>/<n>.bin)
// birleştirilir. index.json her ses dosyasının [paket, başlangıç, uzunluk] bilgisini taşır;
// uygulama (src/audio/packedAudio.ts) ilgili paketi okuyup sesi içinden keser.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const SHARD_BYTES = 1024 * 1024;
const src = resolve('dist');
const dst = resolve('dist-android');
const audio = resolve(src, 'audio');

rmSync(dst, { recursive: true, force: true });
cpSync(src, dst, { recursive: true, filter: (p) => p !== audio && !p.startsWith(audio + sep) });

let files = 0;
let shardsTotal = 0;
for (const dir of readdirSync(audio, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const out = join(dst, 'audio-packs', dir.name);
  mkdirSync(out, { recursive: true });
  const index = {};
  let shard = 0;
  let parts = [];
  let size = 0;
  const flush = () => {
    if (!parts.length) return;
    writeFileSync(join(out, `${shard}.bin`), Buffer.concat(parts));
    shard++;
    parts = [];
    size = 0;
  };
  const names = readdirSync(join(audio, dir.name), { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => relative(join(audio, dir.name), join(e.parentPath, e.name)).split(sep).join('/'))
    .sort();
  for (const name of names) {
    const data = readFileSync(join(audio, dir.name, name));
    if (size > 0 && size + data.length > SHARD_BYTES) flush();
    index[name] = [shard, size, data.length];
    parts.push(data);
    size += data.length;
    files++;
  }
  flush();
  shardsTotal += shard;
  writeFileSync(join(out, 'index.json'), JSON.stringify({ v: 1, files: index }));
}
console.log(`dist-android hazır: ${files} ses → ${shardsTotal} paket dosyası`);
