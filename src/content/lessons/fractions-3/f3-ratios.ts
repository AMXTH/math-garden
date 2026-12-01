import type { Lesson } from '../../types';
import { choice, explain, fraction, number, picked, story, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'f3-ratios', courseId: 'fractions-3', title: 'Ratios', art: 'balance',
  blurb: 'Comparing two amounts — the recipe of the world.',
  steps: [
    story('s1', 'A lemonade recipe: **2 cups of lemon juice** for every **3 cups of water**.\n\nMake more or less, it tastes the same — as long as you keep that relationship.', { title: 'The lemonade stand', art: 'measuring-cup' }),
    translate('s2', 'ratio', 'ratio',
      '“2 of these for every 3 of those.”', 'A *ratio* compares two amounts. It’s written $2 : 3$ (“two to three”) or as $\\frac{2}{3}$.'),
    number('s3', 'You make a double batch with 4 cups of lemon juice. How much water?', 6, { conceptId: 'ratio-scale', hints: ['Double both parts.'], misconceptions: [typed('add-instead', 5, 'Adding 2 to both parts changes the taste. A double batch **doubles** both: 2 → 4 and 3 → ?')], explanation: '$2:3 = 4:6$ — **6** cups of water.' }),
    fraction('s4', 'What fraction of the lemonade is lemon juice?', [2, 5], {
      conceptId: 'ratio-part-whole', hints: ['How many cups are in the whole batch?', '2 lemon + 3 water = 5 cups.'],
      misconceptions: [typed('part-part', '2/3', '$\\frac{2}{3}$ compares lemon to **water**. As a fraction of the **whole** drink, count all 5 cups.')],
      explanation: '2 of the 5 cups: $\\frac{2}{5}$.',
    }),
    number('s5', 'A class has boys and girls in the ratio $3 : 5$. There are 15 girls. How many boys?', 9, { conceptId: 'ratio-scale', hints: ['5 became 15: multiplied by 3.'], explanation: '$3:5 = 9:15$ — **9** boys.' }),
    choice('s6', 'Which ratio is the same as $2:3$?', [['a', '4 : 6'], ['b', '3 : 4'], ['c', '4 : 5'], ['d', '2 : 5']], 'a', {
      conceptId: 'ratio-scale', hints: ['Multiply both parts by the same number.'], misconceptions: [picked('add-one', 'b', 'Adding 1 to both parts doesn’t keep the ratio — 3:4 is a different recipe. Multiply instead.')], explanation: '$2 \\times 2 : 3 \\times 2 = 4:6$',
    }),
    explain('s7', 'Ratios scale by multiplying', 'Equivalent ratios work exactly like equivalent fractions: multiply (or divide) **both** parts by the same number.\n\n$2:3 = 4:6 = 6:9 = 20:30$'),
    number('s8', 'On a map, **1 cm stands for 5 km**. Two towns are 7 cm apart on the map. How far apart are they really, in km?', 35, { conceptId: 'ratio-scale', hints: ['Each cm is 5 km.'], explanation: '7 × 5 = **35 km**.' }),
    number('s9', 'Simplify the ratio $12:18$ to $2:?$', 3, { conceptId: 'ratio-scale', hints: ['Divide both by 6.'], explanation: '$12:18 = 2:3$' }),
  ],
};
export default lesson;
