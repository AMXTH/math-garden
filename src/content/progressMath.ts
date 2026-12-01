import type { Course } from './types';
import type { ProgressData } from '../store/progress';

/** Fraction of a course's lessons completed, or the stored placement/mastery value if higher. */
export function courseMastery(course: Course, data: ProgressData): number {
  const done = course.lessonIds.filter((id) => data.lessons[id]?.completed).length;
  const fromLessons = course.lessonIds.length ? done / course.lessonIds.length : 0;
  return Math.max(fromLessons, data.mastery[course.id] ?? 0);
}
export const prereqsMet = (course: Course, data: ProgressData, lookup: (id: string) => Course | undefined) =>
  course.prereqs.every((p) => { const c = lookup(p); return !c || c.status === 'soon' || courseMastery(c, data) >= 0.5; });
/** First lesson in the course that isn't completed (or the first lesson). */
export const nextLessonIn = (course: Course, data: ProgressData) => course.lessonIds.find((id) => !data.lessons[id]?.completed) ?? course.lessonIds[0];
