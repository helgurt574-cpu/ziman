import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../../state/AppContext';
import { directionOf } from '../../lib/text';
import { useAudioVersion, useLText } from '../hooks';
import type { LText, ReviewStatus } from '../../content/schema';
import { arabicLetterCount, ckbSentenceCase, ckbToLatin, hasArabicScript } from '../../lib/ckbLatin';
import { isCkb, useCkbEmbed, useCkbScript } from '../ckbScript';

/** Arap harfli kelime dizisi (aralarındaki boşluk ve Arap noktalamasıyla birlikte). */
const CKB_RUN = /([ؠ-ْٮ-ۓە-ۥۮ-ۯۺ-ۿ‌]+(?:[\s،؛؟]+[ؠ-ْٮ-ۓە-ۥۮ-ۯۺ-ۿ‌]+)*[؟]?)/;

const BLOCK_TAGS = new Set(['p', 'div', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figcaption', 'blockquote']);

/** Belirli dildeki metin: doğru `lang`, `dir` ve yazı tipi sınıfıyla.
 *  Soranî: ayara göre Latin harfle öne, Arap harfli yazım altta küçük (ya da yalnız biri). */
export function Txt({ text, lang, as: As = 'span', className = '' }: { text: string; lang: string; as?: ElementType; className?: string }) {
  const ckbScript = useCkbScript();
  const ckbEmbed = useCkbEmbed();
  if (isCkb(lang) && ckbScript !== 'arab' && hasArabicScript(text)) {
    return <CkbDual text={text} as={As} className={className} latinOnly={ckbScript === 'latin'} />;
  }
  const dir = directionOf(lang);
  if (ckbEmbed && ckbScript !== 'arab' && dir === 'ltr' && hasArabicScript(text)) {
    // Türkçe/İngilizce … açıklamanın içindeki Soranî parçalar: Latin üstte, Arap harfli altta
    const parts = text.split(CKB_RUN);
    return (
      <As lang={lang === 'und' ? undefined : lang} dir={dir} className={className || undefined}>
        {parts.map((p, i) => (i % 2 === 1
          ? <CkbDual key={i} text={p} latinOnly={ckbScript === 'latin'} />
          : p))}
      </As>
    );
  }
  const script = dir === 'rtl' ? 'script-arab' : '';
  return <As lang={lang === 'und' ? undefined : lang} dir={dir} className={`${script} ${className}`.trim()}>{text}</As>;
}

/** Soranî: Latin harfli yazım üstte; Arap harfli asıl yazım altta küçük (satır içinde ruby ile). */
export function CkbDual({ text, as: As = 'span', className = '', latinOnly = false }: { text: string; as?: ElementType; className?: string; latinOnly?: boolean }) {
  const latin = ckbSentenceCase(ckbToLatin(text));
  // Hiçbir kelime çevrilmediyse (tamamı Arapça/Farsça alıntı) metni bir kez, olduğu gibi göster
  if (arabicLetterCount(latin) === arabicLetterCount(text)) {
    return <As lang="ar" dir="rtl" className={`script-arab ${className}`.trim()}>{text}</As>;
  }
  if (latinOnly) return <As lang="ckb-Latn" dir="ltr" className={className} title={text}>{latin}</As>;
  if (typeof As === 'string' && BLOCK_TAGS.has(As)) {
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

export function AudioButton({ text, lang, label, slowToggle = false, autoPlay = false, showOrigin = false }: {
  text: string; lang: string; label?: string; slowToggle?: boolean; autoPlay?: boolean;
  /** "yapay ses" etiketini göster (kalabalık listelerde kapalı tutulur; bilgi title'da her zaman var) */
  showOrigin?: boolean;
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
  const synthetic = src.kind === 'tts' || src.asset.origin === 'synthetic';
  return (
    <span className="audio-group">
      <button type="button" className={`icon-btn audio-btn ${playing ? 'playing' : ''}`} onClick={() => play()}
        aria-label={label ?? t('audio.play', { text })} title={synthetic ? t('audio.syntheticHint') : t('audio.recorded')}>
        🔊
      </button>
      {slowToggle && (
        <button type="button" className="icon-btn audio-btn" onClick={() => play(0.7)} aria-label={t('audio.playSlow', { text })} title={t('audio.slow')}>
          🐢
        </button>
      )}
 {synthetic && showOrigin && <span className="tag tag-synthetic" title={t('audio.syntheticHint')}>{t('audio.synthetic')}</span>}
    </span>
  );
}

const STATUS_CLASS: Record<ReviewStatus, string> = {
  draft: 'tag-warn', needs_native_review: 'tag-warn', native_reviewed: 'tag-info', expert_verified: 'tag-ok',
};

export function ReviewBadge({ status }: { status: ReviewStatus }) {
  const { t } = useTranslation();
  return <span className={`tag ${STATUS_CLASS[status]}`} title={t(`review.${status}.hint`)}>{t(`review.${status}.label`)}</span>;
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
  const [state, setState] = useState<'idle' | 'recording' | 'ready' | 'unsupported' | 'denied'>(
    typeof MediaRecorder === 'undefined' || !navigator.mediaDevices?.getUserMedia ? 'unsupported' : 'idle',
  );
  const [url, setUrl] = useState<string>();
  const rec = useRef<MediaRecorder | null>(null);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const r = new MediaRecorder(stream);
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
        setState('ready');
      };
      rec.current = r;
      r.start();
      setState('recording');
    } catch {
      setState('denied');
    }
  };

  if (state === 'unsupported') return <p className="muted small">{t('speaking.unsupported')}</p>;
  if (state === 'denied') return <p className="muted small">{t('speaking.denied')}</p>;
  return (
    <div className="recorder">
      {state !== 'recording' ? (
        <button type="button" className="btn btn-secondary" onClick={start}>🎙️ {state === 'ready' ? t('speaking.again') : t('speaking.record')}</button>
      ) : (
        <button type="button" className="btn btn-danger" onClick={() => rec.current?.stop()}>⏹ {t('speaking.stop')}</button>
      )}
      {url && state === 'ready' && <audio controls src={url} aria-label={t('speaking.yourRecording')} />}
    </div>
  );
}
