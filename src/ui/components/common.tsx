import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../state/AppContext';
import { directionOf } from '../../lib/text';
import { useAudioVersion, useLText } from '../hooks';
import type { LText } from '../../content/schema';
import { arabicLetterCount, ckbSentenceCase, ckbToLatin, hasArabicScript } from '../../lib/ckbLatin';
import { isCkb, useCkbEmbed, useCkbScript, type CkbScript } from '../ckbScript';
import { startWavRecording, wavRecordingSupported, type WavRecording } from '../../audio/wavRecorder';

/** Arap harfli kelime dizisi (aralarındaki boşluk ve Arap noktalamasıyla birlikte). */
const CKB_RUN = /([ؠ-ْٮ-ۓە-ۥۮ-ۯۺ-ۿ‌]+(?:[\s،؛؟]+[ؠ-ْٮ-ۓە-ۥۮ-ۯۺ-ۿ‌]+)*[؟]?)/;

const BLOCK_TAGS = new Set(['p', 'div', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figcaption', 'blockquote']);

/** Belirli dildeki metin: doğru `lang`, `dir` ve yazı tipi sınıfıyla.
 *  Soranî: ayara göre Arap harfli yazım önde ve Latin okunuş altta küçük (varsayılan), tersi ya da yalnız biri. */
export function Txt({ text, lang, as: As = 'span', className = '' }: { text: string; lang: string; as?: ElementType; className?: string }) {
  const ckbScript = useCkbScript();
  const ckbEmbed = useCkbEmbed();
  if (isCkb(lang) && ckbScript !== 'arab' && hasArabicScript(text)) {
    return <CkbDual text={text} as={As} className={className} mode={ckbScript} />;
  }
  const dir = directionOf(lang);
  if (ckbEmbed && ckbScript !== 'arab' && dir === 'ltr' && hasArabicScript(text)) {
    // Türkçe/İngilizce … açıklamanın içindeki Soranî parçalar iki yazıyla
    const parts = text.split(CKB_RUN);
    return (
      <As lang={lang === 'und' ? undefined : lang} dir={dir} className={className || undefined}>
        {parts.map((p, i) => (i % 2 === 1
          ? <CkbDual key={i} text={p} mode={ckbScript} />
          : p))}
      </As>
    );
  }
  const script = dir === 'rtl' ? 'script-arab' : '';
  return <As lang={lang === 'und' ? undefined : lang} dir={dir} className={`${script} ${className}`.trim()}>{text}</As>;
}

/** Soranî iki yazıyla: biri önde, öteki altta küçük (satır içinde ruby ile).
 *  arabLatin: Arap harfli asıl yazım önde, Latin okunuş altta; both: Latin önde, Arap harfli altta. */
export function CkbDual({ text, as: As = 'span', className = '', mode = 'arabLatin' }: { text: string; as?: ElementType; className?: string; mode?: Exclude<CkbScript, 'arab'> }) {
  const latin = ckbSentenceCase(ckbToLatin(text));
  // Hiçbir kelime çevrilmediyse (tamamı Arapça/Farsça alıntı) metni bir kez, olduğu gibi göster
  if (arabicLetterCount(latin) === arabicLetterCount(text)) {
    return <As lang="ar" dir="rtl" className={`script-arab ${className}`.trim()}>{text}</As>;
  }
  if (mode === 'latin') return <As lang="ckb-Latn" dir="ltr" className={className} title={text}>{latin}</As>;
  // Uzun metin (cümle) ruby içinde satır kıramıyor, dar ekranda ya da büyük yazıda yana taşıyordu
  // (kullanıcı bildirdi, 2026-11-05): uzun metinler satır içinde de iki ayrı, kırılabilir satır olur.
  const long = text.length > 24 || (text.match(/\s/g)?.length ?? 0) >= 3;
  const block = typeof As === 'string' && BLOCK_TAGS.has(As);
  const stacked = !block && long;
  if (mode === 'arabLatin') {
    if (block) {
      return (
        <As lang="ckb" dir="rtl" className={`ckb-dual-block script-arab ${className}`.trim()}>
          <span className="ckb-arab-main">{text}</span>
          <span className="ckb-latin-sub" lang="ckb-Latn" dir="ltr">{latin}</span>
        </As>
      );
    }
    if (stacked) {
      return (
        <As lang="ckb" dir="rtl" className={`ckb-dual-stack script-arab ${className}`.trim()}>
          <span className="ckb-arab-main">{text}</span>
          <span className="ckb-latin-sub" lang="ckb-Latn" dir="ltr">{latin}</span>
        </As>
      );
    }
    return (
      <As className={`ckb-dual ${className}`.trim()} dir="rtl">
        <ruby className="script-arab" lang="ckb" dir="rtl">{text}<rt lang="ckb-Latn" dir="ltr">{latin}</rt></ruby>
      </As>
    );
  }
  if (stacked) {
    return (
      <As lang="ckb-Latn" dir="ltr" className={`ckb-dual-stack ${className}`.trim()}>
        <span className="ckb-latin">{latin}</span>
        <span className="ckb-arab script-arab" lang="ckb" dir="rtl">{text}</span>
      </As>
    );
  }
  if (block) {
    return (
      <As lang="ckb-Latn" dir="ltr" className={`ckb-dual-block ${className}`.trim()}>
        <span className="ckb-latin">{latin}</span>
        <span className="ckb-arab script-arab" lang="ckb" dir="rtl">{text}</span>
      </As>
    );
  }
  return (
    <As className={`ckb-dual ${className}`.trim()}>
      <ruby lang="ckb-Latn" dir="ltr">{latin}<rt className="script-arab" lang="ckb" dir="rtl">{text}</rt></ruby>
    </As>
  );
}

/** İçerik açıklaması: birincil dil + (ayarlıysa) ek açıklama dili. */
export function LBlock({ value, as: As = 'p', className = '' }: { value: LText | undefined; as?: ElementType; className?: string }) {
  const { resolve } = useLText();
  const r = resolve(value);
  if (!r.text) return null;
  return (
    <>
      <Txt as={As} text={r.text} lang={r.lang} className={className} />
      {r.extra && <Txt as={As} text={r.extra.text} lang={r.extra.lang} className={`${className} extra-lang`} />}
    </>
  );
}

export function AudioButton({ text, lang, label, slowToggle = false, autoPlay = false }: {
  text: string; lang: string; label?: string; slowToggle?: boolean; autoPlay?: boolean;
}) {
  const { t } = useTranslation();
  const { audio } = useApp();
  useAudioVersion();
  const [playing, setPlaying] = useState(false);
  const src = audio.resolve(text, lang);
  const played = useRef(false);

  const play = async (rate = 1) => {
    setPlaying(true);
    await audio.play(text, lang, rate);
    setPlaying(false);
  };

  useEffect(() => {
    if (autoPlay && src && !played.current) { played.current = true; void play(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, !!src]);

  if (!src) {
    return <span className="audio-none" title={t('audio.unavailableHint')}>🔇 <span className="sr-only">{t('audio.unavailable')}</span></span>;
  }
  return (
    <span className="audio-group">
      <button type="button" className={`icon-btn audio-btn ${playing ? 'playing' : ''}`} onClick={() => play()}
        aria-label={label ?? t('audio.play', { text })} title={label ?? t('audio.play', { text })}>
        🔊
      </button>
      {slowToggle && (
        <button type="button" className="icon-btn audio-btn" onClick={() => play(0.7)} aria-label={t('audio.playSlow', { text })} title={t('audio.slow')}>
          🐢
        </button>
      )}
    </span>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="progress-fill" style={{ inlineSize: `${pct}%` }} />
    </div>
  );
}

export function Card({ children, className = '', ...rest }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`card ${className}`} {...rest}>{children}</div>;
}

export function Notice({ kind = 'info', children }: { kind?: 'info' | 'warn' | 'ok' | 'error'; children: ReactNode }) {
  return <div className={`notice notice-${kind}`} role={kind === 'error' ? 'alert' : 'note'}>{children}</div>;
}

/** On-screen keyboard: lets users type letters missing from their physical keyboard. */
export function LetterKeys({ keys, onKey, lang }: { keys: string[]; onKey: (k: string) => void; lang: string }) {
  const { t } = useTranslation();
  if (!keys.length) return null;
  return (
    <div className="letter-keys" role="group" aria-label={t('exercise.extraLetters')}>
      {keys.map((k) => (
        <button key={k} type="button" className="key" lang={lang} dir={directionOf(lang)} onClick={() => onKey(k)}>{k}</button>
      ))}
    </div>
  );
}

/**
 * Konuşma kaydı. Ses cihazdan dışarı gönderilmez ve otomatik puan verilmez;
 * öğrenci örnekle kendi kaydını dinleyip karşılaştırır.
 */
export function Recorder() {
  const { t } = useTranslation();
  const [state, setState] = useState<'idle' | 'recording' | 'ready' | 'unsupported' | 'denied' | 'failed'>(
    wavRecordingSupported() ? 'idle' : 'unsupported',
  );
  const [url, setUrl] = useState<string>();
  const rec = useRef<WavRecording | null>(null);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const start = async () => {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState('denied');
      return;
    }
    try {
      rec.current = await startWavRecording(stream);
      setState('recording');
    } catch {
      stream.getTracks().forEach((tr) => tr.stop());
      setState('failed');
    }
  };

  const stop = async () => {
    const r = rec.current;
    rec.current = null;
    if (!r) return;
    try {
      const blob = await r.stop();
      setUrl(URL.createObjectURL(blob));
      setState('ready');
    } catch {
      setState('failed');
    }
  };

  if (state === 'unsupported') return <p className="muted small">{t('speaking.unsupported')}</p>;
  if (state === 'denied' || state === 'failed') {
    // İzin sonradan verilebilir (ör. sistem ayarlarından): yeniden deneme düğmesi kalır
    return (
      <div className="recorder">
        <p className="muted small">{t(state === 'denied' ? 'speaking.denied' : 'speaking.unsupported')}</p>
        <button type="button" className="btn btn-secondary" onClick={start}>🎙️ {t('speaking.record')}</button>
      </div>
    );
  }
  return (
    <div className="recorder">
      {state !== 'recording' ? (
        <button type="button" className="btn btn-secondary" onClick={start}>🎙️ {state === 'ready' ? t('speaking.again') : t('speaking.record')}</button>
      ) : (
        <button type="button" className="btn btn-danger" onClick={stop}>⏹ {t('speaking.stop')}</button>
      )}
      {url && state === 'ready' && <audio controls src={url} aria-label={t('speaking.yourRecording')} />}
    </div>
  );
}
