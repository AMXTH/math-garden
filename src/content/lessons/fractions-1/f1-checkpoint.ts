import type { Lesson } from '../../types';
import { choice, fraction, number, story, typed, widgetQ } from '../../build';

const lesson: Lesson = {
  id: 'f1-checkpoint', courseId: 'fractions-1', title: 'Checkpoint: Fraction Sense', art: 'key',
  blurb: 'A mixed set to lock in everything so far.',
  steps: [
    story('s0', 'No new ideas here — just a chance to show yourself what you now know. Take your time. Hints are there if you want them.', { title: 'Checkpoint' }),
    fraction('s1', 'A cake is cut into 12 equal pieces. 5 are eaten. What fraction is **left**?', [7, 12], {
      conceptId: 'frac-meaning', hints: ['12 − 5 = ?'], misconceptions: [typed('eaten', '5/12', 'That’s what was eaten. What’s still on the plate?')], explanation: '$\\frac{7}{12}$ is left.',
    }),
    number('s2', '$\\frac{3}{5} = \\frac{?}{20}$', 12, { conceptId: 'frac-equivalent', hints: ['5 × 4 = 20.'], explanation: '$\\frac{3 \\times 4}{5 \\times 4} = \\frac{12}{20}$' }),
    fraction('s3', 'Write $\\frac{18}{24}$ in simplest form.', [3, 4], { strict: true, conceptId: 'frac-simplify', hints: ['6 divides both 18 and 24.'], explanation: '$\\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$' }),
    choice('s4', 'Which is bigger: $\\frac{7}{10}$ or $\\frac{2}{3}$?', [['a', '$\\frac{7}{10}$'], ['b', '$\\frac{2}{3}$']], 'a', {
      conceptId: 'frac-compare', hints: ['Rename both in thirtieths.'], explanation: '$\\frac{21}{30} > \\frac{20}{30}$, so $\\frac{7}{10}$ is bigger — just barely.',
    }),
    widgetQ('s5', 'Place $\\frac{3}{2}$ on the line.', { type: 'numberLine', props: { min: 0, max: 2, step: 0.5, denominator: 2 } }, (v: { points: number[] }) => Math.abs((v.points[0] ?? -1) - 1.5) < 1e-9,
      { conceptId: 'frac-line', hints: ['Three half-steps from 0.'], explanation: '$\\frac{3}{2} = 1\\frac{1}{2}$, halfway between 1 and 2.' }),
    fraction('s6', 'Write $3\\frac{2}{5}$ as an improper fraction.', [17, 5], { strict: true, conceptId: 'frac-mixed', hints: ['3 wholes = 15 fifths.'], explanation: '$\\frac{3 \\times 5 + 2}{5} = \\frac{17}{5}$' }),
    fraction('s7', '4 people share 3 sandwiches equally. How much does each person get?', [3, 4], {
      conceptId: 'frac-division', hints: ['$3 \\div 4$'], misconceptions: [typed('flip', '4/3', 'That’s more than one sandwich each — but there are fewer sandwiches than people.')], explanation: '$3 \\div 4 = \\frac{3}{4}$ of a sandwich each.',
    }),
    choice('s8', 'Which of these equals 1?', [['a', '$\\frac{9}{9}$'], ['b', '$\\frac{1}{9}$'], ['c', '$\\frac{9}{1}$'], ['d', '$\\frac{0}{9}$']], 'a', {
      conceptId: 'frac-whole', hints: ['All the pieces of one whole.'], explanation: 'Nine ninths is the whole thing: 1. ($\\frac{9}{1}$ is nine wholes!)',
    }),
  ],
};
export default lesson;
