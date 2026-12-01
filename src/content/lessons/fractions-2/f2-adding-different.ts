import type { Lesson } from '../../types';
import { bar, choice, explain, fraction, fracEq, number, story, translate, widgetQ } from '../../build';

type F = { parts: number; shaded: number };

const lesson: Lesson = {
  id: 'f2-adding-different', courseId: 'fractions-2', title: 'Halves Plus Thirds', art: 'measuring-cup',
  blurb: 'The ½ + ⅓ puzzle, solved for good.',
  steps: [
    story('s1', 'Here’s a classic: $\\frac{1}{2} + \\frac{1}{3}$.\n\nThe tempting answer is $\\frac{2}{5}$ — add the tops, add the bottoms. Before we work it out, let’s test that answer with common sense.', { title: 'A famous trap', art: 'measuring-cup' }),
    choice('s2', 'Is $\\frac{1}{2} + \\frac{1}{3}$ more than $\\frac{1}{2}$, or less?', [['a', 'More than ½'], ['b', 'Less than ½']], 'a', {
      conceptId: 'frac-add-unlike', hints: ['You start with a half and add something to it.'], explanation: 'You start with ½ and **add** more, so the answer must be more than ½.',
    }),
    explain('s3', 'So 2/5 can’t be right', '$\\frac{2}{5}$ is **less** than a half (half of 5 is 2½). But we added something to a half! So $\\frac{2}{5}$ is impossible.\n\nThe problem: halves and thirds are **different-sized pieces**. You can’t count them together, just like 1 meter + 1 foot isn’t “2 meter-feet”.', { widget: bar(2, 1, { lockParts: true, compareWith: [1, 3] }) }),
    widgetQ('s4', 'We need a piece size that **both** a half and a third can be built from.\n\nChange the number of pieces until a half **and** a third both line up with the cuts. (Blue shows a third.)', bar(2, 1, { compareWith: [1, 3] }),
      (v: F) => v.parts % 6 === 0, { conceptId: 'frac-common-denominator', hints: ['Halves need an even number of pieces.', 'Thirds need a multiple of 3. What’s the smallest number that’s both?'], explanation: 'Sixths work: a half is 3 sixths, a third is 2 sixths.' }),
    number('s5', 'In sixths: $\\frac{1}{2} = \\frac{?}{6}$', 3, { conceptId: 'frac-equivalent', hints: ['2 × 3 = 6'], explanation: '$\\frac{1}{2} = \\frac{3}{6}$' }),
    number('s6', 'And $\\frac{1}{3} = \\frac{?}{6}$', 2, { conceptId: 'frac-equivalent', hints: ['3 × 2 = 6'], explanation: '$\\frac{1}{3} = \\frac{2}{6}$' }),
    fraction('s7', 'Now they’re the same size. $\\frac{1}{2} + \\frac{1}{3} = \;?$', [5, 6], {
      conceptId: 'frac-add-unlike', hints: ['3 sixths + 2 sixths.'],
      misconceptions: [fracEq('add-tops-bottoms', [2, 5], 'That’s the trap! Rename both in sixths first: 3 sixths + 2 sixths.')],
      explanation: '$\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$ — and yes, that’s more than a half.', explanationWidget: bar(6, 5, { lockParts: true }),
    }),
    translate('s8', 'common-denominator', 'common denominator',
      'A piece size that **both** fractions can be cut into.',
      'A *common denominator* is a number both denominators divide into. The smallest one is their *least common multiple* (LCM): for 2 and 3 it’s 6.',
      '$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$'),
    fraction('s9', '$\\frac{1}{4} + \\frac{1}{6} = \;?$', [5, 12], {
      conceptId: 'frac-add-unlike', hints: ['Find a number both 4 and 6 go into. Try 12.', '$\\frac{3}{12} + \\frac{2}{12}$'],
      misconceptions: [fracEq('add-tops-bottoms', [2, 10], 'Rename both fractions with a common denominator first — try twelfths.')],
      explanation: '$\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$',
    }),
    fraction('s10', '$\\frac{2}{3} + \\frac{1}{4} = \;?$', [11, 12], {
      conceptId: 'frac-add-unlike', hints: ['3 × 4 = 12 works.', '$\\frac{8}{12} + \\frac{3}{12}$'],
      misconceptions: [fracEq('add-tops-bottoms', [3, 7], 'Different-sized pieces again — rename both in twelfths first.')],
      explanation: '$\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$',
    }),
    explain('s11', 'The recipe', '1. **Find** a common denominator (multiplying the bottoms always works).\n2. **Rename** each fraction.\n3. **Add** the tops; keep the bottom.\n4. **Simplify** if you can.\n5. **Sanity-check**: is the size about right?'),
    fraction('s12', '$\\frac{3}{4} + \\frac{5}{6} = \;?$', [19, 12], {
      conceptId: 'frac-add-unlike', hints: ['Twelfths again.', '$\\frac{9}{12} + \\frac{10}{12}$'],
      misconceptions: [fracEq('add-tops-bottoms', [8, 10], 'Each of these is close to 1, so the sum should be close to 2. Rename in twelfths first.')],
      explanation: '$\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}$ — close to 2, as expected.',
    }),
  ],
};
export default lesson;
