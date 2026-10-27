/**
 * Aralıklı tekrar: SM-2 (SuperMemo 2) algoritmasının yaygın uyarlaması.
 * Algoritma `Scheduler` arayüzünün arkasında olduğu için ileride FSRS gibi
 * bir planlayıcıyla, kart verisi korunarak değiştirilebilir.
 */

export interface SrsState {
  ease: number; // kolaylık katsayısı (≥ 1.3)
  interval: number; // gün
  reps: number; // art arda başarılı tekrar sayısı
  lapses: number; // unutma sayısı
  due: number; // epoch ms
  lastReviewed?: number;
}

export type Grade = 'again' | 'hard' | 'good' | 'easy';

export interface Scheduler {
  readonly id: string;
  initial(now: number): SrsState;
  review(state: SrsState, grade: Grade, now: number): SrsState;
}

const DAY = 24 * 60 * 60 * 1000;
const MINUTE = 60 * 1000;
const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 };

export const sm2: Scheduler = {
  id: 'sm2',
  initial(now) {
    return { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: now };
  },
  review(state, grade, now) {
    const q = QUALITY[grade];
    const ease = Math.max(1.3, state.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (q < 3) {
      // Unutuldu: aynı oturumda kısa süre sonra yeniden sor
      return { ease, interval: 0, reps: 0, lapses: state.lapses + 1, due: now + 10 * MINUTE, lastReviewed: now };
    }
    let interval: number;
    if (state.reps === 0) interval = 1;
    else if (state.reps === 1) interval = 6;
    else interval = Math.round(state.interval * ease);
    if (grade === 'hard') interval = Math.max(1, Math.round(interval * 0.6));
    if (grade === 'easy') interval = Math.round(interval * 1.3) + 1;
    return { ease, interval, reps: state.reps + 1, lapses: state.lapses, due: now + interval * DAY, lastReviewed: now };
  },
};

export function isDue(state: SrsState, now: number): boolean {
  return state.due <= now;
}
