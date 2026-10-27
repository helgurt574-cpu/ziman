import { expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Exercise, Lesson } from '../../src/content/schema';

const root = join(import.meta.dirname, '..', '..', 'content', 'courses');

export function loadLesson(courseId: string, file: string): Lesson {
  return JSON.parse(readFileSync(join(root, courseId, 'lessons', file), 'utf8'));
}

/** Karşılama akışı: arayüz dili → ad + ana dil → hedef dil. */
export async function onboard(page: Page, opts: { ui: string; name: string; native: string; target: string }) {
  await page.goto('/');
  await page.getByRole('button', { name: opts.ui, exact: true }).click();
  await page.locator('.onboarding .btn-primary').click();
  await page.locator('.onboarding input.text-input').fill(opts.name);
  await page.locator('.lang-btn', { hasText: opts.native }).first().click();
  await page.locator('.onboarding .btn-primary').click();
  await page.locator('.pair-btn', { hasText: opts.target }).click();
  await expect(page).toHaveURL(/#\/course\//);
}

async function answer(page: Page, ex: Exercise, wrong: boolean) {
  const el = page.locator('.exercise');
  const skip = el.locator('.notice button');
  if (await skip.count()) { await skip.click(); return; }
  switch (ex.type) {
    case 'multiple_choice':
    case 'listen_choose': {
      const o = wrong ? ex.options.find((x) => x.id !== ex.correct)! : ex.options.find((x) => x.id === ex.correct)!;
      await el.locator('.choice').filter({ hasText: new RegExp(`^${escape(o.text)}$`) }).first().click();
      break;
    }
    case 'true_false':
      await el.locator('.choices.two .choice').nth(ex.answer !== wrong ? 0 : 1).click();
      break;
    case 'build':
      for (const p of wrong ? [...ex.answers[0]].reverse() : ex.answers[0]) {
        await el.locator('.tiles .tile:enabled').filter({ hasText: new RegExp(`^${escape(p)}$`) }).first().click();
      }
      break;
    case 'type_answer':
      await el.locator('input').fill(wrong ? 'xyz' : ex.answers[0]);
      await el.locator('input').press('Enter');
      return;
    case 'match_pairs':
      for (const p of ex.pairs) {
        await el.locator('.match-col').nth(0).locator('.choice').filter({ hasText: new RegExp(`^${escape(p.left.text)}$`) }).click();
        await el.locator('.match-col').nth(1).locator('.choice').filter({ hasText: new RegExp(`^${escape(p.right.text)}$`) }).click();
      }
      return;
  }
  await el.getByRole('button', { name: /Kontrol et|Check|Kontrol bike|تحقّق/ }).click();
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Ders oynatıcıda bulunulan dersi bitirir; sonuç bölümünün metnini döndürür.
 * `feedback` verilirse her alıştırmanın ilk geri bildirim metni oraya yazılır.
 */
export async function playLesson(page: Page, lesson: Lesson, wrongFirst: string[] = [], feedback?: Record<string, string>) {
  const exercises = new Map<string, Exercise>();
  lesson.sections.forEach((s) => s.type === 'exercises' && s.exercises.forEach((e) => exercises.set(e.id, e)));
  const wronged = new Set<string>();
  const results = page.locator('.results');
  for (let i = 0; i < 200; i++) {
    if (await results.count()) return results.innerText();
    const ex = page.locator('.exercise');
    if (await page.locator('.feedback').count()) {
      const id = await ex.getAttribute('data-exercise-id', { timeout: 1000 }).catch(() => '');
      if (feedback && id && !(id in feedback)) feedback[id] = await page.locator('.feedback').innerText();
      await page.locator('.feedback button').click();
      continue;
    }
    if (await ex.count()) {
      const id = (await ex.getAttribute('data-exercise-id'))!;
      const wrong = wrongFirst.includes(id) && !wronged.has(id);
      if (wrong) wronged.add(id);
      await answer(page, exercises.get(id)!, wrong);
      await page.locator('.feedback').waitFor();
      continue;
    }
    // "Dersi bitir" sonrası düğme DOM'dan kalkar; sonuç ekranı geldiyse tıklama hatası önemsizdir
    await page.locator('.lesson-nav .btn-primary').click({ timeout: 10_000 }).catch(async (e) => {
      if (!(await results.count())) throw e;
    });
  }
  throw new Error('Ders tamamlanamadı');
}
