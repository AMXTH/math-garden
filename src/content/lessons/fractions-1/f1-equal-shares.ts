import type { Lesson } from '../../types';
import { bar, choice, explain, fraction, number, picked, translate, typed, widgetQ } from '../../build';

type F = { parts: number; shaded: number };

const lesson: Lesson = {
  id: 'f1-equal-shares', courseId: 'fractions-1', title: 'Same Amount, Different Names', art: 'measuring-cup',
  blurb: 'Why ½, 2/4 and 4/8 are the same thing.',
  steps: [
    widgetQ('s1', 'The **blue** bar shows $\\frac{1}{2}$.\n\nMake the red bar show **the same amount**, but cut into **4** pieces.',
      bar(2, 0, { compareWith: [1, 2] }), (v: F) => v.parts === 4 && v.shaded === 2,
      { conceptId: 'frac-equivalent', hints: ['Press + until the red bar has 4 pieces.', 'Now shade until the red reaches as far as the blue.'], explanation: '2 of 4 pieces covers exactly half: $\\frac{2}{4} = \\frac{1}{2}$.' }),
    widgetQ('s2', 'Same idea, now with **8** pieces. Match the blue half.',
      bar(4, 0, { compareWith: [1, 2] }), (v: F) => v.parts === 8 && v.shaded === 4,
      { conceptId: 'frac-equivalent', hints: ['Make 8 pieces.', 'Half of 8 is 4.'], explanation: '$\\frac{4}{8}$ covers half the bar too.' }),
    explain('s3', 'One amount, many names',
      '$\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8}$\n\nCutting **every** piece in two **doubles both numbers** — twice as many pieces in the whole, twice as many shaded — but the amount doesn’t change.'),
    translate('s4', 'equivalent', 'equivalent fractions',
      'The **same amount**, just cut into a different number of pieces.',
      'Fractions are *equivalent* when they name the same amount: $\\frac{1}{2} = \\frac{2}{4}$.\nYou can multiply (or divide) the top and bottom by the **same** number without changing the amount.',
      '$\\frac{1}{2} = \\frac{1 \\times 3}{2 \\times 3} = \\frac{3}{6}$'),
    number('s5', 'Fill in the missing number:\n\n$\\frac{2}{3} = \\frac{?}{6}$', 4, {
      conceptId: 'frac-equivalent', hints: ['How did 3 become 6?', '3 was multiplied by 2. Do the same to the top.'],
      misconceptions: [typed('add-instead', 5, 'It looks like you **added** 3 to the top (because 3 + 3 = 6 on the bottom). Equivalent fractions come from **multiplying** both numbers — cutting every piece the same way.')],
      explanation: '$3 \\times 2 = 6$, so the top becomes $2 \\times 2 = 4$: $\\frac{2}{3} = \\frac{4}{6}$.',
      explanationWidget: bar(6, 4, { lockParts: true, compareWith: [2, 3] }),
    }),
    widgetQ('s6', 'Drop a point at $\\frac{2}{4}$ on this number line. Where does it land?',
      { type: 'numberLine', props: { min: 0, max: 1, step: 0.25, denominator: 4, marks: [{ at: 0.5, label: '½', color: 'var(--cobalt)' }] } },
      (v: { points: number[] }) => Math.abs((v.points[0] ?? -1) - 0.5) < 1e-9,
      { conceptId: 'frac-equivalent', hints: ['Count two quarter-steps from 0.'], explanation: '$\\frac{2}{4}$ lands exactly on $\\frac{1}{2}$ — two names, one spot.' }),
    fraction('s7', 'Write $\\frac{6}{8}$ using the **smallest** numbers you can.', [3, 4], {
      strict: true, conceptId: 'frac-simplify',
      hints: ['Is there a number that divides both 6 and 8?', 'Both are even: divide each by 2.'],
      misconceptions: [typed('not-simplified', '6/8', 'That’s the same fraction — try dividing the top and bottom by the same number.')],
      explanation: 'Divide top and bottom by 2: $\\frac{6 \\div 2}{8 \\div 2} = \\frac{3}{4}$.',
    }),
    translate('s8', 'simplest-form', 'simplest form',
      'Using the **biggest pieces** possible to describe the amount.',
      'A fraction is in *simplest form* (or *lowest terms*) when no whole number bigger than 1 divides both top and bottom.',
      '$\\frac{8}{24} = \\frac{1}{3}$ — remember your sleep?'),
    choice('s9', 'Which of these is **not** equal to $\\frac{1}{2}$?', [['a', '$\\frac{3}{6}$'], ['b', '$\\frac{5}{10}$'], ['c', '$\\frac{4}{6}$'], ['d', '$\\frac{50}{100}$']], 'c', {
      conceptId: 'frac-equivalent', hints: ['For a half, the top is exactly half of the bottom.'],
      explanation: 'Half of 6 is 3, not 4. So $\\frac{4}{6}$ is more than a half (it’s $\\frac{2}{3}$).',
    }),
    number('s10', 'Now a real method for comparing $\\frac{3}{4}$ and $\\frac{2}{3}$.\n\nFirst, rename $\\frac{3}{4}$ in **twelfths**: $\\frac{3}{4} = \\frac{?}{12}$', 9, {
      conceptId: 'frac-compare', hints: ['4 × 3 = 12. Do the same to the top.'], explanation: '$\\frac{3}{4} = \\frac{3 \\times 3}{4 \\times 3} = \\frac{9}{12}$',
    }),
    number('s11', 'Now rename $\\frac{2}{3}$ in twelfths: $\\frac{2}{3} = \\frac{?}{12}$', 8, {
      conceptId: 'frac-compare', hints: ['3 × 4 = 12.'], explanation: '$\\frac{2}{3} = \\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$',
    }),
    choice('s12', 'So which is bigger?', [['a', '$\\frac{3}{4}$'], ['b', '$\\frac{2}{3}$']], 'a', {
      conceptId: 'frac-compare', hints: ['Compare 9 twelfths with 8 twelfths.'],
      misconceptions: [picked('compare-guess', 'b', 'Look at your renamed fractions: 9 twelfths versus 8 twelfths. Same-sized pieces — so just compare how many.')],
      explanation: '$\\frac{9}{12} > \\frac{8}{12}$, so $\\frac{3}{4} > \\frac{2}{3}$. No guessing needed: give them the **same-sized pieces**, then count.',
      explanationWidget: bar(12, 9, { lockParts: true, compareWith: [8, 12] }),
    }),
    fraction('s13', 'One more for the road. Write $\\frac{8}{24}$ in simplest form.', [1, 3], {
      strict: true, conceptId: 'frac-simplify', hints: ['8 divides both 8 and 24.'], explanation: '$\\frac{8 \\div 8}{24 \\div 8} = \\frac{1}{3}$ — you sleep a third of your day.',
    }),
  ],
};
export default lesson;
