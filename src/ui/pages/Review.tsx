import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp, useActiveCourse } from '../../state/AppContext';
import { db, type ReviewCard } from '../../db/db';
import { gradeCard } from '../../db/repo';
import { sm2, type Grade } from '../../lib/srs';
import { AudioButton, Notice, Txt } from '../components/common';
import { files } from '../../platform/platform';
import { cardsToCsv, cardsFromCsv } from './reviewIo';

const GRADES: Grade[] = ['again', 'hard', 'good', 'easy'];

export function ReviewPage() {
  const { t } = useTranslation();
  const { bundle, profile } = useApp();
  const { course, target } = useActiveCourse();
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const [msg, setMsg] = useState<string>();
  const now = Date.now();
  const all = useLiveQuery(
    () => (profile && course ? db.reviewCards.where('[profileId+courseId]').equals([profile.id, course.id]).toArray() : Promise.resolve([] as ReviewCard[])),
    [profile?.id, course?.id], [] as ReviewCard[],
  );
  if (!course || !target || !profile) return <Notice kind="info">{t('common.chooseCourse')}</Notice>;
  const due = all.filter((c) => c.due <= now).sort((a, b) => a.due - b.due);
  const card = due[0];

  const face = (c: ReviewCard) => {
    if (c.kind === 'custom') return { front: c.front ?? '', back: c.back ?? '', audio: c.front ?? '' };
    if (c.kind === 'letter') {
      const ch = target.alphabet.find((x) => x.id === c.refId);
      return { front: ch ? (ch.upper ? `${ch.upper} ${ch.glyph}` : ch.glyph) : c.refId, back: ch ? `${ch.name} · /${ch.ipa}/${ch.translit ? ` · ${ch.translit}` : ''}` : '', audio: ch?.spoken ?? ch?.name ?? '' };
    }
    const e = bundle.lexicons.get(course.target)?.get(c.refId);
    const gloss = e?.senses.map((s) => (s.glosses[course.source] ?? Object.values(s.glosses)[0] ?? []).join(', ')).join(' / ') ?? '';
    return { front: `${e?.image ? e.image + ' ' : ''}${e?.lemma ?? c.refId}`, back: gloss, audio: e?.lemma ?? '' };
  };

  const grade = async (g: Grade) => {
    await gradeCard(card, g);
    await db.attempts.add({
      profileId: profile.id, courseId: course.id, lessonId: 'review', exerciseId: card.id, skill: 'retention',
      correct: g !== 'again', firstTry: true, answer: g, at: Date.now(),
    });
    setRevealed(false);
    setDone((d) => d + 1);
  };

  const preview = (g: Grade) => {
    const next = sm2.review(card, g, now);
    const mins = Math.round((next.due - now) / 60000);
    return mins < 60 ? t('review.inMinutes', { count: mins }) : t('review.inDays', { count: Math.round(mins / 1440) });
  };

  const exportCsv = () => files.save(`ziman-cards-${course.id}.csv`, new Blob([cardsToCsv(all, face)], { type: 'text/csv;charset=utf-8' }));
  const exportJson = () => files.save(`ziman-cards-${course.id}.json`, new Blob([JSON.stringify(all, null, 1)], { type: 'application/json' }));
  const importCsv = async () => {
    const f = await files.pick('.csv,text/csv');
    if (!f) return;
    const rows = cardsFromCsv(new TextDecoder().decode(f.bytes));
    let added = 0;
    for (const r of rows) {
      const id = `${profile.id}:${course.id}:custom:${r.front}`;
      if (await db.reviewCards.get(id)) continue;
      await db.reviewCards.add({ id, profileId: profile.id, courseId: course.id, kind: 'custom', refId: r.front, front: r.front, back: r.back, createdAt: Date.now(), scheduler: sm2.id, ...sm2.initial(Date.now()) });
      added++;
    }
    setMsg(t('review.imported', { count: added }));
  };

  const f = card ? face(card) : undefined;
  const nextDue = all.filter((c) => c.due > now).sort((a, b) => a.due - b.due)[0];
  return (
    <div>
      <h1>{t('areas.review')}</h1>
      <p className="muted">{t('review.summary', { due: due.length, total: all.length, done })}</p>
      {card && f ? (
        <section className="flashcard card" aria-live="polite">
          <div className="flash-front">
            <Txt text={f.front} lang={card.kind === 'custom' ? 'und' : course.target} className="flash-text" />
            {f.audio && card.kind !== 'custom' && <AudioButton text={f.audio} lang={course.target} />}
          </div>
          {revealed ? (
            <>
              <div className="flash-back"><Txt text={f.back} lang={card.kind === 'letter' ? 'und' : course.source} /></div>
              <div className="grade-row" role="group" aria-label={t('review.howWell')}>
                {GRADES.map((g) => (
                  <button key={g} type="button" className={`btn grade grade-${g}`} onClick={() => grade(g)}>
                    {t(`review.grades.${g}`)}<span className="small">{preview(g)}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setRevealed(true)} autoFocus>{t('review.show')}</button>
          )}
        </section>
      ) : (
        <Notice kind="ok">
          {all.length === 0 ? t('review.empty') : t('review.allDone')}
          {nextDue && ` ${t('review.next', { date: new Date(nextDue.due).toLocaleString() })}`}
        </Notice>
      )}
      <details className="card">
        <summary>{t('review.importExport')}</summary>
        <p className="small muted">{t('review.ioHelp')}</p>
        <div className="row gap wrap">
          <button type="button" className="btn btn-secondary" onClick={exportCsv} disabled={!all.length}>CSV ↓</button>
          <button type="button" className="btn btn-secondary" onClick={exportJson} disabled={!all.length}>JSON ↓</button>
          <button type="button" className="btn btn-secondary" onClick={importCsv}>CSV ↑</button>
        </div>
        {msg && <p role="status">{msg}</p>}
        <p className="small muted">{t('review.ankiNote')}</p>
      </details>
    </div>
  );
}
