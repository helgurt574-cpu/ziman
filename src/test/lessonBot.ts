/**
 * Testlerde bir dersi baştan sona çözen yardımcı. Doğru cevapları ders
 * verisinden okur; `wrongFirst` verilen alıştırmalarda önce bilerek yanlış
 * cevap verir (geri bildirim ve tekrar akışını sınamak için).
 */
import { act, fireEvent, waitFor } from '@testing-library/react';
import type { Exercise, Lesson } from '../content/schema';

const tick = () => act(() => new Promise((r) => setTimeout(r, 0)));

function exercisesById(lesson: Lesson) {
  const m = new Map<string, Exercise>();
  for (const s of lesson.sections) if (s.type === 'exercises') s.exercises.forEach((e) => m.set(e.id, e));
  return m;
}

/** Düğmedeki asıl (Arap harfli) metin: Soranî iki yazıyla gösterilir; Latin okunuş (ruby'de rt ya da
 *  ruby tabanı, blokta .ckb-latin / .ckb-latin-sub) çıkarılır. */
function originalText(b: Element) {
  const c = b.cloneNode(true) as Element;
  c.querySelectorAll('ruby').forEach((r) => {
    const rt = r.querySelector('rt');
    if (rt?.getAttribute('lang') === 'ckb-Latn') { rt.remove(); r.replaceWith(r.textContent ?? ''); }
    else r.replaceWith(rt?.textContent ?? '');
  });
  c.querySelectorAll('.ckb-latin, .ckb-latin-sub').forEach((x) => x.remove());
  return (c.textContent ?? '').trim();
}

function buttonsWithText(root: Element, selector: string, text: string) {
  return [...root.querySelectorAll<HTMLButtonElement>(selector)].filter((b) => !b.disabled && (b.textContent?.trim() === text || originalText(b) === text.trim()));
}

async function answer(root: HTMLElement, ex: Exercise, wrong: boolean) {
  const el = root.querySelector('.exercise')!;
  // Ses gerektiren alıştırma ses yoksa atlanır
  const skip = [...el.querySelectorAll('button')].find((b) => b.closest('.notice'));
  if (skip) { fireEvent.click(skip); return 'skipped'; }

  switch (ex.type) {
    case 'multiple_choice':
    case 'listen_choose': {
      const target = wrong ? ex.options.find((o) => o.id !== ex.correct)! : ex.options.find((o) => o.id === ex.correct)!;
      fireEvent.click(buttonsWithText(el, '.choice', target.text)[0]);
      break;
    }
    case 'true_false': {
      const radios = el.querySelectorAll<HTMLButtonElement>('.choices.two .choice');
      fireEvent.click(radios[(ex.answer !== wrong) ? 0 : 1]);
      break;
    }
    case 'build': {
      const pieces = wrong ? [...ex.answers[0]].reverse() : ex.answers[0];
      for (const p of pieces) fireEvent.click(buttonsWithText(el, '.tiles .tile', p)[0]);
      break;
    }
    case 'type_answer': {
      const input = el.querySelector('input')!;
      fireEvent.change(input, { target: { value: wrong ? 'xyz' : ex.answers[0] } });
      fireEvent.submit(input.closest('form')!);
      return 'answered';
    }
    case 'match_pairs': {
      const [leftCol, rightCol] = el.querySelectorAll('.match-col');
      for (const p of ex.pairs) {
        fireEvent.click(buttonsWithText(leftCol, '.choice', p.left.text)[0]);
        await tick();
        fireEvent.click(buttonsWithText(rightCol, '.choice', p.right.text)[0]);
        await tick();
      }
      return 'answered';
    }
  }
  const check = [...el.querySelectorAll<HTMLButtonElement>('button.btn-primary')].find((b) => !b.disabled);
  fireEvent.click(check!);
  return 'answered';
}

export async function playLesson(root: HTMLElement, lesson: Lesson, opts: { wrongFirst?: string[]; onFeedback?: (exId: string, text: string) => void } = {}) {
  const exercises = exercisesById(lesson);
  const wronged = new Set<string>();
  for (let guard = 0; guard < 200; guard++) {
    await tick();
    if (root.querySelector('.results')) return root.querySelector('.results')!;
    const exEl = root.querySelector<HTMLElement>('.exercise');
    const feedback = root.querySelector<HTMLElement>('.feedback');
    if (feedback) {
      const id = exEl?.dataset.exerciseId ?? '';
      opts.onFeedback?.(id, feedback.textContent ?? '');
      fireEvent.click(feedback.querySelector('button')!);
      continue;
    }
    if (exEl) {
      const ex = exercises.get(exEl.dataset.exerciseId!)!;
      const wrong = !!opts.wrongFirst?.includes(ex.id) && !wronged.has(ex.id);
      if (wrong) wronged.add(ex.id);
      await answer(root, ex, wrong);
      await waitFor(() => expectFeedback(root));
      continue;
    }
    const next = root.querySelector<HTMLButtonElement>('.lesson-nav .btn-primary');
    if (!next) throw new Error('Ders akışında ilerlenemedi: ' + root.textContent?.slice(0, 200));
    fireEvent.click(next);
  }
  throw new Error('Ders bitmedi (sonsuz döngü?)');
}

function expectFeedback(root: HTMLElement) {
  if (!root.querySelector('.feedback')) throw new Error('geri bildirim bekleniyor');
}
