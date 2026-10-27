import { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import { useApp, useActiveCourse } from '../state/AppContext';
import type { LText } from '../content/schema';

/**
 * Görüntülenen içeriğin açıklama dili. Ders ve kurs sayfaları kendi kursunun
 * kaynak dilini sağlar; böylece aktif kurs farklı olsa bile doğru dil seçilir.
 */
export const ExplanationLang = createContext<string | undefined>(undefined);

/**
 * Yerelleştirilmiş içerik metnini (LText) çözer. Sıra: kursun açıklama dili
 * (öğrencinin ana dili) → arayüz dili → İngilizce → mevcut ilk dil.
 */
export function useLText(preferred?: string) {
  const { profile } = useApp();
  const { course } = useActiveCourse();
  const contextual = useContext(ExplanationLang);
  const primary = preferred ?? contextual ?? course?.source ?? profile?.nativeLang ?? 'tr';
  const ui = profile?.uiLang;
  const extra = profile?.extraExplanationLang;
  const resolve = useCallback(
    (t: LText | undefined): { text: string; lang: string; extra?: { text: string; lang: string } } => {
      if (!t) return { text: '', lang: primary };
      const chain = [primary, ui, 'en', ...Object.keys(t)].filter(Boolean) as string[];
      const lang = chain.find((c) => t[c]) ?? primary;
      const out: { text: string; lang: string; extra?: { text: string; lang: string } } = { text: t[lang] ?? '', lang };
      if (extra && extra !== lang && t[extra]) out.extra = { text: t[extra], lang: extra };
      return out;
    },
    [primary, ui, extra],
  );
  const l = useCallback((t: LText | undefined) => resolve(t).text, [resolve]);
  return { l, resolve, primary };
}

/** Ses servisindeki değişikliklere (ses listesi yüklendi, ayar değişti) abone olur. */
export function useAudioVersion() {
  const { audio } = useApp();
  return useSyncExternalStore(
    useCallback((cb: () => void) => audio.subscribe(cb), [audio]),
    () => audio.getVersion(),
  );
}

export function useLanguageName() {
  const { bundle, profile } = useApp();
  return useCallback(
    (code: string) => {
      const names = bundle.languages.get(code)?.names;
      return names?.[profile?.uiLang ?? 'tr'] ?? names?.en ?? code;
    },
    [bundle, profile?.uiLang],
  );
}
