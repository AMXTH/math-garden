import type { Lesson } from '../../types';
import { choice, explain, explore, number, translate } from '../../build';

const lesson: Lesson = {
  id: 'dm4-orbits', courseId: 'dr-mod', title: 'Orbits', art: 'nine-wheel',
  blurb: 'The doubling loop, explained: units, orders and generators.',
  steps: [
    explore('s1', 'The mod-9 clock again (0 at the top). Start at 1 and multiply by 2 over and over.', { type: 'modClock', props: { n: 9, multiplyBy: 2, allowPick: false }, initial: { position: 1, path: [1] } }),
    number('s2', 'What is the smallest $k$ with $2^k \\equiv 1 \\pmod 9$?', 6, { conceptId: 'mod-order', hints: ['Count the doublings until you’re back at 1.'], explanation: '$2^6 = 64 = 63 + 1$, so $k = 6$.' }),
    translate('s3', 'order', 'order (of an element)',
      'How many steps the loop takes to come home.', 'The *order* of $a$ mod $n$ is the smallest $k \\ge 1$ with $a^k \\equiv 1 \\pmod n$. The order of 2 mod 9 is 6. The loop it traces is called its *orbit*.'),
    explore('s4', 'Now multiply by **4** instead.', { type: 'modClock', props: { n: 9, multiplyBy: 4, allowPick: false }, initial: { position: 1, path: [1] } }),
    number('s5', 'What is the order of 4 mod 9?', 3, { conceptId: 'mod-order', hints: ['1 → 4 → 7 → …'], explanation: '1 → 4 → 16 ≡ 7 → 28 ≡ 1. Order **3**.' }),
    number('s6', 'What is the order of 7 mod 9?', 3, { conceptId: 'mod-order', hints: ['7 × 7 = 49 ≡ 4.'], explanation: '1 → 7 → 4 → 1. Order **3**.' }),
    explain('s7', 'The two families, explained', 'The numbers $\\{1, 2, 4, 5, 7, 8\\}$ share **no factor with 9**. They’re called the *units* mod 9, and multiplying units always gives a unit.\n\n2 is special: its orbit visits **every** unit. It’s called a *generator*.\n\nAnd 3, 6, 0? Multiplying anything by a multiple of 3 gives a multiple of 3 — so you can’t enter or leave that family by multiplying. That’s the proof that the two families never mix.'),
    choice('s8', 'Why can’t doubling, starting from 1, ever reach 3?', [['a', 'Doubling a non-multiple of 3 never gives a multiple of 3'], ['b', '3 is too small'], ['c', 'Because 2 is even']], 'a', { conceptId: 'mod-units', hints: ['Does 3 divide 2 × (something not divisible by 3)?'], explanation: '3 is prime, so it divides $2m$ only if it divides $m$. Starting from 1, it never does.' }),
    number('s9', 'How many units are there mod 9?', 6, { conceptId: 'mod-units', hints: ['Count {1, 2, 4, 5, 7, 8}.'], explanation: '**6** — this count has a name you’ll meet later: Euler’s totient, $\\varphi(9) = 6$.' }),
  ],
};
export default lesson;
