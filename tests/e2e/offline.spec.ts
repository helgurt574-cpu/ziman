import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadLesson, onboard, playLesson } from './helpers';

const trAudio = JSON.parse(readFileSync(join(import.meta.dirname, '..', '..', 'content', 'audio', 'tr.json'), 'utf8'));

test('Service Worker kurulduktan sonra uygulama internetsiz çalışır (ders, ses, yazı tipi)', async ({ page, context }) => {
  await onboard(page, { ui: 'Türkçe', name: 'Zelal', native: 'Kurmancî', target: 'Türkçe' });
  // SW etkinleşip sayfayı kontrol edene kadar bekle (ön bellek bu sırada doldurulur)
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);

  // Sesler çalındıkça önbelleğe girer: çevrimiçiyken bir kez çalınmış gibi iste
  await page.evaluate(async (file) => { await fetch(`audio/${file}`); }, trAudio.assets[0].file);

  await context.setOffline(true);
  await page.reload();
  // Gerçekten çevrimdışı mıyız? Ön bellekte olmayan bir adres ağ hatası vermeli.
  expect(await page.evaluate(() => fetch('/__offline_probe__').then(() => 'online', () => 'offline'))).toBe('offline');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  // Kriter 11: ders internetsiz baştan sona çalışır
  const lesson = loadLesson('kmr-tr', 'a0-u1-l1.json');
  await page.goto(`/#/lesson/${lesson.id}`);
  await expect(page.locator('#step-title')).toBeVisible();
  const text = await playLesson(page, lesson);
  expect(text).toContain('100%');

  // Ses dosyası ve yazı tipleri ön bellekten gelir
  const status = await page.evaluate(async (file) => (await fetch(`audio/${file}`)).status, trAudio.assets[0].file);
  expect(status).toBe(200);
  expect(await page.evaluate(() => document.fonts.check('16px "Noto Sans"', 'ışık ê'))).toBe(true);

  // İlerleme internetsiz kaydedildi
  await page.goto('/#/course/kmr-tr');
  await expect(page.locator('.lesson-link.completed')).toHaveCount(1);
  await context.setOffline(false);
});
