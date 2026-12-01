import type { Lesson } from '../../types';
import { bar, explain, fraction, number, pie, translate, typed, widgetQ } from '../../build';

type F = { parts: number; shaded: number };

const lesson: Lesson = {
  id: 'f1-bigger-than-one', courseId: 'fractions-1', title: 'More Than a Whole', art: 'fraction-plate',
  blurb: 'Mixed numbers, improper fractions and whole numbers in disguise.',
  steps: [
    widgetQ('s1', 'You baked two pies, each cut into 4. You have one **whole** pie and some of the second.\n\nThe second pie has **3** slices left. Shade them.', pie(4, 0, { lockParts: true, showLabel: false }), (v: F) => v.shaded === 3,
      { conceptId: 'frac-mixed', hints: ['Shade 3 of the 4 slices.'], explanation: 'One whole pie plus $\\frac{3}{4}$ of another.' }),
    number('s2', 'Count every slice you have, across both pies. How many **quarters** is that?', 7, {
      conceptId: 'frac-mixed', hints: ['The whole pie is 4 quarters.', '4 + 3 = ?'], explanation: '4 quarters + 3 quarters = **7** quarters, or $\\frac{7}{4}$.',
    }),
    translate('s3', 'mixed-number', 'mixed number',
      '“One whole pie and three quarters of another.”',
      'A *mixed number* writes a whole number next to a fraction: $1\\frac{3}{4}$, read “one and three quarters”.\nIt is the same amount as the improper fraction $\\frac{7}{4}$.',
      'Type mixed numbers with a space: **1 3/4**.'),
    fraction('s4', 'Write $2\\frac{1}{3}$ as an improper fraction (in thirds).', [7, 3], {
      strict: true, conceptId: 'frac-mixed', hints: ['Each whole is 3 thirds. Two wholes are how many thirds?', '6 thirds + 1 third.'],
      misconceptions: [typed('mixed-glue', '21/3', 'It looks like the 2 and 1 got glued together into 21. Each whole is **3 thirds** — count them up.')],
      explanation: '2 wholes = 6 thirds, plus 1 third = $\\frac{7}{3}$.',
    }),
    explain('s5', 'Mixed → improper', 'Multiply the whole number by the denominator (that’s how many pieces the wholes make), then add the extra pieces.\n\n$2\\frac{1}{3} = \\frac{2 \\times 3 + 1}{3} = \\frac{7}{3}$'),
    fraction('s6', 'Now go the other way: write $\\frac{11}{4}$ as a mixed number.', [11, 4], {
      conceptId: 'frac-mixed', inputHint: 'Type it like 2 3/4 (with a space).', hints: ['How many whole groups of 4 fit in 11?', 'Two groups of 4 make 8, with 3 left over.'],
      explanation: '11 quarters = 8 quarters (2 wholes) + 3 quarters: $2\\frac{3}{4}$.',
    }),
    number('s7', '$\\frac{12}{4}$ is a whole number in disguise. Which one?', 3, {
      conceptId: 'frac-whole', hints: ['How many groups of 4 quarters are there in 12 quarters?'], explanation: '12 quarters make exactly **3** wholes.',
    }),
    widgetQ('s8', 'Build $\\frac{6}{6}$ on this bar.', bar(3, 0, { showLabel: true }), (v: F) => v.parts === 6 && v.shaded === 6,
      { conceptId: 'frac-whole', hints: ['Six pieces, all shaded.'], explanation: '$\\frac{6}{6}$ is the whole bar: exactly 1.' }),
    translate('s9', 'fraction-bar-division', 'the fraction bar means divide',
      'Sharing **a** things equally among **b** people.',
      'The line in $\\frac{a}{b}$ is also a division sign: $\\frac{a}{b} = a \\div b$.\nThat’s why $\\frac{12}{4} = 12 \\div 4 = 3$.',
      'Three pizzas shared by 4 people: each gets $\\frac{3}{4}$ of a pizza.'),
    fraction('s10', '5 friends share 2 pizzas equally. What fraction of a pizza does each friend get?', [2, 5], {
      conceptId: 'frac-division', hints: ['Sharing 2 among 5 is $2 \\div 5$.'],
      misconceptions: [typed('flipped', '5/2', 'That would give each friend two and a half pizzas! Sharing 2 pizzas among 5 people is $2 \\div 5$.')],
      explanation: '$2 \\div 5 = \\frac{2}{5}$ of a pizza each.',
    }),
  ],
};
export default lesson;
