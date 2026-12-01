import type { QuestionStep } from '../content/types';
import type { PlacementItem } from './engine';

const base = { kind: 'question' as const, hints: [], explanation: '' };
const num = (id: string, prompt: string, value: number, tolerance?: number): QuestionStep =>
  ({ ...base, id, conceptId: `place-${id}`, prompt, input: 'number', answer: { kind: 'number', value, tolerance } });
const fr = (id: string, prompt: string, value: [number, number]): QuestionStep =>
  ({ ...base, id, conceptId: `place-${id}`, prompt, input: 'fraction', answer: { kind: 'fraction', value, allowEquivalent: true } });
const ch = (id: string, prompt: string, options: [string, string][], correct: string): QuestionStep =>
  ({ ...base, id, conceptId: `place-${id}`, prompt, input: 'choice', options: options.map(([i, label]) => ({ id: i, label })), answer: { kind: 'choice', correct } });

const item = (strand: string, level: number, courseId: string, step: QuestionStep): PlacementItem => ({ id: step.id, strand, level, courseId, step });

/** Ordered ladders of questions. Level order within a strand is the order of difficulty. */
export const PLACEMENT_ITEMS: PlacementItem[] = [
  item('arithmetic', 0, 'number-1', num('ar0', '$47 + 38 = \;?$', 85)),
  item('arithmetic', 1, 'number-1', num('ar1', '$132 \\div 4 = \;?$', 33)),
  item('arithmetic', 2, 'number-2', num('ar2', '$-3 + 8 = \;?$', 5)),
  item('arithmetic', 3, 'number-2', num('ar3', '$(-4) \\times (-6) = \;?$', 24)),

  item('fractions', 0, 'fractions-1', fr('fr0', 'A pizza is cut into 8 equal slices and you eat 3. What fraction of the pizza did you eat?', [3, 8])),
  item('fractions', 1, 'fractions-1', num('fr1', 'Fill in the missing number: $\\frac{2}{3} = \\frac{?}{12}$', 8)),
  item('fractions', 2, 'fractions-2', fr('fr2', '$\\frac{1}{2} + \\frac{1}{3} = \;?$', [5, 6])),
  item('fractions', 3, 'fractions-2', fr('fr3', '$\\frac{2}{3} \\times \\frac{3}{4} = \;?$', [1, 2])),
  item('fractions', 4, 'fractions-3', num('fr4', 'What is 25% of 80?', 20)),
  item('fractions', 5, 'fractions-3', num('fr5', 'Write $\\frac{3}{8}$ as a decimal.', 0.375)),

  item('algebra', 0, 'language-1', num('al0', 'If $x = 4$, what is $3x$?', 12)),
  item('algebra', 1, 'algebra-1', num('al1', 'Solve for $x$: $3x + 5 = 20$', 5)),
  item('algebra', 2, 'algebra-1', num('al2', 'Solve for $x$: $2(x - 3) = 10$', 8)),
  item('algebra', 3, 'algebra-1c', num('al3', 'What is the slope of the line $y = 2x + 1$?', 2)),
  item('algebra', 4, 'algebra-2a', num('al4', '$x^2 - 5x + 6 = 0$ has two solutions. What is the larger one?', 3)),

  item('powers', 0, 'powers-1', num('pw0', '$2^5 = \;?$', 32)),
  item('powers', 1, 'powers-1', num('pw1', '$10^3 \\times 10^2 = 10^{?}$', 5)),
  item('powers', 2, 'powers-2', num('pw2', '$\\sqrt{144} = \;?$', 12)),
  item('powers', 3, 'algebra-2c', num('pw3', '$\\log_{10} 1000 = \;?$', 3)),

  item('geometry', 0, 'geometry-1', num('ge0', 'The three angles of any triangle add up to how many degrees?', 180)),
  item('geometry', 1, 'geometry-2', num('ge1', 'What is the area of a rectangle 7 units wide and 4 units tall?', 28)),
  item('geometry', 2, 'geometry-3', num('ge2', 'A right triangle has legs of length 3 and 4. How long is the longest side?', 5)),
  item('geometry', 3, 'geometry-4', ch('ge3', 'About how long is the circumference of a circle with diameter 10?', [['a', '20'], ['b', '31.4'], ['c', '78.5'], ['d', '100']], 'b')),

  item('digital-roots', 0, 'dr-intro', num('dr0', 'Add the digits of 4738, then add the digits of the answer, until one digit is left. What is it?', 4)),
  item('digital-roots', 1, 'dr-intro', num('dr1', 'The digital root of 4738 is 4. What is the digital root of 4738 + 9?', 4)),
  item('digital-roots', 2, 'dr-mod', num('dr2', 'What is the remainder when 47 is divided by 9?', 2)),
  item('digital-roots', 3, 'dr-mod', ch('dr3', 'Which statement is true?', [['a', '$7 + 5 \\equiv 3 \\pmod 9$'], ['b', '$7 + 5 \\equiv 2 \\pmod 9$'], ['c', '$7 + 5 \\equiv 12 \\pmod 9$ only']], 'a')),

  item('advanced', 0, 'trig-1', num('ad0', 'What is $\\sin 30^\\circ$? (as a decimal)', 0.5)),
  item('advanced', 1, 'calc-1', num('ad1', 'As $x$ gets closer and closer to 1, what does $\\dfrac{x^2 - 1}{x - 1}$ get closer to?', 2)),
  item('advanced', 2, 'calc-2', num('ad2', 'How fast is $x^2$ changing at $x = 3$? (its derivative there)', 6)),
  item('advanced', 3, 'calc-3', num('ad3', 'What is the area under $y = 2x$ between $x = 0$ and $x = 3$?', 9)),
];
