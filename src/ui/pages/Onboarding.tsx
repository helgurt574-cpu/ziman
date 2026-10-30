import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppContext';
import { createProfile, enroll, saveSetting } from '../../db/repo';
import { db } from '../../db/db';
import { applyUiLanguage, pickInitialUiLanguage, UI_LANGUAGES } from '../../i18n';
import { languagePairs, orderedLanguageCodes } from '../../lib/pairs';
import { useLanguageName } from '../hooks';
import { Notice, Txt } from '../components/common';

/**
 * İlk açılış: arayüz dili → ad + ana dil → hedef dil.
 * `mode="add-course"` ile mevcut profile yeni kurs eklemek için de kullanılır.
 */
export function Onboarding({ mode = 'new' }: { mode?: 'new' | 'add-course' }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { bundle, profile, enrollments } = useApp();
  // Dil düğmelerinde kısa öz ad (ör. Soranî: «کوردیی ناوەندی (سۆرانی)» yerine «سۆرانی»), kartlar eşit boyda kalsın
  const shortEndonym = (code: string) => {
    const l = bundle.languages.get(code);
    if (!l) return code;
    const own = l.names?.[code];
    return own && own.length < l.endonym.length ? own : l.endonym;
  };
  const langName = useLanguageName();
  const [step, setStep] = useState(mode === 'new' ? 0 : 2);
  const [uiLang, setUiLang] = useState(() => profile?.uiLang ?? pickInitialUiLanguage());
  const [name, setName] = useState('');
  const [native, setNative] = useState<string | undefined>(profile?.nativeLang);
  const [extra, setExtra] = useState<string>('');
  const codes = orderedLanguageCodes(bundle);
  const pairs = languagePairs(bundle);

  const chooseUi = (code: string) => {
    setUiLang(code);
    applyUiLanguage(code, bundle.languages.get(code)?.direction ?? 'ltr');
  };

  const finish = async (target: string) => {
    let p = profile;
    if (mode === 'new' || !p) {
      p = await createProfile({ name: name.trim() || t('onboarding.defaultName'), nativeLang: native!, uiLang, extraExplanationLang: extra || undefined });
    }
    const pair = pairs.find((x) => x.source === p!.nativeLang && x.target === target)!;
    await enroll(p.id, pair.courseId, pair.course?.version ?? '0.0.0');
    await db.enrollments.update(`${p.id}:${pair.courseId}`, { lastActiveAt: Date.now() });
    await saveSetting('activeProfileId', p.id);
    navigate(`/course/${pair.courseId}`);
  };

  const sourceLang = mode === 'add-course' ? profile?.nativeLang : native;

  return (
    <main id="main" className="onboarding">
      <h1 className="brand">Ziman</h1>
      <p className="lead">{t('onboarding.tagline')}</p>

      {step === 0 && (
        <section aria-labelledby="ob-ui">
          <h2 id="ob-ui">{t('onboarding.uiLanguage')}</h2>
          <div className="lang-grid">
            {UI_LANGUAGES.map((code) => (
              <button key={code} type="button" className={`lang-btn ${uiLang === code ? 'selected' : ''}`} aria-pressed={uiLang === code} onClick={() => chooseUi(code)}>
                <Txt as="div" text={shortEndonym(code)} lang={code} className="lang-endonym" />
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-primary" onClick={() => setStep(1)}>{t('common.continue')} <span className="arrow" aria-hidden="true">→</span></button>
        </section>
      )}

      {step === 1 && (
        <section aria-labelledby="ob-native">
          <label className="field">
            <span>{t('onboarding.name')}</span>
            <input className="text-input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('onboarding.namePlaceholder')} autoComplete="nickname" />
          </label>
          <h2 id="ob-native">{t('onboarding.nativeLanguage')}</h2>
          <p className="muted">{t('onboarding.nativeHint')}</p>
          <div className="lang-grid">
            {codes.map((code) => (
              <button key={code} type="button" className={`lang-btn ${native === code ? 'selected' : ''}`} aria-pressed={native === code} onClick={() => setNative(code)}>
                <Txt as="div" text={shortEndonym(code)} lang={code} className="lang-endonym" />
                <span className="small muted">{langName(code)}</span>
              </button>
            ))}
          </div>
          <label className="field">
            <span>{t('settings.extraExplanation')}</span>
            <select className="text-input" value={extra} onChange={(e) => setExtra(e.target.value)}>
              <option value="">{t('settings.none')}</option>
              {codes.filter((c) => c !== native).map((c) => <option key={c} value={c}>{langName(c)}</option>)}
            </select>
          </label>
          <div className="row gap">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}><span className="arrow" aria-hidden="true">←</span> {t('common.back')}</button>
            <button type="button" className="btn btn-primary" disabled={!native} onClick={() => setStep(2)}>{t('common.continue')} <span className="arrow" aria-hidden="true">→</span></button>
          </div>
        </section>
      )}

      {step === 2 && sourceLang && (
        <section aria-labelledby="ob-target">
          <h2 id="ob-target">{t('onboarding.targetLanguage', { lang: langName(sourceLang) })}</h2>
          <ul className="pair-list">
            {pairs.filter((p) => p.source === sourceLang).map((p) => {
              const enrolled = enrollments.some((e) => e.courseId === p.courseId);
              return (
                <li key={p.courseId}>
                  <button type="button" className="pair-btn card" onClick={() => finish(p.target)}>
                    <Txt as="div" text={shortEndonym(p.target)} lang={p.target} className="lang-endonym" />
                    <span>{langName(p.target)}</span>
                    {p.status === 'available'
                      ? <span className="tag tag-ok">{t('courses.lessonsReady', { count: p.availableLessons })}</span>
                      : <span className="tag tag-muted">{t('courses.planned')}</span>}
                    {enrolled && <span className="tag tag-info">{t('courses.enrolled')}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          <Notice kind="info">{t('onboarding.plannedNote')}</Notice>
          {mode === 'new' && <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}><span className="arrow" aria-hidden="true">←</span> {t('common.back')}</button>}
        </section>
      )}
    </main>
  );
}
