import type { LessonProgress, ProgressData } from '../store/progress';
import { mergeNote, type Note } from '../notes/types';

const union = <T,>(a: T[], b: T[]) => [...new Set([...a, ...b])];
function maxRecord(a: Record<string, number>, b: Record<string, number>) {
  const out: Record<string, number> = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = Math.max(out[k] ?? -Infinity, v);
  return out;
}
function mergeLesson(a: LessonProgress | undefined, b: LessonProgress | undefined): LessonProgress {
  if (!a) return b!;
  if (!b) return a;
  const completed = a.completed || b.completed;
  const dates = [a.completedAt, b.completedAt].filter(Boolean).sort() as string[];
  return {
    completed,
    completedAt: dates[0],
    stepIndex: completed ? 0 : Math.max(a.stepIndex, b.stepIndex),
    correct: Math.max(a.correct, b.correct),
    total: Math.max(a.total, b.total),
  };
}

/**
 * Combines progress from two devices so nothing learned on either is lost. `local` wins ties
 * (e.g. which lesson was open last). Merging is idempotent: merge(m, m) === m.
 */
export function mergeProgress(local: ProgressData, remote: ProgressData): ProgressData {
  const lessons: Record<string, LessonProgress> = {};
  for (const id of union(Object.keys(local.lessons), Object.keys(remote.lessons))) {
    const m = mergeLesson(local.lessons[id], remote.lessons[id]);
    if (m.completedAt === undefined) delete m.completedAt;
    lessons[id] = m;
  }
  const reviews = { ...local.reviews };
  for (const [k, c] of Object.entries(remote.reviews)) if (!reviews[k] || c.due > reviews[k].due) reviews[k] = c;
  const placements = [...local.placements];
  for (const p of remote.placements) if (!placements.some((x) => x.id === p.id)) placements.push(p);
  placements.sort((x, y) => x.date.localeCompare(y.date) || x.id.localeCompare(y.id));
  const puzzles: Record<string, boolean> = { ...local.puzzles };
  for (const [k, v] of Object.entries(remote.puzzles ?? {})) if (v) puzzles[k] = true;
  const notes: Record<string, Note> = {};
  for (const id of union(Object.keys(local.notes ?? {}), Object.keys(remote.notes ?? {}))) notes[id] = mergeNote(local.notes?.[id], remote.notes?.[id]);
  return {
    ...remote,
    ...local,
    version: 1,
    lessons,
    mastery: maxRecord(local.mastery, remote.mastery),
    reviews,
    placements,
    dictionary: union(local.dictionary, remote.dictionary),
    activity: maxRecord(local.activity, remote.activity),
    puzzles,
    notes,
    seeded: local.seeded || remote.seeded,
    lastLessonId: local.lastLessonId ?? remote.lastLessonId,
  };
}
