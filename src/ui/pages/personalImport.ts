/**
 * "Kendi içeriğim": kullanıcının kendi indirdiği/hazırladığı kart listesini içe aktarır.
 * - CSV: front,back[,audio]
 * - ZIP: içinde bir CSV ve CSV'nin audio sütununda adı geçen ses dosyaları (MP3/OGG/WAV/M4A)
 * Sesler cihazdaki veri tabanında (assets) tutulur; uygulama paketine girmez.
 */
import { unzipSync } from 'fflate';
import { parseCsv } from './reviewIo';

export interface PersonalCard { front: string; back: string; audio?: string }
export interface PersonalPack { cards: PersonalCard[]; audio: Map<string, Blob> }

const AUDIO_RE = /\.(mp3|ogg|oga|opus|wav|m4a)$/i;
const MIME: Record<string, string> = { mp3: 'audio/mpeg', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4' };

const baseName = (p: string) => p.split('/').pop()!.toLowerCase();

/** Başlık satırı varsa sütunları adlarından bulur (front/back/audio); yoksa 1-2-3. sütun. */
export function personalCardsFromCsv(text: string): PersonalCard[] {
  const rows = parseCsv(text);
  let iFront = 0, iBack = 1, iAudio = 2;
  const head = rows[0]?.map((c) => c.trim().toLowerCase());
  if (head && head.includes('front')) {
    iFront = head.indexOf('front');
    iBack = head.indexOf('back');
    iAudio = head.indexOf('audio');
    rows.shift();
  }
  return rows
    .filter((r) => r[iFront]?.trim())
    .map((r) => {
      const audio = iAudio >= 0 ? r[iAudio]?.trim() : undefined;
      return {
        front: r[iFront].trim().normalize('NFC'),
        back: (iBack >= 0 ? r[iBack] ?? '' : '').trim().normalize('NFC'),
        ...(audio && AUDIO_RE.test(audio) ? { audio: baseName(audio) } : {}),
      };
    });
}

export function readPersonalPack(name: string, bytes: Uint8Array): PersonalPack {
  if (!/\.zip$/i.test(name)) return { cards: personalCardsFromCsv(new TextDecoder().decode(bytes)), audio: new Map() };
  const files = unzipSync(bytes);
  const csvPath = Object.keys(files).find((p) => /\.csv$/i.test(p) && !p.startsWith('__MACOSX/'));
  if (!csvPath) throw new Error('no-csv');
  const cards = personalCardsFromCsv(new TextDecoder().decode(files[csvPath]));
  const audio = new Map<string, Blob>();
  for (const [p, data] of Object.entries(files)) {
    if (!AUDIO_RE.test(p) || p.startsWith('__MACOSX/')) continue;
    const ext = p.split('.').pop()!.toLowerCase();
    audio.set(baseName(p), new Blob([data], { type: MIME[ext] ?? 'audio/mpeg' }));
  }
  // Ses dosyası pakette yoksa karttaki bağlantı kaldırılır
  for (const c of cards) if (c.audio && !audio.has(c.audio)) delete c.audio;
  return { cards, audio };
}

export const personalAssetId = (profileId: string, file: string) => `user:${profileId}/${file}`;
