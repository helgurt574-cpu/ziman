import { describe, expect, it } from 'vitest';
import { isDue, sm2 } from './srs';

const DAY = 86_400_000;

describe('SM-2', () => {
  const t0 = Date.UTC(2026, 0, 1);

  it('yeni kart hemen tekrar edilmeye hazırdır', () => {
    expect(isDue(sm2.initial(t0), t0)).toBe(true);
  });

  it('iyi cevaplarda aralık 1 → 6 → ~15 gün büyür', () => {
    let s = sm2.initial(t0);
    s = sm2.review(s, 'good', t0);
    expect(s.interval).toBe(1);
    s = sm2.review(s, 'good', s.due);
    expect(s.interval).toBe(6);
    s = sm2.review(s, 'good', s.due);
    expect(s.interval).toBeGreaterThanOrEqual(14);
    expect(s.reps).toBe(3);
  });

  it('unutulan kart 10 dakika sonra yeniden sorulur ve sıfırlanır', () => {
    let s = sm2.review(sm2.initial(t0), 'good', t0);
    s = sm2.review(s, 'again', t0 + DAY);
    expect(s.reps).toBe(0);
    expect(s.lapses).toBe(1);
    expect(s.due - (t0 + DAY)).toBe(10 * 60 * 1000);
  });

  it('kolaylık katsayısı 1.3 altına düşmez', () => {
    let s = sm2.initial(t0);
    for (let i = 0; i < 20; i++) s = sm2.review(s, 'again', t0);
    expect(s.ease).toBeCloseTo(1.3);
  });

  it('kolay > iyi > zor aralık sırası', () => {
    const base = sm2.review(sm2.review(sm2.initial(t0), 'good', t0), 'good', t0);
    const hard = sm2.review(base, 'hard', t0).interval;
    const good = sm2.review(base, 'good', t0).interval;
    const easy = sm2.review(base, 'easy', t0).interval;
    expect(hard).toBeLessThan(good);
    expect(good).toBeLessThan(easy);
  });
});
