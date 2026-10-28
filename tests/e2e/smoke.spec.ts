import { expect, test } from '@playwright/test';
import { onboard } from './helpers';

test('ilk açılış: dil seçimi → kurs → öğrenme haritası; hiçbir dış adrese istek yok', async ({ page, baseURL }) => {
  const external: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith(baseURL!) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) external.push(r.url()); });

  await onboard(page, { ui: 'Türkçe', name: 'Ali', native: 'Türkçe', target: 'Kurmancî' });
  await expect(page.getByRole('heading', { level: 1, name: 'Türkçe üzerinden Kurmancî' })).toBeVisible();
  // Dersler kurs açılınca yüklenir: önce harita gelsin
  await expect(page.locator('.lesson-link.available').first()).toBeVisible();
  // İnceleme modu varsayılan olarak açık: hiçbir ders kilitli değil
  await expect(page.locator('.lesson-link.locked')).toHaveCount(0);
  expect(await page.locator('.lesson-link.available').count()).toBeGreaterThan(1);
  await page.locator('.lesson-link.available').first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'İlk Harfler' })).toBeVisible();
  // Kriter 12: yazı tipi, görsel ve ses dahil hiçbir zorunlu varlık internetten çağrılmaz
  expect(external).toEqual([]);
});

test('beş dilden herhangi biri ana dil seçilebilir ve kalanlar hedef dil olarak sunulur', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'English', exact: true }).click();
  await page.locator('.onboarding .btn-primary').click();
  const natives = page.locator('.lang-btn');
  await expect(natives).toHaveCount(6);
  for (const native of ['Türkçe', 'English', 'Kurmancî', 'العربية', 'فارسی']) {
    await page.locator('.lang-btn', { hasText: native }).first().click();
    await page.locator('.onboarding .btn-primary').click();
    await expect(page.locator('.pair-btn')).toHaveCount(5);
    await page.locator('.onboarding .btn-ghost').click();
  }
});
