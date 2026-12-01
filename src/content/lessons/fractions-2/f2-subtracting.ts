import type { Lesson } from '../../types';
import { explain, fraction, translate, typed, widgetQ } from '../../build';

const lesson: Lesson = {
  id: 'f2-subtracting', courseId: 'fractions-2', title: 'Taking Away', art: 'number-ruler',
  blurb: 'Subtraction is the same recipe in reverse.',
  steps: [
    fraction('s1', '$\\frac{5}{8} - \\frac{2}{8} = \;?$', [3, 8], {
      conceptId: 'frac-sub', hints: ['Eighths minus eighths are eighths.'], misconceptions: [typed('sub-bottoms', '3/0', 'Subtracting the bottoms would leave pieces of size zero! Keep the eighths, subtract the tops.')],
      explanation: '$\\frac{5 - 2}{8} = \\frac{3}{8}$',
    }),
    fraction('s2', '$\\frac{3}{4} - \\frac{1}{2} = \;?$', [1, 4], {
      conceptId: 'frac-sub', hints: ['Rename the half in quarters first.', '$\\frac{3}{4} - \\frac{2}{4}$'],
      misconceptions: [typed('sub-tops-bottoms', '2/2', 'That’s 1 — more than you started with! Rename ½ as quarters first.')],
      explanation: '$\\frac{3}{4} - \\frac{2}{4} = \\frac{1}{4}$',
    }),
    explain('s3', 'Same recipe', 'Subtracting fractions works exactly like adding: make the pieces the same size, then subtract the tops.'),
    fraction('s4', '$\\frac{5}{6} - \\frac{1}{4} = \;?$', [7, 12], { conceptId: 'frac-sub', hints: ['Twelfths.', '$\\frac{10}{12} - \\frac{3}{12}$'], explanation: '$\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$' }),
    widgetQ('s5', 'Start at $\\frac{7}{8}$ and jump back $\\frac{3}{8}$. Place a point where you land.', { type: 'numberLine', props: { min: 0, max: 1, step: 0.125, denominator: 8, marks: [{ at: 0.875, label: '7/8' }] } },
      (v: { points: number[] }) => Math.abs((v.points[0] ?? -1) - 0.5) < 1e-9,
      { conceptId: 'frac-sub', hints: ['Three eighth-steps to the left of 7/8.'], explanation: '$\\frac{7}{8} - \\frac{3}{8} = \\frac{4}{8} = \\frac{1}{2}$' }),
    fraction('s6', '$1 - \\frac{2}{5} = \;?$', [3, 5], { conceptId: 'frac-sub', hints: ['Write 1 as $\\frac{5}{5}$.'], explanation: '$\\frac{5}{5} - \\frac{2}{5} = \\frac{3}{5}$' }),
    fraction('s7', '$2\\frac{1}{4} - \\frac{3}{4} = \;?$', [3, 2], {
      conceptId: 'frac-sub', hints: ['Turn $2\\frac{1}{4}$ into quarters: 9 quarters.', '$\\frac{9}{4} - \\frac{3}{4}$'], explanation: '$\\frac{9}{4} - \\frac{3}{4} = \\frac{6}{4} = 1\\frac{1}{2}$',
    }),
    translate('s8', 'difference', 'difference',
      'How far apart two amounts are.', 'The *difference* is the result of subtraction. The difference between $\\frac{3}{4}$ and $\\frac{1}{2}$ is $\\frac{1}{4}$.'),
    fraction('s9', 'A fuel tank is $\\frac{7}{10}$ full. A trip uses $\\frac{1}{5}$ of a tank. How full is it now?', [1, 2], {
      conceptId: 'frac-sub', hints: ['$\\frac{1}{5} = \\frac{2}{10}$'], explanation: '$\\frac{7}{10} - \\frac{2}{10} = \\frac{5}{10} = \\frac{1}{2}$ a tank.',
    }),
  ],
};
export default lesson;
