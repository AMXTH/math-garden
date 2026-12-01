import type { Lesson } from '../../types';
import { choice, explain, number, picked, translate } from '../../build';

const lesson: Lesson = {
  id: 'kp4-always-nine', courseId: 'dr-kaprekar', title: 'Why Always Nine', art: 'nine-wheel',
  blurb: 'Every Kaprekar answer — at every width — has digital root 9.',
  steps: [
    number('s1', 'What is $\\text{dr}(8352)$?', 9, { conceptId: 'dr-compute', hints: ['8 + 3 + 5 + 2'], explanation: '18 → **9**' }),
    number('s2', 'And $\\text{dr}(3087)$?', 9, { conceptId: 'dr-compute', hints: ['3 + 0 + 8 + 7'], explanation: '18 → **9**' }),
    explain('s3', 'The reason', 'The big and small arrangements use **exactly the same digits**, so they have the same digit sum — and therefore the same remainder mod 9:\n\n$\\text{big} \\equiv \\text{small} \\pmod 9$, so $\\text{big} - \\text{small} \\equiv 0 \\pmod 9$.\n\nEvery step produces a multiple of 9. That holds at **every** width.', { claim: 'proven' }),
    choice('s4', 'So which statement is right?', [['a', 'Every nonzero attractor, at every width, has digital root 9'], ['b', 'Each digital root 1–9 has its own attractor']], 'a', {
      conceptId: 'kap-nine', claim: 'proven', hints: ['Every step lands on a multiple of 9.'],
      misconceptions: [picked('one-each', 'b', 'Tempting, but every answer after the first step is a multiple of 9 — so every attractor has root 9. The other roots never appear.')],
      explanation: 'All of them have digital root 9.',
    }),
    translate('s5', 'invariant', 'invariant',
      'Something that stays the same while everything else changes.', 'An *invariant* is a quantity a process can’t change. Here, “is a multiple of 9” is invariant under Kaprekar’s routine (after the first step). Rest *within* motion: the numbers move, the root stays put.'),
    number('s6', 'The two-digit loop is 09, 81, 63, 27, 45. What is the digital root of their sum, $9 + 81 + 63 + 27 + 45$?', 9, { conceptId: 'kap-nine', hints: ['A sum of multiples of 9 is a multiple of 9.'], explanation: '225 → **9**.' }),
  ],
};
export default lesson;
