import type { TranslateStep } from './types';
import { allLessons } from './registry';

export type Term = TranslateStep & { lessonId: string; lessonTitle: string };

/** Every translation card in the app, in curriculum order of discovery. */
export function allTerms(): Term[] {
  const out: Term[] = [];
  for (const l of allLessons()) for (const s of l.steps) if (s.kind === 'translate') out.push({ ...s, lessonId: l.id, lessonTitle: l.title });
  return out;
}
