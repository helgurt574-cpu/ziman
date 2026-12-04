// Google Play için Android App Bundle (.aab) üretir.
// Play'de ana modül en fazla 500 MB olabilir; sesler (~1,2 GB) bu yüzden kurulumla birlikte inen
// üç "install-time asset pack"e bölünür. Bu paketlerin dosyaları uygulamanın kendi assets/ klasörüyle
// birleşir, yani uygulama sesleri yine "public/audio-packs/…" yolundan okur (kod değişikliği yok).
//
// Önce: npm run android:sync   (android/app/src/main/assets/public dolu olmalı)
// İmza: android/keystore.properties (bkz. android/app/build.gradle)
// Kullanım: node scripts/android-play-bundle.mjs  →  release/Ziman_<sürüm>_play.aab
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve('.');
const pub = join(root, 'android/app/src/main/assets/public');
const packsDir = join(pub, 'audio-packs');
const PACKS = ['audio_pack_1', 'audio_pack_2', 'audio_pack_3'];
const LIMIT = 1.4e9; // Play: tek asset pack en fazla 1,5 GB (sıkıştırılmış)

if (!existsSync(packsDir)) throw new Error('Önce: npm run android:sync (audio-packs bulunamadı)');
if (!process.env.ZIMAN_UNSIGNED && !process.env.ZIMAN_KEYSTORE_PROPS && !existsSync(join(root, 'android/keystore.properties'))) throw new Error('android/keystore.properties yok (yükleme anahtarı)');
const version = JSON.parse((await import('node:fs')).readFileSync(join(root, 'package.json'), 'utf8')).version;

const size = (p) => statSync(p).isDirectory() ? readdirSync(p).reduce((s, f) => s + size(join(p, f)), 0) : statSync(p).size;
const dirs = readdirSync(packsDir).filter((d) => statSync(join(packsDir, d)).isDirectory())
  .map((d) => ({ d, n: size(join(packsDir, d)) })).sort((a, b) => b.n - a.n);
// Dil klasörlerini en az dolu pakete dağıt
const load = PACKS.map(() => 0); const plan = PACKS.map(() => []);
for (const x of dirs) { const i = load.indexOf(Math.min(...load)); load[i] += x.n; plan[i].push(x.d); }
if (Math.max(...load) > LIMIT) throw new Error('Bir ses paketi 1,4 GB sınırını aşıyor: ' + load.join(', '));

const moved = [];
const restore = () => { for (const [from, to] of moved.reverse()) renameSync(to, from); };
try {
  PACKS.forEach((p, i) => {
    const dst = join(root, 'android', p, 'src/main/assets/public/audio-packs');
    rmSync(join(root, 'android', p, 'src'), { recursive: true, force: true });
    mkdirSync(dst, { recursive: true });
    for (const d of plan[i]) { renameSync(join(packsDir, d), join(dst, d)); moved.push([join(packsDir, d), join(dst, d)]); }
    console.log(`${p}: ${(load[i] / 1e6).toFixed(0)} MB — ${plan[i].join(', ')}`);
  });
  execFileSync('./gradlew', ['bundleRelease', '--no-daemon', '--stacktrace'], {
    cwd: join(root, 'android'), stdio: 'inherit',
    env: { ...process.env, ZIMAN_PLAY: '1', JAVA_HOME: process.env.JAVA_HOME ?? '/usr/lib/jvm/java-21-openjdk-amd64', ANDROID_HOME: process.env.ANDROID_HOME ?? `${process.env.HOME}/Android/Sdk` },
  });
} finally {
  restore();
  PACKS.forEach((p) => rmSync(join(root, 'android', p, 'src'), { recursive: true, force: true }));
}
const out = join(root, 'release', `Ziman_${version}_play.aab`);
copyFileSync(join(root, 'android/app/build/outputs/bundle/release/app-release.aab'), process.env.ZIMAN_UNSIGNED ? out.replace('.aab', '-unsigned.aab') : out);
const final = process.env.ZIMAN_UNSIGNED ? out.replace('.aab', '-unsigned.aab') : out;
console.log('AAB:', final, (statSync(final).size / 1e9).toFixed(2), 'GB');
