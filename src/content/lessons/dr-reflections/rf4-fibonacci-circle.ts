import type { Lesson } from '../../types';
import { explain, explore, number } from '../../build';
import { fibonacciDR } from '../../../math/digitalRoot';

const fib = fibonacciDR(24);

const lesson: Lesson = {
  id: 'rf4-fibonacci-circle', courseId: 'dr-reflections', title: 'Fibonacci on a Circle', art: 'spiral',
  blurb: 'Lay the 24-step cycle round a circle and the reflections appear.',
  steps: [
    number('s1', 'The 24 digital roots of the Fibonacci cycle go evenly round a circle. How many degrees apart are neighbors?', 15, {
      conceptId: 'fib-cycle', hints: ['360 ÷ 24'], explanation: '$360 \\div 24 = 15$ degrees.',
    }),
    explore('s2', 'Reveal the 24 roots one by one, round the circle. Lines join **opposite** points.', { type: 'ringSequence', props: { values: fib, showOpposites: true } }),
    number('s3', 'Look at any two opposite points (12 steps apart). What do they add up to? (If both are 9, think of it as 18 → 9.)', 9, {
      conceptId: 'fib-opposite', widget: { type: 'ringSequence', props: { values: fib, showOpposites: true }, initial: { revealed: 24 } },
      hints: ['Position 1 is 1; position 13 is 8.'], explanation: 'Always **9** (or 18 for the pair of 9s). Each half of the circle is the reflection of the other.', claim: 'proven',
    }),
    explain('s4', 'Why the halves reflect', 'A Fibonacci identity says $F_{n+12} = F_{12} F_{n+1} + F_{11} F_n$.\n\nWith $F_{12} = 144 \\equiv 0$ and $F_{11} = 89 \\equiv 8 \\equiv -1 \\pmod 9$:\n\n$F_{n+12} \\equiv -F_n \\pmod 9$\n\nTwelve steps later every root is replaced by its **reflection**. Twelve more and it’s back: $-(-F_n) = F_n$. That’s the 24-cycle, explained.', { claim: 'proven' }),
    number('s5', 'How many of the 24 points are 9?', 2, {
      conceptId: 'fib-cycle', widget: { type: 'ringSequence', props: { values: fib }, initial: { revealed: 24 } }, hints: ['They sit exactly opposite each other.'],
      explanation: '**2**, at positions 12 and 24 — opposite each other, as the reflection rule demands (9 is its own reflection).',
    }),
  ],
};
export default lesson;
