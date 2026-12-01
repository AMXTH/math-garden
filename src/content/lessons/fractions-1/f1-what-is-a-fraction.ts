import type { Lesson } from '../../types';
import { bar, choice, explain, fraction, number, picked, pie, translate, typed, widgetQ } from '../../build';

type F = { parts: number; shaded: number };

const lesson: Lesson = {
  id: 'f1-what-is-a-fraction', courseId: 'fractions-1', title: 'Pieces of a Whole', art: 'fraction-plate',
  blurb: 'Snap, shade and name your first fractions.',
  steps: [
    widgetQ('s1', 'This bar is a whole chocolate bar, snapped into **4 equal pieces**.\n\nYou eat **3** of them. Tap to shade what you ate.',
      bar(4, 0, { lockParts: true, showLabel: false }), (v: F) => v.parts === 4 && v.shaded === 3,
      { conceptId: 'frac-meaning', hints: ['Tap three of the pieces.'], explanation: 'Three of the four equal pieces are shaded.' }),
    explain('s2', 'You just made a fraction',
      'A **fraction** describes some equal pieces of a whole.\n\nYou ate **3** pieces out of **4** equal pieces. Mathematicians write that as $\\frac{3}{4}$, or 3/4 on one line, and say "three quarters" or "three fourths".',
      { widget: bar(4, 3, { lockParts: true }), art: 'fraction-plate' }),
    translate('s3', 'numerator-denominator', 'numerator & denominator',
      '**How many equal pieces** the whole is cut into, and **how many of them** you have.',
      'In $\\frac{3}{4}$ the bottom number, **4**, is the *denominator* — it names the size of the piece.\nThe top number, **3**, is the *numerator* — it counts the pieces.',
      'Memory trick: **d**enominator is **d**own below.'),
    widgetQ('s4', 'This pizza is cut into 6 equal slices. Shade $\\frac{2}{6}$ of it.',
      pie(6, 0, { lockParts: true, showLabel: false }), (v: F) => v.shaded === 2,
      { conceptId: 'frac-meaning', hints: ['The bottom number says how many slices there are. The top says how many to shade.'], explanation: '$\\frac{2}{6}$ means 2 of the 6 equal slices.' }),
    fraction('s5', 'A pizza is cut into **8** equal slices. You take **3**.\n\nWhat fraction of the pizza is **left**?', [5, 8], {
      conceptId: 'frac-meaning', inputHint: 'Use the / key to make a fraction.',
      hints: ['How many slices are still there?', 'There are still 8 − 3 = 5 slices, out of 8.'],
      misconceptions: [typed('took-not-left', '3/8', 'That’s the part you **took**. The question asks what’s **left** on the plate.', pie(8, 5, { lockParts: true }))],
      explanation: '8 − 3 = 5 slices are left, out of 8 equal slices: $\\frac{5}{8}$.', explanationWidget: pie(8, 5, { lockParts: true }),
    }),
    widgetQ('s6', 'Build a bar that shows $\\frac{2}{5}$. Use + and − to change how many pieces it has, then shade.',
      bar(2, 0, { showLabel: false }), (v: F) => v.parts === 5 && v.shaded === 2,
      { conceptId: 'frac-meaning', hints: ['First make the bottom number: 5 pieces.', 'Then shade the top number: 2 pieces.'], explanation: 'Cut into 5 equal pieces, shade 2: $\\frac{2}{5}$.' }),
    choice('s7', 'Which piece is bigger: $\\frac{1}{3}$ of a bar, or $\\frac{1}{5}$ of the same bar?', [['a', '$\\frac{1}{3}$'], ['b', '$\\frac{1}{5}$'], ['c', 'They’re the same']], 'a', {
      conceptId: 'frac-unit-compare',
      hints: ['Picture sharing one bar between 3 people, and then between 5 people.'],
      misconceptions: [picked('bigger-denominator', 'b', '5 is bigger than 3 — but here 5 is **how many pieces** the bar is cut into. More pieces means **smaller** pieces.', bar(3, 1, { lockParts: true, compareWith: [1, 5] }))],
      explanation: 'Cutting the same bar into more pieces makes each piece smaller, so $\\frac{1}{3} > \\frac{1}{5}$.',
      explanationWidget: bar(3, 1, { lockParts: true, compareWith: [1, 5] }),
    }),
    explain('s8', 'Bigger bottom, smaller piece', 'The denominator works backwards from what you might expect: **the bigger the bottom number, the smaller each piece.**\n\nPlay with the bar: keep 1 piece shaded and add more pieces. Watch the shaded part shrink.', { widget: bar(2, 1) }),
    number('s9', 'How many $\\frac{1}{4}$ pieces make **one whole** bar?', 4, {
      conceptId: 'frac-whole', hints: ['A quarter is one of 4 equal pieces.'], explanation: 'Four quarters make a whole: $\\frac{4}{4} = 1$.', widget: bar(4, 4, { lockParts: true }),
    }),
    number('s10', 'If you shade **all** the pieces, $\\frac{7}{7}$ of a bar, how many whole bars is that?', 1, {
      conceptId: 'frac-whole', hints: ['7 out of 7 pieces is… all of them.'], explanation: 'Any fraction with the same top and bottom is one whole: $\\frac{7}{7} = 1$.',
    }),
    fraction('s11', 'A day has **24** hours. You sleep for **8** of them.\n\nWhat fraction of the day do you sleep?', [8, 24], {
      conceptId: 'frac-meaning', hints: ['The whole is the day: 24 hours.', 'You have 8 of those 24 hours.'],
      explanation: '8 of 24 hours is $\\frac{8}{24}$. (That’s the same amount as $\\frac{1}{3}$ — you’ll see why in the next lesson.)',
    }),
  ],
};
export default lesson;
