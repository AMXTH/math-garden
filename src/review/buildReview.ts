import type { Lesson, QuestionStep } from '../content/types';
import type { ReviewCard } from './scheduler';

/** Turns due review cards into a playable lesson: one question per concept, drawn from the lesson bank. */
export function buildReviewLesson(due: ReviewCard[], lessons: Lesson[], rng: () => number = Math.random, id = 'review'): Lesson {
  const bank = new Map<string, QuestionStep[]>();
  for (const l of lessons) for (const s of l.steps) if (s.kind === 'question') (bank.get(s.conceptId) ?? bank.set(s.conceptId, []).get(s.conceptId)!).push(s);
  const steps: QuestionStep[] = [];
  for (const card of due) {
    const options = bank.get(card.conceptId);
    if (!options?.length) continue;
    const pick = options[Math.min(options.length - 1, Math.floor(rng() * options.length))];
    steps.push({ ...pick, id: `${card.conceptId}::${pick.id}` });
  }
  return { id, courseId: 'review', title: 'Review', blurb: 'Ideas coming back to say hello.', steps };
}
