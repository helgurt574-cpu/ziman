/**
 * Ses altyapısı. Öncelik sırası (bkz. ARCHITECTURE.md):
 *   1. Anadili konuşuru kaydı (origin: recorded)
 *   2. Pakete gömülü yapay ses (origin: synthetic, ör. eSpeak) — ayarlardan kapatılabilir
 *   3. Cihazda kurulu ve çevrimdışı olduğu bildirilen (localService) TTS sesi, yalnızca dil etiketi tam eşleşirse
 *   4. Çevrimiçi ses hizmetleri — bu sürümde YOK
 * Hiçbiri yoksa `null` döner ve arayüz "ses yok" der; başka bir dilin sesi asla kullanılmaz.
 */
import { audioKey, type ContentBundle, type ResolvedAudio } from '../content/bundle';
import { db } from '../db/db';
import { detectPlatform } from '../platform/platform';
import { packedAudioBlob } from './packedAudio';

export type AudioSource =
  | { kind: 'asset'; asset: ResolvedAudio }
  | { kind: 'tts'; voice: SpeechSynthesisVoice };

export function matchesTtsTag(voiceLang: string, tags: string[]): boolean {
  const v = voiceLang.toLowerCase().replace(/_/g, '-');
  return tags.some((raw) => {
    const tag = raw.toLowerCase();
    if (tag.endsWith('*')) {
      const base = tag.slice(0, -1);
      return v === base || v.startsWith(base + '-');
    }
    return v === tag;
  });
}

/** Tauri'deki "zaudio" adresi: Windows'ta http://zaudio.localhost/…, diğerlerinde zaudio://localhost/… */
export function desktopAudioUrl(file: string): string {
  const windows = typeof navigator !== 'undefined' && /Windows/i.test(navigator.userAgent);
  return windows ? `http://zaudio.localhost/${file}` : `zaudio://localhost/${file}`;
}

export class AudioService {
  private voices: SpeechSynthesisVoice[] = [];
  private current?: HTMLAudioElement;
  private blobUrls = new Map<string, string>();
  private listeners = new Set<() => void>();
  private version = 0;

  constructor(private bundle: ContentBundle, private allowSynthetic: boolean) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const load = () => { this.voices = window.speechSynthesis.getVoices(); this.emit(); };
      load();
      window.speechSynthesis.addEventListener?.('voiceschanged', load);
    }
  }

  setBundle(bundle: ContentBundle) { this.bundle = bundle; this.emit(); }
  setAllowSynthetic(v: boolean) { this.allowSynthetic = v; this.emit(); }
  subscribe(fn: () => void) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  /** useSyncExternalStore için: her değişiklikte artar. */
  getVersion() { return this.version; }
  private emit() { this.version++; this.listeners.forEach((l) => l()); }

  resolve(text: string, lang: string): AudioSource | null {
    const asset = this.bundle.audio.get(lang)?.get(audioKey(text));
    if (asset && (asset.origin === 'recorded' || this.allowSynthetic)) return { kind: 'asset', asset };
    if (!this.allowSynthetic) return null;
    const tags = this.bundle.languages.get(lang)?.ttsLangTags ?? [];
    const voice = this.voices.find((v) => v.localService && matchesTtsTag(v.lang, tags));
    return voice ? { kind: 'tts', voice } : null;
  }

  canPlay(text: string, lang: string) { return this.resolve(text, lang) !== null; }

  /** Bu dil için herhangi bir ses kaynağı var mı? (ders başında bilgi vermek için) */
  languageSupport(lang: string): 'recorded' | 'synthetic' | 'tts' | 'none' {
    const assets = [...(this.bundle.audio.get(lang)?.values() ?? [])];
    if (assets.some((a) => a.origin === 'recorded')) return 'recorded';
    if (this.allowSynthetic && assets.length) return 'synthetic';
    const tags = this.bundle.languages.get(lang)?.ttsLangTags ?? [];
    if (this.allowSynthetic && this.voices.some((v) => v.localService && matchesTtsTag(v.lang, tags))) return 'tts';
    return 'none';
  }

  /**
   * Bir dersin metinleri için ses durumu: dilde birkaç anadili kaydı (ör. hikâyeler) olması,
   * o dildeki her dersin sesli olduğu anlamına gelmez.
   */
  textsSupport(texts: string[], lang: string): 'recorded' | 'synthetic' | 'tts' | 'none' {
    const sources = texts.map((t) => this.resolve(t, lang)).filter((s): s is AudioSource => s !== null);
    if (!sources.length) return texts.length ? 'none' : this.languageSupport(lang);
    if (sources.some((s) => s.kind === 'tts')) return 'tts';
    return sources.every((s) => s.kind === 'asset' && s.asset.origin === 'recorded') ? 'recorded' : 'synthetic';
  }

  async play(text: string, lang: string, rate = 1): Promise<boolean> {
    this.stop();
    const src = this.resolve(text, lang);
    if (!src) return false;
    if (src.kind === 'tts') {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = src.voice;
      u.lang = src.voice.lang;
      u.rate = rate;
      return new Promise((resolve) => {
        u.onend = () => resolve(true);
        u.onerror = () => resolve(false);
        window.speechSynthesis.speak(u);
      });
    }
    const url = await this.urlFor(src.asset);
    if (!url) return false;
    const audio = new Audio(url);
    audio.playbackRate = rate;
    (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    this.current = audio;
    return new Promise((resolve) => {
      audio.onended = () => resolve(true);
      audio.onerror = () => resolve(false);
      try {
        // Bazı WebView/test ortamlarında play() Promise döndürmez
        const p = audio.play() as Promise<void> | undefined;
        p?.catch(() => resolve(false));
      } catch {
        resolve(false);
      }
    });
  }

  stop() {
    this.current?.pause();
    this.current = undefined;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  private async urlFor(a: ResolvedAudio): Promise<string | undefined> {
    const key = `${a.origin_package}/${a.file}`;
    const cached = this.blobUrls.get(key);
    if (cached) return cached;
    if (a.origin_package === 'builtin') {
      const url = `${import.meta.env.BASE_URL}audio/${a.file}`;
      const platform = detectPlatform();
      if (platform === 'capacitor') {
        // Android'de sesler paket dosyalarında birleşik durur (bkz. packedAudio.ts)
        const blob = await packedAudioBlob(a.file, import.meta.env.BASE_URL);
        if (!blob) return undefined;
        const blobUrl = URL.createObjectURL(blob);
        this.blobUrls.set(key, blobUrl);
        return blobUrl;
      }
      if (platform !== 'tauri') return url;
      // Masaüstünde sesler paketin kaynak klasöründedir ve "zaudio" adresinden okunur
      // (geliştirme modunda ise Vite'ın sunduğu adresten). Linux'ta (WebKitGTK) <audio>
      // özel adresten okuyamadığı için dosya fetch ile alınıp blob adresiyle çalınır.
      for (const candidate of [desktopAudioUrl(a.file), url]) {
        try {
          const res = await fetch(candidate);
          if (!res.ok) continue;
          const blobUrl = URL.createObjectURL(await res.blob());
          this.blobUrls.set(key, blobUrl);
          return blobUrl;
        } catch {
          // sıradaki adresi dene
        }
      }
      return undefined;
    }
    const stored = await db.assets.get(key);
    if (!stored) return undefined;
    const url = URL.createObjectURL(stored.blob);
    this.blobUrls.set(key, url);
    return url;
  }
}
