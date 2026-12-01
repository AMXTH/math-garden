import type { Lesson } from '../../types';
import { choice, explain, fraction, number, translate, typed, widgetQ } from '../../build';

type NL = { points: number[] };
const at = (x: number) => (v: NL) => Math.abs((v.points[0] ?? -99) - x) < 1e-9;

const lesson: Lesson = {
  id: 'f1-number-line', courseId: 'fractions-1', title: 'Fractions Have Addresses', art: 'number-ruler',
  blurb: 'Every fraction is a point on the number line.',
  steps: [
    widgetQ('s1', 'This line runs from 0 to 1, cut into **4 equal steps**.\n\nPlace a point at $\\frac{3}{4}$.', { type: 'numberLine', props: { min: 0, max: 1, step: 0.25, denominator: 4 } }, at(0.75),
      { conceptId: 'frac-line', hints: ['Each step is one quarter.', 'Take three steps from 0.'], explanation: 'Three quarter-steps from 0 lands on $\\frac{3}{4}$.' }),
    explain('s2', 'A fraction is a place', 'On a bar, a fraction is an amount you shade. On a number line it’s a **location**: the denominator tells you how many equal steps fit between 0 and 1, and the numerator tells you how many steps to take.'),
    widgetQ('s3', 'Now the line is cut into **thirds**. Place $\\frac{2}{3}$.', { type: 'numberLine', props: { min: 0, max: 1, step: 1 / 3, denominator: 3 } }, at(2 / 3),
      { conceptId: 'frac-line', hints: ['Three equal steps between 0 and 1.'], explanation: 'Two of the three steps: $\\frac{2}{3}$.' }),
    widgetQ('s4', 'Fractions don’t stop at 1. This line goes to **2** in quarter steps. Place $\\frac{5}{4}$.', { type: 'numberLine', props: { min: 0, max: 2, step: 0.25, denominator: 4 } }, at(1.25),
      { conceptId: 'frac-line', hints: ['Four quarter-steps reach 1.', 'One more step past 1.'], explanation: '$\\frac{5}{4}$ is five quarter-steps: one past the 1.' }),
    translate('s5', 'improper-fraction', 'improper fraction',
      'More pieces than make a whole — **past the 1** on the line.',
      'A fraction whose numerator is bigger than (or equal to) its denominator, like $\\frac{5}{4}$, is called *improper*. Nothing is wrong with it — the name is just old-fashioned.'),
    number('s6', 'On a line from 0 to 1 cut into **5** equal steps, how many steps from 0 is $\\frac{3}{5}$?', 3, {
      conceptId: 'frac-line', hints: ['The numerator counts the steps.'], explanation: '3 steps of size $\\frac{1}{5}$.',
    }),
    choice('s7', 'Which point is **closer to 0**: $\\frac{1}{8}$ or $\\frac{1}{3}$?', [['a', '$\\frac{1}{8}$'], ['b', '$\\frac{1}{3}$']], 'a', {
      conceptId: 'frac-unit-compare', hints: ['Which step is smaller: an eighth or a third?'], explanation: 'An eighth is a smaller step than a third, so $\\frac{1}{8}$ sits closer to 0.',
      explanationWidget: { type: 'numberLine', props: { min: 0, max: 1, step: 1 / 24, labelEvery: 24, marks: [{ at: 1 / 8, label: '1/8', color: 'var(--signal)' }, { at: 1 / 3, label: '1/3', color: 'var(--cobalt)' }] } },
    }),
    widgetQ('s8', 'Find **halfway** between 0 and 1 on this line of eighths.', { type: 'numberLine', props: { min: 0, max: 1, step: 0.125, denominator: 8 } }, at(0.5),
      { conceptId: 'frac-equivalent', hints: ['How many eighths are in a half?'], explanation: '$\\frac{4}{8}$ — the same point as $\\frac{1}{2}$.' }),
    fraction('s9', 'A path is 1 mile long. You’ve walked $\\frac{3}{8}$ of a mile. What fraction of the path is **left**?', [5, 8], {
      conceptId: 'frac-line', hints: ['The whole path is $\\frac{8}{8}$.', '$\\frac{8}{8} - \\frac{3}{8}$'],
      misconceptions: [typed('walked-not-left', '3/8', 'That’s how far you’ve walked. How much path is ahead of you?')],
      explanation: '$\\frac{8}{8} - \\frac{3}{8} = \\frac{5}{8}$ of the path is left.',
    }),
  ],
};
export default lesson;
