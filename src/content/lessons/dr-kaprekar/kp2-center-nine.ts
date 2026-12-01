import type { Lesson } from '../../types';
import { choice, explain, explore, number, picked, typed } from '../../build';

const lesson: Lesson = {
  id: 'kp2-center-nine', courseId: 'dr-kaprekar', title: 'The Center Nine', art: 'tiles',
  blurb: 'Every three-digit step has a 9 in the middle, flanked by a reflection pair.',
  steps: [
    explore('s1', 'Three digits now. Try a few starting numbers and watch the **middle digit** of each answer. (Reflection pairs light up in matching colors; a center 9 is highlighted.)', { type: 'kaprekar', props: { lockWidth: true, highlightPairs: true }, initial: { width: 3, start: '352', shown: 1 } }),
    number('s2', '$532 - 235 = \;?$', 297, { conceptId: 'kap-step', hints: ['Column by column.'], explanation: '**297**' }),
    number('s3', 'What is the **middle** digit of 297?', 9, { conceptId: 'kap-center', hints: ['2 _ 7'], explanation: '**9**.' }),
    number('s4', 'And the two outer digits, 2 and 7 — what do they add up to?', 9, { conceptId: 'kap-center', hints: ['2 + 7'], explanation: '**9** — a reflection pair.' }),
    explain('s5', 'Why: the middle cancels', 'Arrange the digits so $a \\ge b \\ge c$. The big number is $abc$, the small one is $cba$:\n\n$(100a + 10b + c) - (100c + 10b + a) = 99(a - c)$\n\nThe **middle digit $b$ is subtracted from itself** and vanishes. Only the outer digits matter, and every answer is a multiple of 99.', { claim: 'proven' }),
    explain('s6', 'The shape of every answer', 'The multiples of 99 that can appear are $99k$ for $k = 1, \\ldots, 9$:\n\n099, 198, 297, 396, 495, 594, 693, 792, 891\n\nIn digits, $99k = (k-1)\;9\;(10-k)$: a **9 in the center**, with a **reflection pair** on either side (0–9, 1–8, 2–7, 3–6, 4–5).\n\nCompare two digits, where $9k = (k-1)(10-k)$: the same reflection pairs, with no center. **The three-digit answers are the two-digit answers with a 9 placed in the middle.**', { claim: 'proven' }),
    number('s7', 'How many different numbers can ever appear after the first three-digit step?', 9, {
      conceptId: 'kap-center', hints: ['$99k$ for which values of $k$?'], misconceptions: [typed('ten', 10, 'Close — $k = 0$ only happens when all digits are alike, and then everything collapses to 0.')],
      explanation: '**9** of them: $99 \\times 1$ up to $99 \\times 9$.',
    }),
    choice('s8', 'Which of these can **never** be a three-digit Kaprekar answer?', [['a', '495'], ['b', '594'], ['c', '459'], ['d', '891']], 'c', {
      conceptId: 'kap-center', hints: ['Is there a 9 in the middle?'], misconceptions: [picked('looks-like', 'a', '495 has a 9 in the center and 4 + 5 = 9 — it’s the resting point itself!')],
      explanation: '459 has a 5 in the middle, so it isn’t $99k$. Every answer has a center 9.',
    }),
    explain('s9', 'Odd widths, even widths', 'At an **odd** width, the reversal pairs digit positions from the outside in and leaves one position in the center, which is subtracted from itself. At an **even** width every position has a partner.\n\nThat cancellation is proven. Whether it *explains* why odd and even widths have such different attractors (look ahead to the atlas: widths 5, 7, 9… versus 6, 8, 10…) is **not** known. At width 5 the middle digit also cancels — yet five digits never come to rest; they loop.', { claim: 'open' }),
  ],
};
export default lesson;
