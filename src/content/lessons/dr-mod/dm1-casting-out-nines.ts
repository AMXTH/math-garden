import type { Lesson } from '../../types';
import { choice, explain, number, story, translate } from '../../build';

const lesson: Lesson = {
  id: 'dm1-casting-out-nines', courseId: 'dr-mod', title: 'Casting Out Nines', art: 'nine-wheel',
  blurb: 'The digital root has a secret identity: a remainder.',
  steps: [
    story('s1', 'For centuries, merchants and accountants checked long sums with a trick called **casting out nines**. You already know it — it’s the digital-root check.\n\nNow we find out *why* it works.', { title: 'An old trick', art: 'nine-wheel' }),
    number('s2', 'Divide 47 by 9. What is the **remainder**?', 2, { conceptId: 'mod-remainder', hints: ['9 × 5 = 45.'], explanation: '47 = 9 × 5 + **2**.' }),
    number('s3', 'What is $\\text{dr}(47)$?', 2, { conceptId: 'dr-compute', hints: ['4 + 7 = 11 → …'], explanation: '11 → **2**. The same as the remainder!' }),
    number('s4', 'Remainder of 100 ÷ 9?', 1, { conceptId: 'mod-remainder', hints: ['9 × 11 = 99.'], explanation: '100 = 99 + **1**. And $\\text{dr}(100) = 1$ too.' }),
    number('s5', 'Remainder of 81 ÷ 9?', 0, { conceptId: 'mod-remainder', hints: ['9 × 9 = 81.'], explanation: 'No remainder: **0**. But $\\text{dr}(81) = 9$.' }),
    explain('s6', 'The secret identity', 'The digital root of a number is its **remainder after dividing by 9** — except that a remainder of 0 is written as 9.\n\nThat’s why 9 “acts like 0” in the digital-root world: it **is** 0, in disguise.'),
    translate('s7', 'remainder', 'remainder',
      'What’s left over after making as many full groups as you can.', 'Dividing $a$ by $n$ gives a *quotient* $q$ and a *remainder* $r$ with $a = nq + r$ and $0 \\le r < n$.\n$47 = 9 \\times 5 + 2$: quotient 5, remainder 2.'),
    number('s8', 'Remainder of 1000 ÷ 9?', 1, { conceptId: 'mod-remainder', hints: ['1000 = 999 + 1, and 999 = 9 × 111.'], explanation: '**1** — just like 10 and 100. Remember that; it’s the key to everything.' }),
    choice('s9', 'Check $4{,}738 + 2{,}915 = 7{,}653$ by casting out nines. Roots: 4 and 8 on the left, 3 on the right.', [['a', 'It passes the check'], ['b', 'It fails the check']], 'a', {
      conceptId: 'dr-check', hints: ['4 + 8 = 12 → 3.'], explanation: '4 + 8 = 12 → 3, matching 7,653 → 21 → 3. It passes (and it’s correct).',
    }),
  ],
};
export default lesson;
