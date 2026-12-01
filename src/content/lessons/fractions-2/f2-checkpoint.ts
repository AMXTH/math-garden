import type { Lesson } from '../../types';
import { choice, fraction, fracEq, number, story } from '../../build';

const lesson: Lesson = {
  id: 'f2-checkpoint', courseId: 'fractions-2', title: 'Checkpoint: Fraction Operations', art: 'key',
  blurb: 'All four operations, mixed together.',
  steps: [
    story('s0', 'Four operations, one checkpoint. For each one, ask yourself first: *do the pieces need to match?*', { title: 'Checkpoint' }),
    fraction('s1', '$\\frac{2}{9} + \\frac{5}{9}$', [7, 9], { conceptId: 'frac-add-like', hints: ['Same pieces.'], explanation: '$\\frac{7}{9}$' }),
    fraction('s2', '$\\frac{1}{2} + \\frac{2}{5}$', [9, 10], { conceptId: 'frac-add-unlike', hints: ['Tenths.'], misconceptions: [fracEq('add-tops-bottoms', [3, 7], 'Different-sized pieces — rename in tenths first.')], explanation: '$\\frac{5}{10} + \\frac{4}{10} = \\frac{9}{10}$' }),
    fraction('s3', '$\\frac{7}{8} - \\frac{1}{4}$', [5, 8], { conceptId: 'frac-sub', hints: ['$\\frac{1}{4} = \\frac{2}{8}$'], explanation: '$\\frac{7}{8} - \\frac{2}{8} = \\frac{5}{8}$' }),
    fraction('s4', '$\\frac{4}{5} \\times \\frac{1}{2}$', [2, 5], { conceptId: 'frac-mul', hints: ['Half of four fifths.'], explanation: '$\\frac{4}{10} = \\frac{2}{5}$' }),
    number('s5', '$4 \\div \\frac{1}{2}$', 8, { conceptId: 'frac-div', hints: ['How many halves in 4 wholes?'], explanation: '**8** halves.' }),
    fraction('s6', '$\\frac{2}{3} \\div \\frac{4}{9}$', [3, 2], { conceptId: 'frac-div', hints: ['Multiply by $\\frac{9}{4}$.'], explanation: '$\\frac{2}{3} \\times \\frac{9}{4} = \\frac{18}{12} = \\frac{3}{2}$' }),
    choice('s7', 'Which needs a common denominator?', [['a', 'Adding fractions'], ['b', 'Multiplying fractions'], ['c', 'Both']], 'a', {
      conceptId: 'frac-ops', hints: ['Think about the area grid.'], explanation: 'Adding and subtracting need same-sized pieces. Multiplying finds an overlap, so it doesn’t.',
    }),
    fraction('s8', 'A recipe uses $\\frac{3}{4}$ cup of sugar. You make **half** the recipe. How much sugar?', [3, 8], { conceptId: 'frac-mul', hints: ['Half of three quarters.'], explanation: '$\\frac{1}{2} \\times \\frac{3}{4} = \\frac{3}{8}$ cup.' }),
  ],
};
export default lesson;
