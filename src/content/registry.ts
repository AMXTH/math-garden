import type { Course, Lesson, Track } from './types';
import { TRACKS } from './curriculum';

const modules = import.meta.glob<{ default: Lesson }>(['./lessons/**/*.ts', '!./lessons/**/*.test.ts'], { eager: true });
const LESSONS: Record<string, Lesson> = {};
for (const m of Object.values(modules)) LESSONS[m.default.id] = m.default;

/** Courses whose listed lessons are not all written yet count as "soon"; ready courses keep only written lessons. */
const COURSES: Record<string, Course> = {};
const TRACK_LIST: Track[] = TRACKS.map((t) => ({
  ...t,
  courses: t.courses.map((c) => {
    const written = c.lessonIds.filter((id) => LESSONS[id]);
    const course: Course = { ...c, lessonIds: written, status: written.length > 0 ? 'ready' : 'soon' };
    COURSES[c.id] = course;
    return course;
  }),
}));

export const allTracks = () => TRACK_LIST;
export const allLessons = () => Object.values(LESSONS);
export const getLesson = (id: string): Lesson | undefined => LESSONS[id];
export const getCourse = (id: string): Course | undefined => COURSES[id];
export const allCourses = () => Object.values(COURSES);
export const trackOf = (courseId: string) => TRACK_LIST.find((t) => t.courses.some((c) => c.id === courseId));
/** All lesson ids referenced by the curriculum (written or not). */
export const plannedLessonIds = () => TRACKS.flatMap((t) => t.courses.flatMap((c) => c.lessonIds));
