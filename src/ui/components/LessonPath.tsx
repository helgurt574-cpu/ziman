import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { Course } from '../../content/schema';
import type { ContentBundle } from '../../content/bundle';
import type { MapLesson } from '../pages/progressModel';
import { useLText } from '../hooks';
import { LBlock, Txt } from './common';

/** Yolda düğümlerin sağa-sola kayma deseni (zikzak). */
const OFFSETS = [0, 1, 2, 1, 0, -1, -2, -1];

/**
 * Duolingo tarzı ders yolu: her ünite renkli bir başlık ve zikzak çizen yuvarlak ders düğmeleri.
 * Düğmeler `lesson-link <durum>` sınıfını korur (testler ve erişilebilirlik için); sıradaki ders
 * büyük ve "Başla" balonuyla gösterilir, açılışta ekranın ortasına kaydırılır.
 */
export function LessonPath({ course, bundle, states, current, scrollToCurrent = false, scrollKey }: {
  course: Course; bundle: ContentBundle; states: Map<string, MapLesson>; current?: string; scrollToCurrent?: boolean;
  /** Kaydırma yerinin hangi sayfa için saklanacağı (ana sayfa ve kurs sayfası ayrı) */
  scrollKey?: string;
}) {
  const { t } = useTranslation();
  const { l } = useLText();
  const currentRef = useRef<HTMLAnchorElement>(null);
  // Kaydırma yeri sayfa başına hatırlanır: derse girip dönünce öğrenci kaldığı yerde olur.
  // Kayıt yoksa (uygulama yeni açıldıysa) sıradaki derse kaydırılır.
  useEffect(() => {
    const key = `ziman-path-scroll:${scrollKey ?? course.id}`;
    const saved = sessionStorage.getItem(key);
    if (saved !== null) {
      const y = Number(saved);
      // Yol çizildikten sonra (iki kare) geri yükle
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, y)));
    } else if (scrollToCurrent) {
      currentRef.current?.scrollIntoView?.({ block: 'center' });
    }
    let t: ReturnType<typeof setTimeout> | undefined;
    const save = () => sessionStorage.setItem(key, String(Math.round(window.scrollY)));
    const onScroll = () => { clearTimeout(t); t = setTimeout(save, 150); };
    window.addEventListener('scroll', onScroll, { passive: true });
    // Ayrılırken kaydetmeyiz: o anda yeni sayfa çizilmiş ve kaydırma sıfırlanmış olur
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(t); };
    // Yalnız sayfa açılışında: ilerleme yüklenince "sıradaki ders" değişse de kaydırma sıçramasın
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id, scrollKey]);

  let unitIndex = 0;
  return (
    <ol className="level-list path">
      {course.levels.map((level) => (
        <li key={level.code} className={`level level-${level.status}`}>
          <h2 className="level-heading">
            <span className="level-code">{level.code}</span>{' '}
            {level.status === 'planned' && <span className="tag tag-muted">{t('courses.levelStatus.planned')}</span>}
          </h2>
          {level.units.length === 0 && <p className="muted small">{t('courses.levelEmpty')}</p>}
          {level.units.map((unit) => {
            const color = (unitIndex++ % 6) + 1;
            const done = unit.lessons.filter((r) => states.get(r.id)?.state === 'completed').length;
            return (
              <section key={unit.id} className={`unit path-unit unit-c${color}`} aria-labelledby={`u-${unit.id}`}>
                <header className="unit-banner">
                  <div>
                    <div className="unit-kicker">{level.code} · {t('path.unitProgress', { done, total: unit.lessons.length })}</div>
                    <h3 id={`u-${unit.id}`}><Txt text={l(unit.title)} lang={course.source} /></h3>
                    <LBlock value={unit.description} className="unit-desc" />
                  </div>
                  {unit.icon && <span className="unit-icon" aria-hidden="true">{unit.icon}</span>}
                </header>
                <ol className="lesson-path">
                  {unit.lessons.map((ref, i) => {
                    // Otomatik pratik/tekrar/sınav dersleri kendi simgesiyle; numara yalnız asıl dersleri sayar
                    const kind = /\.p$/.test(ref.id) ? 'practice' : /\.rv$/.test(ref.id) ? 'review' : /\.ck\.l1$/.test(ref.id) ? 'checkpoint' : 'lesson';
                    const num = unit.lessons.slice(0, i + 1).filter((r) => !/\.(p|rv)$|\.ck\.l1$/.test(r.id)).length;
                    const st = states.get(ref.id)!;
                    const lesson = bundle.lessons.get(ref.id);
                    const title = lesson ? l(lesson.title) : l(ref.title);
                    const isCurrent = ref.id === current;
                    // Denenmiş ama geçilmemiş ders: kesikli halka ve en iyi puan
                    const attempted = st.state === 'available' && !!st.progress;
                    const kindIcon = { practice: '💪', review: '🔁', checkpoint: '🏆', lesson: String(num) }[kind];
                    const icon = isCurrent ? '★' : { completed: '✓', available: kindIcon, locked: '🔒', planned: '…' }[st.state];
                    const stateText = t(`courses.lessonState.${st.state}`)
                      + (st.progress ? ` · ${Math.round(st.progress.bestScore * 100)}%` : '')
                      + (st.updated ? ` · ${t('courses.updated')}` : '');
                    const inner = (
                      <>
                        {isCurrent && <span className="path-start" aria-hidden="true">{t('path.start')}</span>}
                        <span className={`node node-${st.state}`} aria-hidden="true">{icon}</span>
                        <Txt className="lesson-title" text={title} lang={course.source} />
                        {attempted && <span className="path-score">%{Math.round(st.progress!.bestScore * 100)}</span>}
                        {st.progress?.relearnAt !== undefined && <span className="path-relearn" aria-hidden="true">🔁</span>}
                        <span className="sr-only">{stateText}</span>
                      </>
                    );
                    const cls = `lesson-link path-node ${st.state} kind-${kind}${isCurrent ? ' current' : ''}${attempted ? ' attempted' : ''}${st.progress?.relearnAt !== undefined ? ' relearn' : ''}`;
                    const style = { '--off': OFFSETS[i % OFFSETS.length] } as React.CSSProperties;
                    return (
                      <li key={ref.id} style={style}>
                        {st.state === 'available' || st.state === 'completed'
                          ? <Link ref={isCurrent ? currentRef : undefined} className={cls} to={`/lesson/${ref.id}`} title={stateText}>{inner}</Link>
                          : <div className={cls} aria-disabled="true" title={stateText}>{inner}</div>}
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </li>
      ))}
    </ol>
  );
}
