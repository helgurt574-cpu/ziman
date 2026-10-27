/**
 * Arayüz yerelleştirmesi (i18next). Arayüz dili, öğrencinin ana dilinden ve
 * öğrendiği dilden bağımsız seçilir. Eksik çeviriler İngilizceye, o da
 * yoksa Türkçeye düşer. Ders içerikleri burada değil, içerik paketlerindedir.
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import tr from './locales/tr';
import en from './locales/en';
import kmr from './locales/kmr';
import ckb from './locales/ckb';
import ar from './locales/ar';
import fa from './locales/fa';

export const UI_LANGUAGES = ['tr', 'en', 'kmr', 'ckb', 'ar', 'fa'] as const;
export type UiLanguage = (typeof UI_LANGUAGES)[number];

void i18n.use(initReactI18next).init({
  resources: {
    tr: { translation: tr }, en: { translation: en }, kmr: { translation: kmr },
    ckb: { translation: ckb }, ar: { translation: ar }, fa: { translation: fa },
  },
  lng: 'tr',
  fallbackLng: { default: ['en', 'tr'] },
  interpolation: { escapeValue: false },
  returnNull: false,
});

export function pickInitialUiLanguage(): string {
  const prefs = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : [];
  for (const p of prefs) {
    const base = p.toLowerCase().split('-')[0];
    if (base === 'ku') return p.toLowerCase().includes('arab') || p.toLowerCase().includes('iq') ? 'ckb' : 'kmr';
    if ((UI_LANGUAGES as readonly string[]).includes(base)) return base;
  }
  return 'tr';
}

export function applyUiLanguage(lang: string, dir: 'ltr' | 'rtl') {
  if (i18n.language !== lang) void i18n.changeLanguage(lang);
  const html = document.documentElement;
  html.lang = lang;
  html.dir = dir;
}

export default i18n;
