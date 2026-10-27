import { describe, expect, it } from 'vitest';
import { lessonStates, nextLessonId } from './progressModel';
import { loadAllBuiltinLessons } from '../../content/builtin';

const { bundle } = await loadAllBuiltinLessons();
const course = bundle.courses.get('tr-kmr')!;

describe('öğrenme haritası kilitleri', () => {
  it('normal modda yalnızca ön koşulu tamamlanmış dersler açıktır', () => {
    const states = lessonStates(course, bundle, []);
    expect(states.get('tr-kmr.a0.u1.l1')!.state).toBe('available');
    expect(states.get('tr-kmr.a0.u1.l2')!.state).toBe('locked');
  });

  it('inceleme modunda (unlockAll) hazır her ders açıktır; planlananlar yine "planlanıyor" görünür', () => {
    const states = [...lessonStates(course, bundle, [], true).values()];
    expect(states.filter((s) => s.state === 'locked')).toEqual([]);
    expect(states.filter((s) => s.state === 'available').length).toBeGreaterThan(1);
    const withPlanned = [...lessonStates(bundle.courses.get('kmr-tr')!, bundle, [], true).values()];
    expect(withPlanned.some((s) => s.state === 'planned')).toBe(true);
  });

  it('sıradaki ders, ilk tamamlanmamış hazır derstir', () => {
    expect(nextLessonId(course, lessonStates(course, bundle, [], true))).toBe('tr-kmr.a0.u1.l1');
  });
});
