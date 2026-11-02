import { expect, test } from '@playwright/test';
import { loadLesson, onboard, playLesson } from './helpers';

test('Kurmancî dersi tamamlanır, ilerleme yeniden açılışta korunur ve ikinci kurstan ayrı tutulur', async ({ page }) => {
  const lesson = loadLesson('tr-kmr', 'a0-u1-l1.json');
  await onboard(page, { ui: 'Türkçe', name: 'Ayşe', native: 'Türkçe', target: 'Kurmancî' });
  await page.locator('.lesson-link.available').first().click();

  // Kriter 4: alfabe dersinde harf sesi dinlenebilir (yerel mp3)
  await page.locator('.lesson-nav .btn-primary').click(); // başla
  await page.locator('.lesson-nav .btn-primary').click(); // tekrar
  await page.locator('.lesson-nav .btn-primary').click(); // açıklama
  const audio = page.waitForResponse((r) => r.url().includes('/audio/kmr/') && r.ok());
  await page.locator('.letter-card .audio-btn').first().click();
  await audio;
  await page.goto(`/#/lesson/${lesson.id}`);

  // Kriter 9: yanlış cevabın nedeni
  const feedback: Record<string, string> = {};
  const text = await playLesson(page, lesson, ['l1.a.bira'], feedback);
  expect(feedback['l1.a.bira']).toContain('Doğru değil');
  expect(feedback['l1.a.bira']).toContain('Sahte eş');
  expect(text).toContain('Dersi geçtin');

  // Kriter 10: uygulama kapanıp açılınca korunur
  await page.reload();
  await page.goto('/#/course/tr-kmr');
  await expect(page.locator('.lesson-link.completed')).toHaveCount(1);
  await expect(page.locator('.lesson-link.locked')).toHaveCount(0);

  // Kriter 3: ikinci kursa kayıt, ayrı ilerleme
  await page.goto('/#/add-course');
  await page.locator('.pair-btn', { hasText: 'Soranî' }).click();
  // Haritanın yüklenmesini bekle (aksi halde sayım boş sayfada yapılır)
  await expect(page.locator('.lesson-link.available').first()).toBeVisible();
  await expect(page.locator('.lesson-link.completed')).toHaveCount(0);
  await page.goto('/#/settings');
  await expect(page.locator('#s-courses + ul li')).toHaveCount(2);
});

test('Kurmancî ve Soranî farklı yazı sistemleriyle doğru görüntülenir', async ({ page }) => {
  await onboard(page, { ui: 'Türkçe', name: 'Can', native: 'Türkçe', target: 'Soranî' });
  await page.goto('/#/alphabet/ckb');
  const ckb = page.locator('.letter-glyph').first();
  await expect(ckb).toHaveAttribute('dir', 'rtl');
  expect(await ckb.evaluate((e) => getComputedStyle(e).fontFamily)).toContain('Noto Sans Arabic');
  expect(await page.evaluate(() => document.fonts.check('32px "Noto Sans Arabic"', 'ڕۆژ'))).toBe(true);
  await expect(page.locator('.letter-card')).toHaveCount(33);

  // Derslerde Soranî Arap harfli asıl yazımla önde, Latin okunuş altta (kullanıcı kararı, 2026-11-02)
  await page.goto('/#/lesson/tr-ckb.a1.u7.l1');
  const dual = page.locator('.ckb-dual').first();
  await expect(dual).toBeVisible();
  await expect(dual.locator('ruby')).toHaveAttribute('dir', 'rtl');
  await expect(dual.locator('rt')).toHaveAttribute('dir', 'ltr');
  expect(await dual.locator('ruby').evaluate((e) => e.firstChild?.textContent ?? '')).toMatch(/^[\p{Script=Arabic}\s.,?!:،؟]+$/u);
  expect(await dual.locator('rt').textContent()).toMatch(/^[\p{Script=Latin}\s.,?!:]+$/u);

  await page.goto('/#/alphabet/kmr');
  const kmr = page.locator('.letter-glyph').first();
  await expect(kmr).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('.letter-card')).toHaveCount(31);
  await expect(page.locator('.letter-glyph', { hasText: 'Ê ê' })).toBeVisible();
});

test('Arapça açıklamalı İngilizce dersi görüntülenir (Arapça arayüz, RTL)', async ({ page }) => {
  await onboard(page, { ui: 'العربية', name: 'Omar', native: 'العربية', target: 'English' });
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.locator('.lesson-link.available').first().click();
  await expect(page.locator('#step-title')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('.intro')).toContainText('فهم اتجاه الكتابة الإنجليزية');
  // Sağdan sola düzende gezinme sağ tarafta olmalı
  const nav = await page.locator('.lesson-nav .btn-primary').boundingBox();
  const back = await page.locator('.lesson-nav .btn-ghost').boundingBox();
  expect(nav!.x).toBeLessThan(back!.x);
});
