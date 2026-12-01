import type { PlacementAttempt } from '../content/types';

/**
 * Personal seed data (not content): the learner's warm-up check, done in conversation on 2026-12-01.
 * 47+38, 9×7, 132÷4 and 25% of 80 were right; ¾ vs ⅔ was a lucky guess; ½+⅓ came out as 2/5;
 * 3x+5=20 stopped at the notation; the digital-root question was answered perfectly.
 */
export const WARMUP_ATTEMPT: PlacementAttempt = {
  id: 'seed-warmup-2026-12-01',
  date: '2026-12-01',
  label: 'Warm-up chat',
  results: {
    'number-1': 1,
    'fractions-1': 0.5,
    'fractions-2': 0,
    'fractions-3': 0.5,
    'language-1': 0,
    'algebra-1': 0,
    'dr-intro': 1,
  },
  answers: [
    { itemId: 'warm-47+38', correct: true }, { itemId: 'warm-9x7', correct: true }, { itemId: 'warm-132/4', correct: true },
    { itemId: 'warm-compare', correct: false }, { itemId: 'warm-half+third', correct: false }, { itemId: 'warm-25pct', correct: true },
    { itemId: 'warm-3x+5', correct: false }, { itemId: 'warm-dr', correct: true },
  ],
};
