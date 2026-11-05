import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp } from '../../state/AppContext';
import type { CkbScript } from '../ckbScript';
import { db } from '../../db/db';
import { deleteProfile, MAX_FONT_SCALE, MIN_FONT_SCALE, saveSetting, unenroll, updateProfile } from '../../db/repo';
import { exportBackup, parseBackup, restoreBackup } from '../../db/backup';
import { cloneBundle, importPackage, removePackage } from '../../content/packages';
import { bundleToPackage } from '../../content/bundle';
import { addLoadedBuiltinLessons } from '../../content/builtin';
import { files, detectPlatform } from '../../platform/platform';
import { UI_LANGUAGES } from '../../i18n';
import { orderedLanguageCodes } from '../../lib/pairs';
import { useLanguageName } from '../hooks';
import { Notice } from '../components/common';

export function SettingsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { bundle, profile, profiles, enrollments, settings, setSetting, reloadContent, audio, ensureLessons } = useApp();
  const langName = useLanguageName();
  const packages = useLiveQuery(() => db.packages.toArray(), [], []);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'error' | 'warn'; text: string }>();
  const [online, setOnline] = useState(navigator.onLine);
  const [persisted, setPersisted] = useState<boolean>();
  const codes = orderedLanguageCodes(bundle);

  useEffect(() => {
    const on = () => setOnline(navigator.onLine);
    window.addEventListener('online', on); window.addEventListener('offline', on);
    void navigator.storage?.persisted?.().then(setPersisted);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', on); };
  }, []);

  if (!profile) return null;

  const doExport = async () => {
    const data = await exportBackup();
    const r = await files.save(`ziman-yedek-${new Date().toISOString().slice(0, 10)}.json`, new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    if (r !== 'cancelled') setMsg({ kind: 'ok', text: t('settings.backup.exported') });
  };
  const doImport = async () => {
    const f = await files.pick('.json,application/json');
    if (!f) return;
    try {
      const backup = parseBackup(JSON.parse(new TextDecoder().decode(f.bytes)));
      if (!confirm(t('settings.backup.confirmReplace'))) return;
      await restoreBackup(backup, 'replace');
      setMsg({ kind: 'ok', text: t('settings.backup.restored') });
    } catch (e) {
      setMsg({ kind: 'error', text: (e as Error).message });
    }
  };
  const doImportPack = async () => {
    const f = await files.pick('.json,.zip,application/json,application/zip');
    if (!f) return;
    try {
      const r = await importPackage(f.bytes);
      if (r.ok) {
        await reloadContent();
        setMsg({ kind: 'ok', text: t('settings.packages.installed', { id: r.packageId, version: r.version, courses: r.courses.join(', '), assets: r.assetCount }) });
      } else {
        setMsg({ kind: 'error', text: t('settings.packages.invalid') + ' ' + r.issues.filter((i) => i.severity === 'error').slice(0, 5).map((i) => `${i.where}: ${i.message}`).join(' | ') });
      }
    } catch (e) {
      setMsg({ kind: 'error', text: (e as Error).message });
    }
  };
  const exportCoursePack = async (courseId: string) => {
    const course = bundle.courses.get(courseId);
    if (!course) return;
    await ensureLessons(courseId);
    const pkg = bundleToPackage(addLoadedBuiltinLessons(cloneBundle(bundle), courseId), { id: `pack.${courseId}`, version: course.version, title: course.title, courseIds: [courseId] });
    await files.save(`${courseId}.ziman.json`, new Blob([JSON.stringify(pkg)], { type: 'application/json' }));
  };
  const requestPersist = async () => setPersisted(await navigator.storage?.persist?.());

  return (
    <div className="settings">
      <h1>{t('areas.settings')}</h1>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}

      <section className="card" aria-labelledby="s-profile">
        <h2 id="s-profile">{t('settings.profile')}</h2>
        <label className="field"><span>{t('onboarding.name')}</span>
          <input className="text-input" defaultValue={profile.name} onBlur={(e) => updateProfile(profile.id, { name: e.target.value.trim() || profile.name })} />
        </label>
        <label className="field"><span>{t('settings.uiLanguage')}</span>
          <select className="text-input" value={profile.uiLang} onChange={(e) => updateProfile(profile.id, { uiLang: e.target.value })}>
            {UI_LANGUAGES.map((c) => <option key={c} value={c}>{bundle.languages.get(c)?.endonym ?? c}</option>)}
          </select>
        </label>
        <label className="field"><span>{t('settings.nativeLanguage')}</span>
          <select className="text-input" value={profile.nativeLang} onChange={(e) => updateProfile(profile.id, { nativeLang: e.target.value })}>
            {codes.map((c) => <option key={c} value={c}>{langName(c)}</option>)}
          </select>
        </label>
        <label className="field"><span>{t('settings.extraExplanation')}</span>
          <select className="text-input" value={profile.extraExplanationLang ?? ''} onChange={(e) => updateProfile(profile.id, { extraExplanationLang: e.target.value || undefined })}>
            <option value="">{t('settings.none')}</option>
            {codes.map((c) => <option key={c} value={c}>{langName(c)}</option>)}
          </select>
        </label>
      </section>

      <section className="card" aria-labelledby="s-courses">
        <h2 id="s-courses">{t('settings.myCourses')}</h2>
        <ul className="plain-list">
          {enrollments.map((e) => {
            const [s, tg] = e.courseId.split('-');
            return (
              <li key={e.id} className="row gap wrap">
                <Link to={`/course/${e.courseId}`}>{langName(s)} <span className="arrow" aria-hidden="true">→</span> {langName(tg)}</Link>
                {!bundle.courses.has(e.courseId) && <span className="tag tag-muted">{t('courses.planned')}</span>}
                <button type="button" className="btn btn-small btn-ghost" onClick={() => confirm(t('settings.confirmUnenroll')) && unenroll(profile.id, e.courseId)}>{t('settings.unenroll')}</button>
              </li>
            );
          })}
        </ul>
        <Link className="btn btn-secondary" to="/add-course">＋ {t('settings.addCourse')}</Link>
      </section>

      <section className="card" aria-labelledby="s-profiles">
        <h2 id="s-profiles">{t('settings.profiles')}</h2>
        <ul className="plain-list">
          {profiles.map((p) => (
            <li key={p.id} className="row gap wrap">
              <span>{p.name}{p.id === profile.id && ` (${t('settings.active')})`}</span>
              {p.id !== profile.id && <button type="button" className="btn btn-small" onClick={() => setSetting('activeProfileId', p.id)}>{t('settings.switch')}</button>}
              {profiles.length > 1 && (
                <button type="button" className="btn btn-small btn-danger" onClick={async () => {
                  if (!confirm(t('settings.confirmDeleteProfile', { name: p.name }))) return;
                  await deleteProfile(p.id);
                  if (p.id === profile.id) await saveSetting('activeProfileId', profiles.find((x) => x.id !== p.id)!.id);
                  window.location.reload();
                }}>{t('common.delete')}</button>
              )}
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/welcome')}>＋ {t('settings.newProfile')}</button>
      </section>

      <section className="card" aria-labelledby="s-look">
        <h2 id="s-look">{t('settings.appearance')}</h2>
        <label className="field"><span>{t('settings.theme')}</span>
          <select className="text-input" value={settings.theme} onChange={(e) => setSetting('theme', e.target.value as 'system')}>
            {(['system', 'light', 'dark'] as const).map((x) => <option key={x} value={x}>{t(`settings.themes.${x}`)}</option>)}
          </select>
        </label>
        <label className="field"><span>{t('settings.fontSize')}: {Math.round(settings.fontScale * 100)}%</span>
          <input type="range" min={MIN_FONT_SCALE} max={MAX_FONT_SCALE} step={0.05} value={settings.fontScale} onChange={(e) => setSetting('fontScale', Number(e.target.value))} />
        </label>
        <label className="check"><input type="checkbox" checked={settings.reduceMotion} onChange={(e) => setSetting('reduceMotion', e.target.checked)} /> {t('settings.reduceMotion')}</label>
        <label className="field"><span>{t('settings.ckbScript.label')}</span>
          <select className="text-input" value={settings.ckbScript} onChange={(e) => setSetting('ckbScript', e.target.value as CkbScript)}>
            {(['arabLatin', 'both', 'latin', 'arab'] as const).map((x) => <option key={x} value={x}>{t(`settings.ckbScript.${x}`)}</option>)}
          </select>
        </label>
        <p className="small muted">{t('settings.ckbScript.help')}</p>
      </section>

      <section className="card" aria-labelledby="s-game">
        <h2 id="s-game">{t('settings.motivation')}</h2>
        <label className="check"><input type="checkbox" checked={settings.gamification} onChange={(e) => setSetting('gamification', e.target.checked)} /> {t('settings.gamification')}</label>
        <label className="check"><input type="checkbox" checked={settings.streaks} onChange={(e) => setSetting('streaks', e.target.checked)} /> {t('settings.streaks')}</label>
        <label className="field"><span>{t('settings.dailyGoal')}</span>
          <input type="number" className="text-input" min={5} max={200} value={settings.dailyGoal} onChange={(e) => setSetting('dailyGoal', Math.max(5, Number(e.target.value) || 20))} />
        </label>
        <p className="small muted">{t('settings.noNotifications')}</p>
      </section>

      <section className="card" aria-labelledby="s-review-mode">
        <h2 id="s-review-mode">{t('settings.reviewMode.title')}</h2>
        <label className="check"><input type="checkbox" checked={settings.unlockAll} onChange={(e) => setSetting('unlockAll', e.target.checked)} /> {t('settings.reviewMode.unlockAll')}</label>
        <p className="small muted">{t('settings.reviewMode.help')}</p>
      </section>

      <section className="card" aria-labelledby="s-audio">
        <h2 id="s-audio">{t('settings.audio')}</h2>
        <label className="check"><input type="checkbox" checked={settings.syntheticAudio} onChange={(e) => setSetting('syntheticAudio', e.target.checked)} /> {t('settings.syntheticAudio')}</label>
        <ul className="plain-list small">
          {codes.map((c) => <li key={c}>{langName(c)}: {t(`settings.audioSupport.${audio.languageSupport(c)}`)}</li>)}
        </ul>
        <p className="small muted">{t('settings.micPrivacy')}</p>
        {detectPlatform() === 'web' && <OfflineAudio />}
      </section>

      <section className="card" aria-labelledby="s-data">
        <h2 id="s-data">{t('settings.backup.title')}</h2>
        <p className="small muted">{t('settings.backup.help')}</p>
        <div className="row gap wrap">
          <button type="button" className="btn btn-secondary" onClick={doExport}>⬇ {t('settings.backup.export')}</button>
          <button type="button" className="btn btn-secondary" onClick={doImport}>⬆ {t('settings.backup.import')}</button>
        </div>
      </section>

      <section className="card" aria-labelledby="s-packs">
        <h2 id="s-packs">{t('settings.packages.title')}</h2>
        <p className="small muted">{t('settings.packages.help')}</p>
        <ul className="plain-list">
          {packages.map((p) => (
            <li key={p.id} className="row gap wrap">
              <span>{p.id} v{p.version}</span>
              <button type="button" className="btn btn-small btn-ghost" onClick={async () => { await removePackage(p.id); await reloadContent(); }}>{t('common.delete')}</button>
            </li>
          ))}
        </ul>
        <div className="row gap wrap">
          <button type="button" className="btn btn-secondary" onClick={doImportPack}>⬆ {t('settings.packages.import')}</button>
        </div>
        <h3 className="small">{t('settings.packages.share')}</h3>
        <div className="row gap wrap">
          {[...bundle.courses.keys()].map((id) => <button key={id} type="button" className="btn btn-small btn-ghost" onClick={() => exportCoursePack(id)}>⬇ {id}</button>)}
        </div>
      </section>

      <section className="card" aria-labelledby="s-offline">
        <h2 id="s-offline">{t('settings.offline.title')}</h2>
        <ul className="plain-list">
          <li>{t('settings.offline.network')}: {online ? t('settings.offline.online') : t('settings.offline.offline')}</li>
          <li>{t('settings.offline.platform')}: {detectPlatform()}</li>
          <li>{t('settings.offline.storage')}: {persisted === undefined ? '?' : persisted ? t('settings.offline.persisted') : t('settings.offline.notPersisted')}
            {persisted === false && <button type="button" className="btn btn-small btn-ghost" onClick={requestPersist}>{t('settings.offline.request')}</button>}
          </li>
        </ul>
        <p className="small muted">{t('settings.offline.help')}</p>
      </section>

      <section className="card" aria-labelledby="s-about">
        <h2 id="s-about">{t('settings.about')}</h2>
        <p className="small">{t('settings.aboutText')}</p>
        <p className="small">{t('settings.audioNote')}</p>
        <ul className="plain-list small">
          {[...bundle.licenses.values()].map((l) => <li key={l.id}>{l.spdx} — {l.name}</li>)}
        </ul>
      </section>
    </div>
  );
}

/** Web/PWA'da sesler çalındıkça önbelleğe girer; buradan hepsi tek seferde indirilebilir. */
function OfflineAudio() {
  const { t } = useTranslation();
  const { bundle } = useApp();
  const [state, setState] = useState<{ done: number; total: number; running: boolean; failed: number }>();
  const urls = [...bundle.audio.values()].flatMap((m) => [...m.values()])
    .filter((a) => a.origin_package === 'builtin')
    .map((a) => `${import.meta.env.BASE_URL}audio/${a.file}`);
  const unique = [...new Set(urls)];
  useEffect(() => {
    if (!('caches' in window)) return;
    caches.open('ziman-audio').then(async (c) => {
      const keys = new Set((await c.keys()).map((r) => new URL(r.url).pathname));
      const done = unique.filter((u) => keys.has(new URL(u, location.href).pathname)).length;
      setState({ done, total: unique.length, running: false, failed: 0 });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unique.length]);
  if (!('caches' in window) || !state) return null;
  const download = async () => {
    const c = await caches.open('ziman-audio');
    const have = new Set((await c.keys()).map((r) => new URL(r.url).pathname));
    const todo = unique.filter((u) => !have.has(new URL(u, location.href).pathname));
    let done = state.done, failed = 0;
    setState({ ...state, running: true });
    for (let i = 0; i < todo.length; i += 8) {
      await Promise.all(todo.slice(i, i + 8).map(async (u) => {
        try { await c.add(u); done++; } catch { failed++; }
      }));
      setState({ done, total: unique.length, running: true, failed });
    }
    setState({ done, total: unique.length, running: false, failed });
  };
  return (
    <div className="offline-audio">
      <p className="small">{t('settings.offlineAudio.status', { done: state.done, total: state.total })}</p>
      {state.failed > 0 && <p className="small muted">{t('settings.offlineAudio.failed', { count: state.failed })}</p>}
      <button type="button" className="btn btn-secondary btn-small" disabled={state.running || state.done >= state.total} onClick={download}>
        {state.running ? t('settings.offlineAudio.running') : t('settings.offlineAudio.download')}
      </button>
    </div>
  );
}
