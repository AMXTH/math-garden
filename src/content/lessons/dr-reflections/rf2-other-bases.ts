import type { Lesson } from '../../types';
import { choice, explain, number, picked, story } from '../../build';

const lesson: Lesson = {
  id: 'rf2-other-bases', courseId: 'dr-reflections', title: 'Other Bases', art: 'clock',
  blurb: 'Why 9 is special in base ten — and who takes its place in base 8 or 12.',
  steps: [
    story('s1', 'We count in tens because we have ten fingers. Nothing about mathematics requires it. Many cultures counted in twelves, twenties or sixties.\n\nIf we counted in eights, would 9 still be the magic number?', { title: 'A different hand' }),
    explain('s2', 'Base 8 in one minute', 'In base 8 there are only the digits 0–7, and each place is worth 8 times the last. So “15” in base 8 means $1 \\times 8 + 5 = 13$.', { claim: 'proven' }),
    number('s3', 'Add the digits of base-8 “15”: $1 + 5 = \;?$', 6, { conceptId: 'base-dr', hints: ['Just add them.'], explanation: '**6**.' }),
    number('s4', 'Now divide the actual number, 13, by **7**. What is the remainder?', 6, {
      conceptId: 'base-dr', hints: ['7 goes into 13 once.'], explanation: '13 = 7 + **6**. The digit sum in base 8 matches the remainder mod 7 — just as in base ten it matches the remainder mod 9.',
    }),
    explain('s5', 'The rule for every base', 'In base $b$, each place value is a power of $b$, and $b \\equiv 1 \\pmod{b-1}$. So every power of $b$ counts as 1, and a number matches its digit sum **mod $b-1$**.\n\nBase 10 → 9. Base 8 → 7. Base 12 → 11.', { claim: 'proven' }),
    number('s6', 'In base 8, the reflection pairs (like 1–8 and 2–7 in base ten) add up to what?', 7, { conceptId: 'base-dr', hints: ['The boundary is $b - 1$.'], explanation: '**7**: the pairs are 1–6, 2–5, 3–4 and 0–7.' }),
    number('s7', 'And in base 12?', 11, { conceptId: 'base-dr', hints: ['$12 - 1$'], explanation: '**11**.' }),
    choice('s8', 'In base 2 (binary), what does the digit-sum trick tell you?', [['a', 'Almost nothing — every number is 0 mod 1'], ['b', 'The same as base ten']], 'a', {
      conceptId: 'base-dr', hints: ['$b - 1 = 1$.'], claim: 'proven',
      misconceptions: [picked('same', 'b', 'In binary the modulus is $2 - 1 = 1$, and every whole number is 0 mod 1. The trick collapses.')],
      explanation: 'The modulus is 1, so the trick is empty. Binary’s 0/1 is a different kind of opposition from the reflection pairs.',
    }),
  ],
};
export default lesson;
