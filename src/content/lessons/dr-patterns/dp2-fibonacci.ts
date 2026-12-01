import type { Lesson } from '../../types';
import { explain, number, story, translate } from '../../build';

const lesson: Lesson = {
  id: 'dp2-fibonacci', courseId: 'dr-patterns', title: 'Fibonacci’s Hidden Cycle', art: 'spiral',
  blurb: 'The digital roots of Fibonacci repeat every 24 — and here’s why.',
  steps: [
    story('s1', 'The Fibonacci sequence starts 1, 1 and each number is the sum of the two before:\n\n1, 1, 2, 3, 5, 8, 13, 21, …\n\nIt grows forever. Its digital roots do not.', { title: 'Fibonacci', art: 'spiral' }),
    number('s2', 'What comes after 21?', 34, { conceptId: 'fib-next', hints: ['13 + 21'], explanation: '**34**' }),
    number('s3', 'What is $\\text{dr}(34)$?', 7, { conceptId: 'dr-compute', hints: ['3 + 4'], explanation: '**7**' }),
    explain('s4', 'The roots', 'Here are the digital roots of the first 24 Fibonacci numbers:\n\n1, 1, 2, 3, 5, 8, 4, 3, 7, 1, 8, 9,\n8, 8, 7, 6, 4, 1, 5, 6, 2, 8, 1, 9\n\nThen … 1, 1, 2, 3, 5, 8 … it starts over.'),
    number('s5', 'How many terms before the pattern repeats?', 24, { conceptId: 'fib-cycle', hints: ['Count the list above.'], explanation: '**24**.' }),
    explain('s6', 'Why it must repeat', '1. Each root depends only on the **two roots before it** — because the root of a sum is the root of the sum of the roots.\n2. There are only $9 \\times 9 = 81$ possible pairs of roots.\n3. So within 82 steps some pair must repeat, and from then on everything repeats.\n4. The rule also runs **backwards** (each term = next − previous), so the repeat must go all the way back to the start.\n\nThat it repeats is certain. That the cycle is exactly 24 you found by looking.'),
    translate('s7', 'pisano-period', 'Pisano period',
      'How long the Fibonacci remainders take to repeat.', 'The *Pisano period* $\\pi(n)$ is the length of the repeating cycle of Fibonacci numbers mod $n$. $\\pi(9) = 24$. (Also $\\pi(10) = 60$: the last digits of Fibonacci repeat every 60.)'),
    number('s8', 'In one cycle of 24 roots, how many are 9?', 2, { conceptId: 'fib-cycle', hints: ['Look at positions 12 and 24.'], explanation: '**2** — exactly the 12th and 24th. (Every 12th Fibonacci number is a multiple of 9.)' }),
  ],
};
export default lesson;
