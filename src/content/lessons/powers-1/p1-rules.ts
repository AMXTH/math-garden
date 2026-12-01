import type { Lesson } from '../../types';
import { explain, number, typed } from '../../build';

const lesson: Lesson = {
  id: 'p1-rules', courseId: 'powers-1', title: 'The Rules, Unpacked', art: 'gears',
  blurb: 'Write it out once and the exponent rules explain themselves.',
  steps: [
    number('s1', '$10^3 \\times 10^2 = 10^{?}$', 5, {
      conceptId: 'pow-rules', hints: ['$(10 \\cdot 10 \\cdot 10) \\times (10 \\cdot 10)$ — count the tens.'],
      misconceptions: [typed('multiply-exponents', 6, 'Write it out: three tens times two tens is five tens in a row. Exponents **add** when you multiply.')],
      explanation: 'Five tens in a row: $10^5$.',
    }),
    explain('s2', 'Multiplying powers: add', '$a^m \\times a^n = a^{m+n}$ — you’re just counting how many copies of $a$ are lined up.', { claim: 'proven' }),
    number('s3', '$2^7 \\div 2^4 = 2^{?}$', 3, { conceptId: 'pow-rules', hints: ['Cancel four 2s from top and bottom.'], explanation: '$2^3 = 8$. Dividing powers: subtract exponents.' }),
    number('s4', '$(2^3)^2 = 2^{?}$', 6, { conceptId: 'pow-rules', hints: ['$(2^3)^2 = 2^3 \\times 2^3$'], explanation: 'Two groups of three 2s: $2^6 = 64$. A power of a power: multiply exponents.' }),
    number('s5', 'So what is $(2^3)^2$ as a number?', 64, { conceptId: 'pow-rules', hints: ['$8 \\times 8$'], explanation: '**64**.' }),
    explain('s6', 'Three rules, one idea', '$a^m a^n = a^{m+n}$, $\\quad \\dfrac{a^m}{a^n} = a^{m-n}$, $\\quad (a^m)^n = a^{mn}$.\n\nNone needs memorizing: write the copies out, and count.', { claim: 'proven' }),
  ],
};
export default lesson;
