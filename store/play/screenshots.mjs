// Play Store telefon ekran görüntüleri (1080×1920). Önce geliştirme sunucusunu başlat:
//   npx vite --port 5180 --strictPort
// sonra: node store/play/screenshots.mjs [tr|en]
import { chromium } from '@playwright/test';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ui = process.argv[2] === 'en' ? 'en' : 'tr';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'screenshots', ui);
mkdirSync(out, { recursive: true });
const base = 'http://localhost:5180';
const browser = await chromium.launch({ executablePath: ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync) });
const ctx = await browser.newContext({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 8 / 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();

await page.goto(base + '/');
await page.getByRole('button', { name: ui === 'en' ? 'English' : 'Türkçe', exact: true }).click();
await page.locator('.onboarding .btn-primary').click();
await page.locator('.onboarding input.text-input').fill(ui === 'en' ? 'Sara' : 'Zelal');
await page.locator('.lang-btn', { hasText: ui === 'en' ? 'English' : 'Türkçe' }).first().click();
await page.locator('.onboarding .btn-primary').click();
await page.locator('.pair-btn', { hasText: ui === 'en' ? 'Kurmancî' : 'English' }).click();
await page.waitForURL(/#\/course\//);
await page.waitForTimeout(800);

const shot = async (name) => { await page.waitForTimeout(700); await page.screenshot({ path: join(out, name) }); };
const course = ui === 'en' ? 'en-kmr' : 'tr-en';
await shot('1-course.png');
await page.goto(`${base}/#/courses`); await shot('2-courses.png');
await page.goto(`${base}/#/alphabet`); await shot('3-alphabet.png');
const lesson = ui === 'en' ? 'en-kmr.a0.u1.l1' : 'tr-en.a2.g6.l1';
await page.goto(`${base}/#/lesson/${lesson}`); await shot('4-lesson.png');
for (let i = 0; i < 3; i++) { // bir alıştırmaya kadar ilerle
  const next = page.locator('.lesson-footer .btn-primary, .lesson .btn-primary').first();
  if (await next.count()) await next.click().catch(() => {});
  await page.waitForTimeout(400);
}
await shot('5-lesson-2.png');
await page.goto(`${base}/#/words`); await shot('6-words.png');
await browser.close();
console.log('ok', out, course);
