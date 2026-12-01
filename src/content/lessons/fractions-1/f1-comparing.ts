import type { Lesson } from '../../types';
import { bar, choice, explain, order, picked, translate } from '../../build';

const lesson: Lesson = {
  id: 'f1-comparing', courseId: 'fractions-1', title: 'Which Is Bigger?', art: 'balance',
  blurb: 'Four honest ways to compare fractions — no guessing.',
  steps: [
    choice('s1', 'Which is bigger: $\\frac{5}{8}$ or $\\frac{3}{8}$?', [['a', '$\\frac{5}{8}$'], ['b', '$\\frac{3}{8}$']], 'a', {
      conceptId: 'frac-compare', hints: ['Same-sized pieces (eighths). Which has more of them?'], explanation: 'Same denominator means same-sized pieces, so just count: 5 eighths beat 3 eighths.',
    }),
    explain('s2', 'Method 1: same bottom', 'When the denominators match, the pieces are the same size. **Compare the tops.**', { widget: bar(8, 5, { lockParts: true, compareWith: [3, 8] }) }),
    choice('s3', 'Which is bigger: $\\frac{3}{5}$ or $\\frac{3}{7}$?', [['a', '$\\frac{3}{5}$'], ['b', '$\\frac{3}{7}$']], 'a', {
      conceptId: 'frac-compare', hints: ['Both have 3 pieces. Which pieces are bigger: fifths or sevenths?'],
      misconceptions: [picked('bigger-denominator', 'b', '7 is more than 5 — but it means the whole is cut into **more, smaller** pieces. Three small pieces are less than three big ones.', bar(5, 3, { lockParts: true, compareWith: [3, 7] }))],
      explanation: 'Same number of pieces, but fifths are bigger than sevenths: $\\frac{3}{5} > \\frac{3}{7}$.',
    }),
    explain('s4', 'Method 2: same top', 'When the numerators match, you have the same **number** of pieces. The one with **bigger pieces** (the smaller denominator) wins.'),
    choice('s5', 'Is $\\frac{4}{9}$ more or less than one half?', [['a', 'Less than ½'], ['b', 'More than ½'], ['c', 'Exactly ½']], 'a', {
      conceptId: 'frac-benchmark', hints: ['Half of 9 is 4½.'], explanation: 'Half of 9 pieces would be 4½. You have 4 — just under half.',
    }),
    choice('s6', 'Use one half as a stepping stone. Which is bigger: $\\frac{4}{9}$ or $\\frac{5}{8}$?', [['a', '$\\frac{4}{9}$'], ['b', '$\\frac{5}{8}$']], 'b', {
      conceptId: 'frac-benchmark', hints: ['Is each one more or less than half?'], explanation: '$\\frac{4}{9}$ is under half; $\\frac{5}{8}$ is over half (half of 8 is 4). So $\\frac{5}{8}$ is bigger.',
    }),
    explain('s7', 'Method 3: a benchmark', 'Sometimes you don’t need exact sizes. Compare each fraction to a friendly **benchmark** like $\\frac{1}{2}$ or $1$. If one is below and the other above, you’re done.'),
    translate('s8', 'inequality-signs', '< and >',
      '“smaller than” and “bigger than”.',
      '$a < b$ means *a is less than b*; $a > b$ means *a is greater than b*. The open mouth faces the bigger number.',
      '$\\frac{3}{7} < \\frac{3}{5}$ and $\\frac{5}{8} > \\frac{1}{2}$'),
    choice('s9', 'Which is bigger: $\\frac{5}{6}$ or $\\frac{7}{9}$? (Hint: rename both in eighteenths.)', [['a', '$\\frac{5}{6}$'], ['b', '$\\frac{7}{9}$']], 'a', {
      conceptId: 'frac-compare', hints: ['$\\frac{5}{6} = \\frac{15}{18}$', '$\\frac{7}{9} = \\frac{14}{18}$'], explanation: '$\\frac{15}{18} > \\frac{14}{18}$, so $\\frac{5}{6} > \\frac{7}{9}$.',
    }),
    explain('s10', 'Method 4: common denominator', 'When nothing else works, rename both fractions so they have the **same denominator**. Then you’re back to Method 1.\n\nA common denominator that always works: multiply the two bottoms together.'),
    order('s11', 'Put these in order from **smallest to biggest**.', [['h', '$\\frac{1}{2}$'], ['t', '$\\frac{1}{3}$'], ['f', '$\\frac{3}{4}$'], ['e', '$\\frac{1}{8}$']], ['e', 't', 'h', 'f'], {
      conceptId: 'frac-compare', hints: ['Three of them have a top of 1 — the bigger the bottom, the smaller they are.', '$\\frac{3}{4}$ is more than a half.'],
      explanation: '$\\frac{1}{8} < \\frac{1}{3} < \\frac{1}{2} < \\frac{3}{4}$',
    }),
    choice('s12', '$\\frac{2}{3}$ ☐ $\\frac{3}{5}$ — which sign goes in the box?', [['a', '<'], ['b', '>'], ['c', '=']], 'b', {
      conceptId: 'frac-compare', hints: ['Rename both in fifteenths.', '$\\frac{10}{15}$ vs $\\frac{9}{15}$'], explanation: '$\\frac{2}{3} = \\frac{10}{15}$ and $\\frac{3}{5} = \\frac{9}{15}$, so $\\frac{2}{3} > \\frac{3}{5}$.',
    }),
  ],
};
export default lesson;
