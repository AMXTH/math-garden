import type { Lesson } from '../../types';
import { choice, explain, explore, number, picked, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'rf3-halving-primes', courseId: 'dr-reflections', title: 'Halving, and the Primes', art: 'nine-wheel',
  blurb: 'Run the doubling loop backwards — and see why primes avoid 3, 6 and 9.',
  steps: [
    number('s1', 'On the mod-9 clock, which number doubles to 7? (Find $x$ with $2x \\equiv 7$.)', 8, {
      conceptId: 'mod-inverse', hints: ['Try each: 2 × 8 = 16.'], misconceptions: [typed('decimal', 3.5, 'On the clock we stay with whole positions. Which whole number, doubled and wrapped, lands on 7?')],
      explanation: '$2 \\times 8 = 16 \\equiv 7$. So “half of 7” on this clock is **8**.',
    }),
    explain('s2', 'Halving is multiplying by 5', 'Since $2 \\times 5 = 10 \\equiv 1 \\pmod 9$, multiplying by 5 **undoes** doubling. On the mod-9 clock, halving is the same as multiplying by 5.', { claim: 'proven' }),
    translate('s3', 'modular-inverse', 'inverse (mod n)',
      'The move that undoes another move on the clock.', 'The *inverse* of $a$ mod $n$ is the number $a^{-1}$ with $a \\cdot a^{-1} \\equiv 1 \\pmod n$. Mod 9, the inverse of 2 is 5.'),
    explore('s4', 'Start at 1 and multiply by **5** repeatedly. Compare with the doubling loop 1 → 2 → 4 → 8 → 7 → 5.', { type: 'modClock', props: { n: 9, multiplyBy: 5, allowPick: false }, initial: { position: 1, path: [1] } }),
    choice('s5', 'What does the ×5 loop look like?', [['a', 'The doubling loop, run backwards'], ['b', 'A completely different loop']], 'a', {
      conceptId: 'mod-inverse', hints: ['1 → 5 → 7 → 8 → 4 → 2 → 1'], claim: 'proven', explanation: '1, 5, 7, 8, 4, 2 — the doubling loop reversed.',
    }),
    number('s6', 'What is $\\text{dr}(97)$? (97 is prime.)', 7, { conceptId: 'dr-compute', hints: ['9 + 7 = 16'], explanation: '16 → **7**.' }),
    choice('s7', 'Why can a prime bigger than 3 never have digital root 3, 6 or 9?', [['a', 'Those roots mean the number is divisible by 3'], ['b', 'Primes are odd']], 'a', {
      conceptId: 'prime-dr', hints: ['What does a root of 3, 6 or 9 say about divisibility by 3?'], claim: 'proven',
      misconceptions: [picked('odd', 'b', 'Odd numbers can have root 3, 6 or 9 (like 15 or 27). The real reason is divisibility by 3.')],
      explanation: 'A digital root of 3, 6 or 9 means the number is a multiple of 3 — so it isn’t prime (unless it’s 3 itself).',
    }),
    explain('s8', 'Where the primes live', 'Every prime above 3 has digital root 1, 2, 4, 5, 7 or 8 — the doubling family. That is **proven**.\n\nThe primes are spread fairly evenly among those six roots in the long run (a deep theorem of Dirichlet), but *which* root the next prime has is not predictable from the digital roots.', { claim: 'proven' }),
  ],
};
export default lesson;
