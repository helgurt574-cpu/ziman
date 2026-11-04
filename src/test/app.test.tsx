/**
 * Uygulamanın tamamıyla bileşen testleri (jsdom + fake-indexeddb).
 * Kabul kriterleri: 6, 7, 8, 9, 10 ve temel erişilebilirlik.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import axe from 'axe-core';
import App from '../App';
import { ZimanDB, db, useDatabase } from '../db/db';
import { createProfile, enroll, saveSetting } from '../db/repo';
import { loadAllBuiltinLessons, setPracticeExpansion } from '../content/builtin';
import { expandPracticeLessons } from '../content/practice';
import { playLesson } from './lessonBot';

// Otomatik pratik dersleri bütün kurslarda birden üretilirse test işçisi bellek sınırını aşıyor:
// yalnız üç kursta üretilir (aşağıdaki "bütün dersler" testi bunlardan örnek oynatır).
setPracticeExpansion(false);
const { bundle } = await loadAllBuiltinLessons();
for (const id of ['tr-kmr', 'tr-ckb', 'ar-en']) expandPracticeLessons(bundle, id);
beforeEach(async () => {
  // Tek veri tabanı, her testten önce boşaltılır (örnek değiştirmek arka plandaki
  // canlı sorguları eski bağlantıda bırakıyordu)
  if (!db.isOpen()) { useDatabase(new ZimanDB('ziman-app')); await db.open(); }
  await Promise.all(db.tables.map((t) => t.clear()));
  window.location.hash = '';
});
afterEach(async () => {
  cleanup();
  await new Promise((r) => setTimeout(r, 20));
});

async function startWith(native: string, uiLang: string, courseId: string, hash: string) {
  const p = await createProfile({ name: 'Deneme', nativeLang: native, uiLang });
  await enroll(p.id, courseId, '0.1.0');
  window.location.hash = hash;
  const view = render(<App />);
  return { p, view };
}

async function a11y(container: HTMLElement) {
  const res = await axe.run(container, {
    // jsdom renk hesaplayamaz; kontrast Playwright e2e'de denetlenir
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  return res.violations.map((v) => `${v.id}: ${v.nodes.map((x) => x.target.join(' ')).join(', ')}`);
}

describe('ders akışı', () => {
  it('Türkçe açıklamalı Kurmancî dersi tamamlanır; yanlış cevabın nedeni gösterilir; ilerleme kaydedilir', async () => {
    const lesson = bundle.lessons.get('tr-kmr.a0.u1.l1')!;
    const { p, view } = await startWith('tr', 'tr', 'tr-kmr', `#/lesson/${lesson.id}`);
    await screen.findByRole('heading', { name: 'İlk Harfler' });

    const feedback: Record<string, string> = {};
    const results = await playLesson(view.container, lesson, {
      wrongFirst: ['l1.a.bira'],
      onFeedback: (id, text) => { feedback[id] ??= text; },
    });

    // Kriter 9: yanlış cevaptan sonra gerekçe
    expect(feedback['l1.a.bira']).toContain('Doğru değil');
    expect(feedback['l1.a.bira']).toContain('Sahte eş');
    expect(feedback['l1.a.bira']).toContain('erkek kardeş');

    // Kriter 6: ders tamamlanır (5 değerlendirme sorusundan 4'ü ilk denemede doğru = %80)
    expect(results.textContent).toContain('Dersi geçtin');
    expect(results.textContent).toContain('80%');

    // Kriter 10: kalıcı kayıt
    await waitFor(async () => expect(await db.lessonProgress.get(`${p.id}:${lesson.id}`)).toMatchObject({ status: 'completed', bestScore: 0.8 }));
    expect(await db.reviewCards.where('profileId').equals(p.id).count()).toBe(lesson.targetWords.length + lesson.targetLetters.length);
    const wrong = await db.attempts.where('profileId').equals(p.id).filter((a) => a.exerciseId === 'l1.a.bira').toArray();
    expect(wrong.map((a) => [a.correct, a.firstTry])).toEqual([[false, true], [true, false]]);
  }, 30_000);

  it('Kurmancî açıklamalı Türkçe dersi tamamlanır', async () => {
    const lesson = bundle.lessons.get('kmr-tr.a0.u1.l1')!;
    const { p, view } = await startWith('kmr', 'kmr', 'kmr-tr', `#/lesson/${lesson.id}`);
    await screen.findByRole('heading', { name: lesson.title.kmr });
    expect(view.container.textContent).toContain('Naskirina çar tîpên tirkî');
    const results = await playLesson(view.container, lesson);
    expect(results.textContent).toContain('100%');
    await waitFor(async () => expect(await db.lessonProgress.get(`${p.id}:${lesson.id}`)).toMatchObject({ status: 'completed' }));
  }, 30_000);

  it('Arapça açıklamalı İngilizce dersi sağdan sola açıklamalarla görüntülenir', async () => {
    const lesson = bundle.lessons.get('ar-en.a0.u1.l1')!;
    const { view } = await startWith('ar', 'ar', 'ar-en', `#/lesson/${lesson.id}`);
    const h = await screen.findByRole('heading', { level: 1 });
    expect(h).toHaveAttribute('lang', 'ar');
    expect(h).toHaveAttribute('dir', 'rtl');
    // Belge yönü bir effect içinde ayarlanır; yük altında başlıktan sonra gelebilir
    await waitFor(() => expect(document.documentElement.dir).toBe('rtl'), { timeout: 5_000 });
    expect(view.container.textContent).toContain('فهم اتجاه الكتابة الإنجليزية');
    expect(await a11y(view.container)).toEqual([]);
  }, 30_000);

  it('sayfalar arasında serbestçe atlanır; cevapsız geçilen değerlendirme soruları yanlış sayılır', async () => {
    const lesson = bundle.lessons.get('tr-kmr.a0.u1.l1')!;
    const { p, view } = await startWith('tr', 'tr', 'tr-kmr', `#/lesson/${lesson.id}`);
    await screen.findByRole('heading', { name: 'İlk Harfler' }, { timeout: 5_000 });
    const select = screen.getByRole('combobox', { name: 'Sayfaya git' }) as HTMLSelectElement;
    expect(select.options.length).toBeGreaterThan(10);
    // 10 sayfa ileri, sonra en sona
    fireEvent.change(select, { target: { value: '10' } });
    expect(select.value).toBe('10');
    fireEvent.change(select, { target: { value: String(select.options.length - 1) } });
    // Paralel yük altında varsayılan 1 sn bekleme yetmeyebiliyor
    fireEvent.click(await screen.findByRole('button', { name: 'Dersi bitir' }, { timeout: 5_000 }));
    await waitFor(() => expect(view.container.querySelector('.results')).not.toBeNull(), { timeout: 5_000 });
    const results = view.container.querySelector('.results')!;
    expect(results.textContent).toContain('0%');
    expect(results.textContent).toContain('cevaplanmadan geçildi');
    await waitFor(async () => expect((await db.lessonProgress.get(`${p.id}:${lesson.id}`))?.bestScore).toBe(0), { timeout: 5_000 });
  }, 30_000);

  // Her dilin artık bir yapay sesi var; ses yokluğu, yapay ses kapatılınca anadili kaydı olmayan derste sınanır
  it('yapay ses kapalıyken anadili kaydı olmayan derste dinleme dürüstçe atlanır ve puana sayılmaz', async () => {
    await saveSetting('syntheticAudio', false);
    const lesson = bundle.lessons.get('tr-ar.a0.u2.l1')!;
    const { view } = await startWith('tr', 'tr', 'tr-ar', `#/lesson/${lesson.id}`);
    await screen.findByRole('heading', { level: 1 });
    expect(view.container.textContent).toContain('Arapça (Modern Standart) için cihazında doğrulanmış ses yok');
    const feedback: string[] = [];
    const results = await playLesson(view.container, lesson, { onFeedback: (_id, t) => feedback.push(t) });
    expect(feedback.some((t) => t.includes('puana sayılmadı'))).toBe(true);
    expect(results.textContent).toContain('100%');
    expect(results.textContent).toContain('atlandı');
  }, 30_000);
});

describe('bütün dersler çözülebilir', () => {
  // İçerik regresyon testi: her yazılmış ders bot tarafından baştan sona, hatasız çözülebilmeli.
  // Otomatik pratik dersleri (scripts/generate-practice-lessons.ts; ~15.000 ders) aynı koddan üretildiği
  // için her 25'ten biri ve bütün seviye sınavları oynatılır; yapıları content.test'te tek tek denetlenir.
  const generated = (id: string) => /\.(p|rv)$|\.ck\.l1$/.test(id);
  const sampled = (id: string) => !generated(id) || /\.ck\.l1$/.test(id) || [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 25 === 0;
  const lessons = [...bundle.lessons.values()].filter((l) => sampled(l.id));
  it.each(lessons.map((l) => [l.id, l] as const))('%s', async (_id, lesson) => {
    const course = bundle.courses.get(lesson.courseId)!;
    const { view } = await startWith(course.source, course.source, course.id, `#/lesson/${lesson.id}`);
    // Paralel yük altında ilk çizim 1 sn'yi aşabiliyor
    await screen.findByRole('heading', { level: 1 }, { timeout: 5_000 });
    const results = await playLesson(view.container, lesson);
    expect(results.textContent).toContain('100%');
  }, 30_000);
});

describe('ekranlar ve erişilebilirlik', () => {
  it.each([
    ['#/', 'Merhaba, Deneme!'],
    ['#/course/tr-kmr', 'Türkçe üzerinden Kurmancî'],
    ['#/courses', 'Bütün kurslar'],
    ['#/alphabet', 'Kurmancî alfabesi'],
    ['#/words', 'Sözlük ve kelimeler'],
    ['#/grammar', 'Dilbilgisi'],
    ['#/review', 'Tekrarlar'],
    ['#/progress', 'İlerlemem'],
    ['#/settings', 'Ayarlar'],
    ['#/library', 'Kütüphane'],
  ])('%s açılır ve axe ihlali yoktur', async (hash, heading) => {
    const { view } = await startWith('tr', 'tr', 'tr-kmr', hash);
    // Sözlük büyüdükçe axe taraması uzuyor: varsayılan 5 sn yetmeyebilir
    await screen.findByRole('heading', { level: 1, name: heading }, { timeout: 15_000 });
    expect(await a11y(view.container)).toEqual([]);
  }, 90_000);

  it('ayrı dilbilgisi konusu olmayan kursta da dilbilgisi sayfası derslerdeki anlatımları listeler', async () => {
    const { view } = await startWith('tr', 'tr', 'tr-ckb', '#/grammar');
    await screen.findByRole('heading', { level: 1, name: 'Dilbilgisi' });
    expect(view.container.textContent).not.toContain('henüz dilbilgisi konusu yazılmadı');
    const unit = await screen.findByRole('button', { name: /Dilbilgisi: gelecek, emir, soru/ }, { timeout: 15_000 });
    expect(screen.getAllByText('Dilbilgisi ünitesi').length).toBeGreaterThan(0);
    fireEvent.click(unit);
    const links = await screen.findAllByRole('link', { name: /Derse git/ });
    expect(links[0].getAttribute('href')).toMatch(/#\/lesson\/tr-ckb\.a1\.g1\./);
  }, 30_000);

  it('kurs kataloğu 30 yönü gösterir; hepsinde içerik var, "hazırlanıyor" kartı kalmadı', async () => {
    const { view } = await startWith('tr', 'tr', 'tr-kmr', '#/courses');
    await screen.findByRole('heading', { name: 'Bütün kurslar' });
    const cells = view.container.querySelectorAll('.pair-cell');
    expect(cells).toHaveLength(30);
    expect(view.container.querySelectorAll('.pair-cell.available')).toHaveLength(30);
    expect(view.container.querySelectorAll('.pair-cell.planned')).toHaveLength(0);
  });

  it('içeriği olmayan seviyeler tamamlanmış gibi gösterilmez', async () => {
    const { view } = await startWith('tr', 'tr', 'tr-kmr', '#/course/tr-kmr');
    await screen.findByRole('heading', { level: 1 });
    // A1–B1 kısmen hazır (tr-kmr; Kurdîzan kelime dersleri), B2 yalnız LIDA hikâyeleriyle; C1–C2 planlı.
    expect(view.container.querySelectorAll('.level-planned')).toHaveLength(2);
    expect(view.container.querySelectorAll('.node-completed')).toHaveLength(0);
  });
});
