import type { Lesson } from '../../types';
import { explain, number, translate } from '../../build';

const lesson: Lesson = {
  id: 'dp3-kaprekar', courseId: 'dr-patterns', title: 'The Kaprekar Constant', art: 'tiles',
  blurb: 'A routine that always lands on 6174 — and why every step is a multiple of 9.',
  steps: [
    number('s1', 'Take 3524. Arrange its digits **largest first** (5432) and **smallest first** (2345). Subtract: $5432 - 2345 = \;?$', 3087, { conceptId: 'kap-step', hints: ['Do it column by column.'], explanation: '**3087**' }),
    number('s2', 'Repeat with 3087: $8730 - 0378 = \;?$', 8352, { conceptId: 'kap-step', hints: ['0378 is just 378.'], explanation: '**8352**' }),
    number('s3', 'Again: $8532 - 2358 = \;?$', 6174, { conceptId: 'kap-step', hints: ['8532 − 2358'], explanation: '**6174**' }),
    number('s4', 'And once more: $7641 - 1467 = \;?$', 6174, { conceptId: 'kap-step', hints: ['7641 − 1467'], explanation: '**6174** again. It’s stuck!' }),
    translate('s5', 'fixed-point', 'fixed point',
      'A place where the process gets stuck and stays.', 'A *fixed point* of a process $f$ is a value $x$ with $f(x) = x$. 6174 is a fixed point of Kaprekar’s routine.'),
    explain('s6', 'Kaprekar’s discovery', 'In 1949, D. R. Kaprekar found that **any** four-digit number (whose digits aren’t all the same) reaches 6174 in at most 7 steps. For three-digit numbers the destination is **495**.'),
    number('s7', 'What is $\\text{dr}(6174)$?', 9, { conceptId: 'dr-compute', hints: ['6 + 1 + 7 + 4 = 18'], explanation: '18 → **9**. A multiple of 9!' }),
    explain('s8', 'Why every step is a multiple of 9', 'The big number and the small number use **the same digits**, so they have the same digit sum — and so the same remainder mod 9.\n\nIf $a \\equiv b \\pmod 9$, then $a - b \\equiv 0 \\pmod 9$.\n\nSo every Kaprekar difference is a multiple of 9. (Check: 3087, 8352, 6174 all have root 9.) Your digital-root tools just proved something about a famous puzzle.'),
    number('s9', 'Now three digits. Start with 352: $532 - 235 = \;?$', 297, { conceptId: 'kap-step', hints: ['532 − 235'], explanation: '**297** — root 9, as predicted.' }),
    number('s10', 'Keep going (297 → 693 → 594 → …) and you reach 495. What is $\\text{dr}(495)$?', 9, { conceptId: 'dr-compute', hints: ['4 + 9 + 5 = 18'], explanation: '**9**. Of course.' }),
  ],
};
export default lesson;
