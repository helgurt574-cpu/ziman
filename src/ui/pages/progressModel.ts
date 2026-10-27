import type { Course } from '../../content/schema';
import type { ContentBundle } from '../../content/bundle';
import type { LessonProgress } from '../../db/db';

export type LessonState = 'completed' | 'available' | 'locked' | 'planned';

export interface MapLesson {
  id: string;
  state: LessonState;
  progress?: LessonProgress;
  /** Ders sürümü öğrenci tamamladıktan sonra güncellendi mi? */
  updated: boolean;
}

/**
 * Öğrenme haritasındaki her dersin durumu (ön koşullara göre kilit).
 * `unlockAll`: inceleme modu — hazır her ders ön koşul aranmadan açılır.
 */
export function lessonStates(course: Course, bundle: ContentBundle, progress: LessonProgress[], unlockAll = false): Map<string, MapLesson> {
  const byId = new Map(progress.map((p) => [p.lessonId, p]));
  const out = new Map<string, MapLesson>();
  for (const level of course.levels) for (const unit of level.units) for (const ref of unit.lessons) {
    const lesson = bundle.lessons.get(ref.id);
    const p = byId.get(ref.id);
    let state: LessonState;
    if (ref.status === 'planned' || !lesson) state = 'planned';
    else if (p?.status === 'completed') state = 'completed';
    else if (unlockAll || lesson.prerequisites.every((pre) => byId.get(pre)?.status === 'completed')) state = 'available';
    else state = 'locked';
    out.set(ref.id, { id: ref.id, state, progress: p, updated: !!p && !!lesson && lesson.version > p.lessonVersion });
  }
  return out;
}

export function nextLessonId(course: Course, states: Map<string, MapLesson>): string | undefined {
  for (const level of course.levels) for (const unit of level.units) for (const ref of unit.lessons) {
    if (states.get(ref.id)?.state === 'available') return ref.id;
  }
  return undefined;
}
