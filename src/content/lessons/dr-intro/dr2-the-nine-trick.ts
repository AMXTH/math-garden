import type { Lesson } from '../../types';
import { choice, explain, number, picked, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'dr2-the-nine-trick', courseId: 'dr-intro', title: 'A Built-in Error Detector', art: 'magnifier',
  blurb: 'Digital roots add and multiply — and catch mistakes.',
  steps: [
    number('s1', 'What is $\\text{dr}(58)$?', 4, { conceptId: 'dr-compute', hints: ['5 + 8 = 13, and keep going.'], explanation: '5 + 8 = 13 → 1 + 3 = **4**.' }),
    number('s2', 'Now swap the digits. What is $\\text{dr}(85)$?', 4, { conceptId: 'dr-shuffle', hints: ['8 + 5 = ?'], explanation: '8 + 5 = 13 → **4**. Same digits, same sum, same root.' }),
    explain('s3', 'Order doesn’t matter', 'A digital root only cares **which digits** a number has — not their order. Shuffle the digits however you like; the root stays put.'),
    choice('s4', 'Which of these has the **same** digital root as 1234?', [['a', '4321'], ['b', '1235'], ['c', '2345'], ['d', '1111']], 'a', {
      conceptId: 'dr-shuffle', hints: ['dr(1234): 1 + 2 + 3 + 4 = 10 → 1.', 'Find the option whose digits are a shuffle of 1, 2, 3, 4.'],
      misconceptions: [picked('looks-similar', 'b', '1235 *looks* similar, but changing one digit changes the sum: 1 + 2 + 3 + 5 = 11 → 2.')],
      explanation: '4321 is a shuffle of 1234, so both have root **1**.',
    }),
    number('s5', '$\\text{dr}(23) = 5$ and $\\text{dr}(41) = 5$.\n\nAdd the two roots: $5 + 5 = 10$. What is $\\text{dr}(10)$?', 1, { conceptId: 'dr-sum', hints: ['1 + 0 = ?'], explanation: '$\\text{dr}(10) = 1$.' }),
    number('s6', 'Now check the real thing. $23 + 41 = 64$. What is $\\text{dr}(64)$?', 1, {
      conceptId: 'dr-sum', hints: ['6 + 4 = 10, keep going.'], explanation: '6 + 4 = 10 → **1**. The same as adding the roots!',
    }),
    explain('s7', 'Roots add like numbers', 'To find the digital root of a sum, you can just add the digital roots (and take the root again).\n\n$23 + 41 = 64$ → root 1\n$5 + 5 = 10$ → root 1\n\nIt works for **multiplying**, too.'),
    number('s8', '$\\text{dr}(12) = 3$ and $\\text{dr}(13) = 4$.\n\nWithout multiplying 12 × 13, what is $\\text{dr}(12 \\times 13)$?', 3, {
      conceptId: 'dr-product', hints: ['Multiply the roots: 3 × 4.', '3 × 4 = 12, and dr(12) = ?'],
      misconceptions: [typed('forgot-root', 12, 'Nearly — 12 has two digits. Take its root once more.')],
      explanation: '3 × 4 = 12 → **3**. Check: 12 × 13 = 156 → 1 + 5 + 6 = 12 → 3. ✓',
    }),
    choice('s9', 'A calculator screen claims $347 \\times 26 = 9{,}032$.\n\n$\\text{dr}(347) = 5$ and $\\text{dr}(26) = 8$. What do you conclude?', [['a', 'It’s definitely wrong'], ['b', 'It might be right']], 'a', {
      conceptId: 'dr-check', hints: ['Multiply the roots: 5 × 8 = 40 → root ?', 'Root of the claimed answer: 9 + 0 + 3 + 2 = 14 → ?'],
      explanation: 'The roots predict **4** (5 × 8 = 40 → 4), but 9,032 has root **5**. They disagree, so the answer must be wrong. (It’s really 9,022.)',
    }),
    choice('s10', 'Now it says $347 \\times 26 = 9{,}022$, and the roots agree (both 4). Does that **prove** it’s right?', [['a', 'Yes — proven'], ['b', 'No — it passed the check, but that isn’t proof']], 'b', {
      conceptId: 'dr-check', hints: ['Remember what shuffling digits does to a root.'],
      misconceptions: [picked('check-proves', 'a', 'Think about 9,202 — a typo that swaps two digits. Its root is also 4, but it’s the wrong answer.')],
      explanation: 'A disagreement **proves** a mistake. An agreement only means the answer *could* be right — a swapped-digit typo like 9,202 would slip through.',
    }),
    translate('s11', 'dr-rules', 'the digital-root rules',
      'You can work with the **roots** instead of the big numbers, for adding and multiplying.',
      '$\\text{dr}(a + b) = \\text{dr}\\big(\\text{dr}(a) + \\text{dr}(b)\\big)$\n$\\text{dr}(a \\times b) = \\text{dr}\\big(\\text{dr}(a) \\times \\text{dr}(b)\\big)$',
      'Read the first line as: “the root of a sum is the root of the sum of the roots.”'),
  ],
};
export default lesson;
