/**
 * Yerleşik içerik için çevrimdışı YAPAY ses üretir (eSpeak / eSpeak NG + LAME).
 *
 *   npm run generate:audio
 *
 * Üretilen sesler "synthetic" olarak işaretlenir ve arayüzde "yapay ses"
 * rozetiyle gösterilir. Anadili konuşuru kayıtları eklendiğinde (origin:
 * "recorded") otomatik olarak bunların önüne geçer. eSpeak'in desteklemediği
 * diller (şu an Soranî ve Arapça) için ses üretilmez — yanlış dilin sesi
 * asla kullanılmaz.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, unlinkSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadContentFromDisk, CONTENT_DIR } from './content-fs';
import { audioKey } from '../src/content/bundle';
import type { AudioManifest, Exercise } from '../src/content/schema';

/** Yalnızca o dilin kendi sesi. Kurmancî için eSpeak 'ku' sesi Kurmancîdir. */
const VOICES: Record<string, string> = { kmr: 'ku', tr: 'tr', en: 'en', fa: 'fa' };

const espeak = ['espeak-ng', 'espeak'].find((bin) => {
  try { execFileSync(bin, ['--version'], { stdio: 'ignore' }); return true; } catch { return false; }
});
if (!espeak) { console.error('espeak-ng ya da espeak bulunamadı.'); process.exit(1); }
const espeakVersion = execFileSync(espeak, ['--version']).toString().match(/\d+\.\d+(\.\d+)?/)?.[0] ?? '?';

const { bundle } = loadContentFromDisk();
const texts = new Map<string, Set<string>>();
const add = (lang: string, text: string | undefined) => {
  if (!text || !VOICES[lang]) return;
  if (!texts.has(lang)) texts.set(lang, new Set());
  texts.get(lang)!.add(text.trim());
};

for (const lang of bundle.languages.values()) for (const ch of lang.alphabet) add(lang.code, ch.spoken ?? ch.name);
for (const [code, entries] of bundle.lexicons) for (const e of entries.values()) {
  add(code, e.lemma);
  e.examples.forEach((x) => add(code, x.text));
}
for (const c of bundle.courses.values()) for (const g of c.grammarTopics) g.examples.forEach((s) => add(s.lang, s.segments.map((x) => x.text).join('')));

const exTexts = (ex: Exercise) => {
  if (ex.stimulus) add(ex.stimulus.lang, ex.stimulus.text);
  switch (ex.type) {
    case 'listen_choose': add(ex.audio.lang, ex.audio.text); ex.options.forEach((o) => add(o.lang, o.text)); break;
    case 'multiple_choice': ex.options.forEach((o) => add(o.lang, o.text)); break;
    case 'type_answer': if (ex.audio) add(ex.audio.lang, ex.audio.text); add(ex.lang, ex.answers[0]); break;
    case 'build': ex.answers.forEach((a) => add(ex.lang, a.join(ex.unit === 'words' ? ' ' : ''))); break;
    case 'match_pairs': ex.pairs.forEach((p) => { add(p.left.lang, p.left.text); add(p.right.lang, p.right.text); }); break;
    default: break;
  }
};
for (const lesson of bundle.lessons.values()) for (const s of lesson.sections) {
  if (s.type === 'sentences') s.sentences.forEach((x) => add(x.lang, x.segments.map((g) => g.text).join('')));
  if (s.type === 'speaking') s.prompts.forEach((p) => add(p.lang, p.text));
  if (s.type === 'exercises') s.exercises.forEach(exTexts);
}

const publicDir = join(import.meta.dirname, '..', 'public', 'audio');
const tmp = mkdtempSync(join(tmpdir(), 'ziman-audio-'));
try {
  for (const [lang, set] of texts) {
    const dir = join(publicDir, lang);
    mkdirSync(dir, { recursive: true });
    const seen = new Set<string>();
    const assets: AudioManifest['assets'] = [];
    for (const text of [...set].sort()) {
      const key = audioKey(text);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      const hash = createHash('sha1').update(`${lang}:${key}`).digest('hex').slice(0, 12);
      const file = `${lang}/${hash}.mp3`;
      const out = join(publicDir, file);
      if (!existsSync(out)) {
        const wav = join(tmp, `${hash}.wav`);
        const single = [...key].length <= 3;
        execFileSync(espeak, ['-v', VOICES[lang], '-s', single ? '110' : '135', '-w', wav, text]);
        execFileSync('lame', ['--quiet', '-m', 'm', '-b', '40', '--resample', '22.05', wav, out]);
      }
      assets.push({ id: `${lang}.${hash}`, text, file, origin: 'synthetic', voice: `espeak-${espeakVersion}:${VOICES[lang]}` });
    }
    const manifest: AudioManifest = {
      kind: 'audio', formatVersion: 1, language: lang, assets,
      provenance: {
        authors: [`eSpeak ${espeakVersion} ile otomatik üretildi (scripts/generate-audio.ts)`],
        license: 'cc0-1.0', reviewStatus: 'draft', reviewers: [],
        reviewNotes: 'Yapay ses: telaffuz yaklaşık olabilir. Anadili konuşuru kayıtlarıyla değiştirilmelidir.',
      },
    };
    mkdirSync(join(CONTENT_DIR, 'audio'), { recursive: true });
    writeFileSync(join(CONTENT_DIR, 'audio', `${lang}.json`), JSON.stringify(manifest, null, 1) + '\n');
    // Artık hiçbir metnin kullanmadığı eski ses dosyalarını sil
    const used = new Set(assets.map((a) => a.file.split('/')[1]));
    const stale = readdirSync(dir).filter((f) => f.endsWith('.mp3') && !used.has(f));
    stale.forEach((f) => unlinkSync(join(dir, f)));
    console.log(`${lang}: ${assets.length} ses${stale.length ? `, ${stale.length} eski dosya silindi` : ''}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
