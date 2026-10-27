import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp, useActiveCourse } from '../../state/AppContext';
import { files } from '../../platform/platform';
import { foldMarks, splitWords } from '../../lib/text';
import { addWordToReview } from '../../db/repo';
import { Notice, Txt, AudioButton } from '../components/common';
import type { VocabularyEntry } from '../../content/schema';

/** SRT/VTT altyazılarından zaman damgalarını ve numaraları ayıklar. */
export function subtitleToText(raw: string): string {
  return raw
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((line) => !/^WEBVTT/.test(line) && !/^\d+$/.test(line.trim()) && !/-->/.test(line) && !/^NOTE\b/.test(line))
    .map((line) => line.replace(/<[^>]+>/g, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Dil Kütüphanesi — ilk sürüm: kullanıcının kendi TXT/SRT/VTT dosyasını açar,
 * kelimeye dokununca kursun sözlüğünde arar ve tekrar kartına ekler.
 * Dosya cihazdan çıkmaz ve kalıcı olarak saklanmaz.
 */
export function LibraryPage() {
  const { t } = useTranslation();
  const { bundle, profile } = useApp();
  const { course } = useActiveCourse();
  const [doc, setDoc] = useState<{ name: string; text: string }>();
  const [selected, setSelected] = useState<string>();
  const [added, setAdded] = useState<string>();

  const index = useMemo(() => {
    const m = new Map<string, VocabularyEntry>();
    if (!course) return m;
    for (const e of bundle.lexicons.get(course.target)?.values() ?? []) {
      for (const form of [e.lemma, ...e.forms.map((f) => f.form)]) m.set(foldMarks(form.toLocaleLowerCase()), e);
    }
    return m;
  }, [bundle, course]);

  if (!course || !profile) return <Notice kind="info">{t('common.chooseCourse')}</Notice>;
  const open = async () => {
    const f = await files.pick('.txt,.srt,.vtt,text/plain');
    if (!f) return;
    const raw = new TextDecoder().decode(f.bytes).normalize('NFC');
    setDoc({ name: f.name, text: /\.(srt|vtt)$/i.test(f.name) ? subtitleToText(raw) : raw });
    setSelected(undefined);
  };
  const entry = selected ? index.get(foldMarks(selected.toLocaleLowerCase())) : undefined;
  const lang = course.target;

  return (
    <div>
      <h1>{t('areas.library')}</h1>
      <p className="lead">{t('library.intro')}</p>
      <ul className="status-list">
        <li>✅ {t('library.formats.text')}</li>
        <li>⏳ {t('library.formats.planned')}</li>
      </ul>
      <Notice kind="info">{t('library.copyright')}</Notice>
      <button type="button" className="btn btn-primary" onClick={open}>📂 {t('library.open')}</button>
      {doc && (
        <section className="reader card" aria-label={doc.name}>
          <h2 className="small muted">{doc.name}</h2>
          <div className={`reader-text ${bundle.languages.get(lang)?.direction === 'rtl' ? 'script-arab' : ''}`} lang={lang} dir="auto">
            {doc.text.split(/\n/).map((line, li) => (
              <p key={li}>
                {tokenize(line, lang).map((tok, ti) => tok.word
                  ? <button key={ti} type="button" className={`word-tok ${index.has(foldMarks(tok.text.toLocaleLowerCase())) ? 'known' : ''}`} onClick={() => setSelected(tok.text)}>{tok.text}</button>
                  : <span key={ti}>{tok.text}</span>)}
              </p>
            ))}
          </div>
          {selected && (
            <aside className="lookup card" aria-live="polite">
              <Txt as="strong" text={selected} lang={lang} /> <AudioButton text={selected} lang={lang} />
              {entry ? (
                <>
                  <p>{entry.senses.map((s) => (s.glosses[course.source] ?? []).join(', ')).join(' / ')}</p>
                  <button type="button" className="btn btn-small" onClick={async () => { await addWordToReview(profile.id, course.id, entry.id); setAdded(entry.id); }}>
                    {added === entry.id ? `✓ ${t('words.inReview')}` : `＋ ${t('words.addToReview')}`}
                  </button>
                </>
              ) : <p className="muted small">{t('library.notInDictionary')}</p>}
            </aside>
          )}
        </section>
      )}
    </div>
  );
}

function tokenize(line: string, lang: string): { text: string; word: boolean }[] {
  const words = splitWords(line, lang);
  const out: { text: string; word: boolean }[] = [];
  let rest = line;
  for (const w of words) {
    const i = rest.indexOf(w);
    if (i < 0) continue;
    if (i > 0) out.push({ text: rest.slice(0, i), word: false });
    out.push({ text: w, word: true });
    rest = rest.slice(i + w.length);
  }
  if (rest) out.push({ text: rest, word: false });
  return out;
}
