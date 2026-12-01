import type { Lesson } from '../../types';
import { explain, fraction, number, story, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'p1-zero-negative', courseId: 'powers-1', title: 'Zero and Negative Powers', art: 'key',
  blurb: 'What could 2 to the power 0 possibly mean? Follow the pattern.',
  steps: [
    story('s1', 'Halve as you count down:\n\n$2^3 = 8$\n$2^2 = 4$\n$2^1 = 2$\n\nEach step down **divides by 2**.', { title: 'Follow the halving' }),
    number('s2', 'Keep going. $2^0 = \;?$', 1, {
      conceptId: 'pow-zero', hints: ['Halve 2.'], misconceptions: [typed('zero', 0, 'Tempting! But the pattern halves each step: half of 2 is 1, not 0.')],
      explanation: '$2^0 = 1$. In fact $a^0 = 1$ for any nonzero $a$.',
    }),
    fraction('s3', 'One more step down. $2^{-1} = \;?$', [1, 2], { conceptId: 'pow-negative', hints: ['Halve 1.'], explanation: '$2^{-1} = \\frac{1}{2}$.' }),
    fraction('s4', '$2^{-3} = \;?$', [1, 8], { conceptId: 'pow-negative', hints: ['Halve three times starting from 1.'], explanation: '$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$.' }),
    translate('s5', 'negative-exponent', 'negative exponent',
      'Dividing instead of multiplying — the reflection of a power.', '$a^{-n} = \\dfrac{1}{a^n}$. A negative exponent is the *reciprocal* of the positive one: $10^{-2} = \\frac{1}{100}$.', 'It mirrors around $a^0 = 1$: $2^3 = 8$ and $2^{-3} = \\frac{1}{8}$.'),
    explain('s6', 'Why the rules force it', 'From the dividing rule: $\\dfrac{2^3}{2^3} = 2^{3-3} = 2^0$. But anything divided by itself is 1. So $2^0$ must be 1 — or the rules would contradict each other.', { claim: 'proven' }),
  ],
};
export default lesson;
