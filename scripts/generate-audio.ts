/**
 * Yerleşik içerik için çevrimdışı YAPAY ses üretir (eSpeak / eSpeak NG + LAME).
 *
 *   npm run generate:audio
 *
 * Üretilen sesler "synthetic" olarak işaretlenir ve arayüzde "yapay ses"
 * rozetiyle gösterilir. Anadili konuşuru kayıtları eklendiğinde (origin:
 * "recorded") otomatik olarak bunların önüne geçer. eSpeak'in desteklemediği
 * diller için ses üretilmez — yanlış dilin sesi asla kullanılmaz.
 * Soranî: RegaLabs-TTS "Aran" sesiyle önceden üretilmiş WAV dosyaları kullanılır
 * (REGA_AUDIO = metin → wav eşlemesi içeren JSON). Arapça: Coqui XTTS-v2 ile önceden üretilmiş WAV'lar
 * (XTTS_AUDIO, bkz. scripts/xtts_batch.py).
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { loadContentFromDisk, CONTENT_DIR } from './content-fs';
import { audioKey } from '../src/content/bundle';
import type { AudioManifest, Exercise } from '../src/content/schema';

/** Yalnızca o dilin kendi sesi. Kurmancî için eSpeak 'ku' sesi Kurmancîdir. */
const VOICES: Record<string, string> = { kmr: 'ku', tr: 'tr', en: 'en', fa: 'fa' };

/**
 * Önceden üretilmiş sesler (bu betik sentezlemez, yalnız MP3'e çevirir).
 * Soranî: RegaLabs-TTS "Aran" (CosyVoice3 + Soranî LoRA). Ağırlıklar Apache-2.0 + zorunlu atıf;
 * istem sesi yalnız ticari olmayan kullanım için. Proje sahibi 2026-10-27'de onayladı;
 * RegaLabs "Powered by RegaLabs" atfını istedi (bkz. LICENSES.md).
 * REGA_AUDIO tanımlı değilse yalnız mevcut MP3'ler korunur, yeni ses eklenmez.
 */
const PRERENDERED: Record<string, { voice: string; license: string; credit: string; env: string }> = {
  ckb: {
    voice: 'regalabs:aran', license: 'regalabs-tts',
    credit: 'Voice synthesized using RegaLabs-TTS by RegaLabs (Aran) · Powered by RegaLabs',
    env: 'REGA_AUDIO',
  },
  // Arapça: Coqui XTTS-v2, "Claribel Dervla" kadın sesi (scripts/xtts_batch.py, ekran kartıyla).
  // Coqui Public Model License: yalnız ticari olmayan kullanım; proje sahibi 2026-11-03'te kabul etti.
  // Önceki Nabra-82M sesi küçük hoparlörlerde titreşimli duyuluyordu (80 Hz altı uğultu).
  ar: {
    voice: 'coqui:xtts-v2:claribel-dervla', license: 'coqui-cpml',
    credit: 'Coqui XTTS-v2 (Coqui Public Model License, ticari olmayan kullanım)',
    env: 'XTTS_AUDIO',
  },
};
const prerenderedWavs = (lang: string): Map<string, string> => {
  const src = PRERENDERED[lang] && process.env[PRERENDERED[lang].env];
  if (!src || !existsSync(src)) return new Map();
  const results = JSON.parse(readFileSync(src, 'utf8')) as Record<string, { ok?: boolean; path?: string }>;
  return new Map(Object.entries(results).filter(([, r]) => r.ok && r.path && existsSync(r.path)).map(([t, r]) => [t.trim(), r.path!]));
};

/**
 * Daha doğal sinir ağı sesleri (Piper). YALNIZCA lisansı açık olan sesler listelenir:
 *   en_US-ljspeech-medium — LJ Speech, kamu malı
 *   fa_IR-amir-medium     — CC0
 * Kurmancî (berfin_renas, CC BY-NC) ve Türkçe (dfki, CC BY-NC-SA) sesleri ticari
 * olmayan lisanslıdır; proje sahibinin onayıyla eklendi (bkz. LICENSES.md).
 * PIPER_BIN ve PIPER_VOICES ortam değişkenleri yoksa eSpeak kullanılır.
 */
const PIPER_VOICES: Record<string, { model: string; license: string; credit: string; speakers?: string[] }> = {
  en: { model: 'en_US-ljspeech-medium', license: 'cc0-1.0', credit: 'Piper en_US-ljspeech-medium (LJ Speech, public domain)' },
  // Farsça: proje sahibi 2026-11-05'te gyro sesini seçti (amir anlaşılmaz bulundu). Lisansı tam belli değil:
  // Piper'ın resmi ses deposunda dağıtılıyor; "Persian TTS Male" VITS (OpenRAIL) üzerine ince ayar. Bkz. LICENSES.md.
  fa: { model: 'fa_IR-gyro-medium', license: 'piper-fa-gyro', credit: 'Piper fa_IR-gyro-medium (gyroing; Persian TTS Male VITS, OpenRAIL)' },
  // Ticari olmayan lisanslı sesler: proje sahibi 2026-10-27'de onayladı (uygulama ücretsiz ve ticari değil).
  // Uygulama ticari kullanılırsa bu iki ses değiştirilmelidir (bkz. LICENSES.md).
  kmr: { model: 'ku_TR-berfin_renas-medium', license: 'cc-by-nc-4.0', credit: 'Piper ku_TR-berfin_renas-medium (speakers Berfin & Renas, CC BY-NC 4.0)', speakers: ['Berfin', 'Renas'] },
  tr: { model: 'tr_TR-dfki-medium', license: 'cc-by-nc-sa-4.0', credit: 'Piper tr_TR-dfki-medium (DFKI dataset, CC BY-NC-SA 4.0)' },
};
/**
 * Çok konuşmacılı seste: harfler ve tek kelimeler hep ilk konuşmacı; birden çok
 * kelimeli ifade ve cümleler metne göre sabit biçimde iki konuşmacı arasında dağıtılır
 * (aynı metin her üretimde aynı sesi alır).
 */
function speakerIndex(v: { speakers?: string[] }, text: string, key: string): number {
  if (!v.speakers || v.speakers.length < 2) return 0;
  if (!/\s/.test(text.trim())) return 0;
  return createHash('sha1').update(key).digest()[0] % v.speakers.length;
}
/**
 * Arapça (MSA): Nabra-82M (oddadmix, Apache-2.0; Kokoro mimarisi), sherpa-onnx ONNX paketi
 * (marwanelamami/nabra-82m-sherpa-onnx). NABRA_DIR bu dosyaları içerir; ön işleme Piper ortamındaki
 * espeak-ng + libtashkeel ile scripts/nabra_batch.py'de yapılır (PIPER_BIN gerekir).
 * Whisper-small ile gidiş-dönüş denetiminde harf hata oranı ~0,19 (anadili kayıtlarında ~0,12).
 */
const NABRA = { voice: 'nabra-82m', license: 'apache-2.0', credit: 'Nabra-82M (oddadmix, Apache-2.0)' };
const nabraDir = process.env.NABRA_DIR && existsSync(join(process.env.NABRA_DIR, 'model.fp16.onnx')) ? process.env.NABRA_DIR : undefined;
const piperBin = process.env.PIPER_BIN;
const piperDir = process.env.PIPER_VOICES;
const piperFor = (lang: string) => {
  const v = PIPER_VOICES[lang];
  if (!v || !piperBin || !piperDir) return undefined;
  const model = join(piperDir, `${v.model}.onnx`);
  return existsSync(model) ? { ...v, path: model } : undefined;
};

const espeak = ['espeak-ng', 'espeak'].find((bin) => {
  try { execFileSync(bin, ['--version'], { stdio: 'ignore' }); return true; } catch { return false; }
});
// eSpeak yalnız Piper sesi olmayan dillerde gerekir (bkz. aşağıdaki denetim)
const espeakVersion = espeak ? execFileSync(espeak, ['--version']).toString().match(/\d+\.\d+(\.\d+)?/)?.[0] ?? '?' : '?';

/**
 * Ekranda görünen metinden seslendirilecek metni çıkarır (yalnız İngilizce için).
 * Piper'ın yazı çözücüsü "/" işaretini "slash", "time(s)"ı "time S", "1 000 000"ı
 * "one zero zero zero…", Arap harflerini "Arabic letter sheen…" diye okuyordu.
 * Değişen metinlerin dosya adı da değişir (karma), böylece yalnız onlar yeniden üretilir.
 * Boş dönerse metin seslendirilmez (ör. İngilizce kurs içinde yalnız Farsça bir kelime).
 */
function speechText(lang: string, text: string): string {
  if (lang !== 'en') return text;
  const arab = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/u;
  let s = text.replace(/\s*\([^()]*\)/g, (m) => (arab.test(m) ? '' : m)); // "Saturday (شەممە)" → "Saturday"
  if (arab.test(s)) return ''; // cümle içinde Arap harfli parça: yanlış okunmaktansa sessiz kalsın
  s = s
    .replace(/(\d)[\s\u00A0\u202F](?=\d{3}\b)/g, '$1') // 1 000 000 → 1000000
    .replace(/([A-Za-z])\((s|es)\)/g, '$1$2') // time(s) → times
    .replace(/\band\/or\b/g, 'and or')
    .replace(/(\p{L})\/(\p{L})/gu, '$1 or $2') // he/she, petrol/gas
    .replace(/\s+\/\s+/g, ', ') // "arrived / to arrive" → kısa duraklama ("slash" okunmasın)
    .replace(/^\s*\(([^()]*)\)\s*/, '$1 ') // "(bus) stop" → "bus stop"
    .replace(/\s*\(([^()]*)\)(?=\s*[,.!?;:]|\s*$)/g, ', $1') // "month (winter)" → "month, winter"
    .replace(/\s*\(([^()]*)\)\s*/g, ', $1, ') // ara sözü virgüllerle: kısa duraklama
    .replace(/[()[\]{}]/g, '')
    .replace(/\s+([,.!?;:])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (/^[\s\p{P}]*$/u.test(s)) s = '';
  return s;
}

const { bundle } = loadContentFromDisk();
const texts = new Map<string, Set<string>>();
const add = (lang: string, text: string | undefined) => {
  if (!text || !(VOICES[lang] || PRERENDERED[lang] || (lang === 'ar' && nabraDir && piperBin))) return;
  // Anadili konuşuru kaydı olan metinler (ör. LIDA Stories) için yapay ses üretilmez
  if (bundle.audio.get(lang)?.get(audioKey(text))?.origin === 'recorded') return;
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
  // AUDIO_LANGS=ar gibi: yalnız bu diller işlenir, ötekilerin sesleri ve kayıtları olduğu gibi kalır
  // (araçları kurulu olmayan bir dilin seslerinin yanlışlıkla eSpeak'e dönmesini önler).
  const only = process.env.AUDIO_LANGS?.split(',').map((x) => x.trim()).filter(Boolean);
  for (const [lang, set] of texts) {
    if (only?.length && !only.includes(lang)) continue;
    const dir = join(publicDir, lang);
    mkdirSync(dir, { recursive: true });
    const seen = new Set<string>();
    const assets: AudioManifest['assets'] = [];
    const pre = PRERENDERED[lang];
    const preWavs = pre ? prerenderedWavs(lang) : new Map<string, string>();
    let preMissing = 0;
    const missingTexts: string[] = [];
    const nabra = lang === 'ar' && nabraDir && piperBin ? NABRA : undefined;
    const piper = pre || nabra ? undefined : piperFor(lang);
    const voiceId = pre ? pre.voice : nabra ? nabra.voice : piper ? `piper:${piper.model}` : `espeak-${espeakVersion}:${VOICES[lang]}`;
    // Piper işleri toplanır ve tek süreçte (model bir kez yüklenerek) sentezlenir
    const piperJobs: { text: string; wav: string; out: string; speaker: number; length_scale: number }[] = [];
    for (const text of [...set].sort()) {
      const key = audioKey(text);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      const spoken = pre ? text : speechText(lang, text);
      if (!spoken) continue;
      // Ses motoru (ve görünen metinden farklıysa okunan metin) dosya adına dahildir: değişince eski dosyalar temizlenir
      const hash = createHash('sha1').update(`${voiceId}:${lang}:${key}${spoken !== text ? `:${spoken}` : ''}`).digest('hex').slice(0, 12);
      const file = `${lang}/${hash}.mp3`;
      const out = join(publicDir, file);
      if (!existsSync(out) && pre) {
        const wav = preWavs.get(text);
        if (!wav) { preMissing++; missingTexts.push(text); continue; }
        execFileSync('lame', ['--quiet', '-m', 'm', '-b', '32', '--resample', '22.05', wav, out]);
      } else if (!existsSync(out)) {
        const wav = join(tmp, `${hash}.wav`);
        const single = [...key].length <= 3;
        if (nabra) {
          piperJobs.push({ text, wav, out, speaker: 0, length_scale: single ? 1.25 : 1 });
        } else if (piper) {
          // Tek harf/hece için biraz yavaş konuş (length_scale > 1)
          piperJobs.push({ text: spoken, wav, out, speaker: speakerIndex(piper, text, key), length_scale: single ? 1.25 : 1.05 });
        } else {
          if (!espeak) throw new Error(`${lang}: Piper sesi yok ve espeak-ng bulunamadı`);
          execFileSync(espeak, ['-v', VOICES[lang], '-s', single ? '110' : '135', '-w', wav, text]);
          execFileSync('lame', ['--quiet', '-m', 'm', '-b', '32', '--resample', '22.05', wav, out]);
        }
      }
      const speaker = piper?.speakers?.[speakerIndex(piper, text, key)];
      assets.push({ id: `${lang}.${hash}`, text, file, origin: 'synthetic', voice: voiceId, ...(speaker ? { speaker } : {}) });
    }
    if (nabra && piperJobs.length) {
      const jobsFile = join(tmp, `${lang}-jobs.jsonl`);
      writeFileSync(jobsFile, piperJobs.map(({ text, wav, length_scale }) => JSON.stringify({ text, wav, speed: 1 / length_scale })).join('\n') + '\n');
      console.log(`${lang}: ${piperJobs.length} yeni ses sentezleniyor (Nabra)…`);
      execFileSync(join(dirname(piperBin!), 'python'), [join(import.meta.dirname, 'nabra_batch.py'), nabraDir!, jobsFile], { stdio: ['ignore', 'inherit', 'inherit'] });
      for (const j of piperJobs) execFileSync('lame', ['--quiet', '-m', 'm', '-b', '32', '--resample', '22.05', j.wav, j.out]);
    }
    if (piper && piperJobs.length) {
      const jobsFile = join(tmp, `${lang}-jobs.jsonl`);
      writeFileSync(jobsFile, piperJobs.map(({ out: _out, ...j }) => JSON.stringify(j)).join('\n') + '\n');
      const python = join(dirname(piperBin!), 'python');
      console.log(`${lang}: ${piperJobs.length} yeni ses sentezleniyor…`);
      execFileSync(python, [join(import.meta.dirname, 'piper_batch.py'), piper.path, jobsFile], { stdio: ['ignore', 'ignore', 'inherit'] });
      for (const j of piperJobs) execFileSync('lame', ['--quiet', '-m', 'm', '-b', '32', '--resample', '22.05', j.wav, j.out]);
    }
    const manifest: AudioManifest = {
      kind: 'audio', formatVersion: 1, language: lang, assets,
      provenance: {
        authors: [pre ? `${pre.credit} — ses dosyaları önceden üretildi, scripts/generate-audio.ts ile dönüştürüldü` : nabra ? `${nabra.credit} ile otomatik üretildi (scripts/nabra_batch.py)` : piper ? `${piper.credit} ile otomatik üretildi (scripts/generate-audio.ts)` : `eSpeak ${espeakVersion} ile otomatik üretildi (scripts/generate-audio.ts)`],
        license: pre?.license ?? nabra?.license ?? piper?.license ?? 'cc0-1.0', reviewStatus: 'draft', reviewers: [],
        reviewNotes: 'Yapay ses: telaffuz yaklaşık olabilir. Anadili konuşuru kayıtlarıyla değiştirilmelidir.',
      },
    };
    mkdirSync(join(CONTENT_DIR, 'audio'), { recursive: true });
    writeFileSync(join(CONTENT_DIR, 'audio', `${lang}.json`), JSON.stringify(manifest, null, 1) + '\n');
    // Artık hiçbir metnin kullanmadığı eski ses dosyalarını sil
    const used = new Set(assets.map((a) => a.file.split('/')[1]));
    const stale = readdirSync(dir).filter((f) => f.endsWith('.mp3') && !used.has(f));
    stale.forEach((f) => unlinkSync(join(dir, f)));
    if (missingTexts.length && process.env.MISSING_OUT) writeFileSync(join(process.env.MISSING_OUT, `${lang}.missing.json`), JSON.stringify(missingTexts, null, 1));
    console.log(`${lang}: ${assets.length} ses (${voiceId})${stale.length ? `, ${stale.length} eski dosya silindi` : ''}${preMissing ? `, ${preMissing} metnin önceden üretilmiş sesi yok` : ''}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
