import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { loadLesson, onboard, playLesson } from './helpers';

test('ilerleme dışa aktarılır ve başka bir cihazda (temiz depolama) geri yüklenir', async ({ page, browser }) => {
  const lesson = loadLesson('ar-en', 'a0-u1-l1.json');
  await onboard(page, { ui: 'English', name: 'Layla', native: 'العربية', target: 'English' });
  await page.goto(`/#/lesson/${lesson.id}`);
  await playLesson(page, lesson);

  await page.goto('/#/settings');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /Export backup/ }).click(),
  ]);
  const file = await download.path();
  const backup = JSON.parse(readFileSync(file!, 'utf8'));
  expect(backup.format).toBe('ziman-backup');
  expect(backup.tables.lessonProgress).toHaveLength(1);

  // Yeni, boş bir tarayıcı bağlamı = başka cihaz
  const ctx2 = await browser.newContext();
  const p2 = await ctx2.newPage();
  await onboard(p2, { ui: 'English', name: 'Temp', native: 'English', target: 'Türkçe' });
  await p2.goto('/#/settings');
  p2.on('dialog', (d) => d.accept());
  const [chooser] = await Promise.all([
    p2.waitForEvent('filechooser'),
    p2.getByRole('button', { name: /Restore from backup/ }).click(),
  ]);
  await chooser.setFiles(file!);
  await expect(p2.getByText('Backup restored.')).toBeVisible();
  await p2.goto('/#/course/ar-en');
  await expect(p2.locator('.lesson-link.completed')).toHaveCount(1);
  await expect(p2.locator('.topbar')).toContainText('Layla');
  await ctx2.close();
});
