import type { Lesson } from '../../types';
import { bar, choice, explain, fraction, number, translate, typed, widgetQ } from '../../build';

type F = { parts: number; shaded: number };
const topsAndBottoms = (wrong: string, size: string) =>
  typed('add-tops-bottoms', wrong, `Adding the bottoms would change the **size** of the pieces. ${size} plus ${size} are still ${size} — just count them.`);

const lesson: Lesson = {
  id: 'f2-adding-same', courseId: 'fractions-2', title: 'Adding Same-Size Pieces', art: 'fraction-plate',
  blurb: 'Fifths plus fifths are still fifths.',
  steps: [
    widgetQ('s1', 'You paint $\\frac{1}{5}$ of a fence in the morning and $\\frac{2}{5}$ more in the afternoon.\n\nShade how much of the fence is painted.', bar(5, 0, { lockParts: true, showLabel: false }), (v: F) => v.shaded === 3,
      { conceptId: 'frac-add-like', hints: ['1 fifth, then 2 more fifths.'], explanation: '1 fifth + 2 fifths = 3 fifths of the fence.' }),
    fraction('s2', 'So $\\frac{1}{5} + \\frac{2}{5} = \;?$', [3, 5], {
      conceptId: 'frac-add-like', hints: ['You shaded it a moment ago.'], misconceptions: [topsAndBottoms('3/10', 'fifths')],
      explanation: '$\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}$. The pieces are fifths before and after.',
    }),
    explain('s3', 'Count the pieces; keep the size', '3 apples + 2 apples = 5 apples. Not “5 double-apples”.\n\nFractions work the same way: the **denominator is the name of the piece** (fifths, eighths…). When the pieces match, add the tops and keep the name.\n\n$\\frac{1}{5} + \\frac{2}{5} = \\frac{1 + 2}{5} = \\frac{3}{5}$'),
    fraction('s4', '$\\frac{3}{8} + \\frac{4}{8} = \;?$', [7, 8], { conceptId: 'frac-add-like', hints: ['Eighths plus eighths make eighths.'], misconceptions: [topsAndBottoms('7/16', 'eighths')], explanation: '$\\frac{7}{8}$' }),
    fraction('s5', '$\\frac{5}{6} + \\frac{4}{6} = \;?$', [9, 6], {
      conceptId: 'frac-add-like', hints: ['Add the tops. The answer can be bigger than 1.'], misconceptions: [topsAndBottoms('9/12', 'sixths')],
      explanation: '$\\frac{9}{6}$, which is the same as $\\frac{3}{2}$ or $1\\frac{1}{2}$ — more than a whole.', explanationWidget: bar(6, 6, { lockParts: true, compareWith: [3, 6] }),
    }),
    translate('s6', 'sum', 'sum',
      'What you get when you put amounts together.',
      'The *sum* is the result of addition. In $\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}$, the sum is $\\frac{3}{5}$.'),
    number('s7', 'Fill in the missing top: $\\frac{2}{7} + \\frac{?}{7} = \\frac{6}{7}$', 4, { conceptId: 'frac-add-like', hints: ['2 + ? = 6'], explanation: '2 + **4** = 6.' }),
    fraction('s8', 'You drink $\\frac{3}{10}$ of a bottle of water in the morning and $\\frac{4}{10}$ in the afternoon. How much of the bottle did you drink?', [7, 10], {
      conceptId: 'frac-add-like', hints: ['Tenths plus tenths.'], misconceptions: [topsAndBottoms('7/20', 'tenths')], explanation: '$\\frac{7}{10}$ of the bottle.',
    }),
    choice('s9', '$\\frac{1}{4} + \\frac{1}{4} = \;?$', [['a', '$\\frac{1}{2}$'], ['b', '$\\frac{2}{8}$'], ['c', '$\\frac{1}{8}$']], 'a', {
      conceptId: 'frac-add-like', hints: ['Two quarters…'], explanation: '$\\frac{2}{4}$, which simplifies to $\\frac{1}{2}$. Two quarters make a half.',
    }),
  ],
};
export default lesson;
