import type { Lesson } from '../../types';
import { choice, explain, explore, number, picked, story, translate } from '../../build';

const lesson: Lesson = {
  id: 'kp1-every-width-loops', courseId: 'dr-kaprekar', title: 'Every Width Must Loop', art: 'tiles',
  blurb: 'Why the routine can never wander forever — and the two-digit loop of reflections.',
  steps: [
    story('s1', 'You met Kaprekar’s routine: arrange the digits largest-first and smallest-first, subtract, repeat. Three-digit numbers settle on 495, four-digit numbers on 6174.\n\nBut is it *guaranteed* to settle on something? Let’s start small — two digits.', { title: 'A question behind the trick', art: 'tiles' }),
    explore('s2', 'Start with **54**, keeping two digits (so 9 is written 09). Step through it.', { type: 'kaprekar', props: { lockWidth: true }, initial: { width: 2, start: '54', shown: 1 } }),
    number('s3', 'After the first step, how many **different** numbers does it cycle through before repeating?', 5, {
      conceptId: 'kap-loop', hints: ['09, 81, 63, 27, 45, then…?'], explanation: '09 → 81 → 63 → 27 → 45 → 09: a loop of **5**.',
      widget: { type: 'kaprekar', props: { lockWidth: true }, initial: { width: 2, start: '54', shown: 6 } },
    }),
    explain('s4', 'Why it can’t wander forever', 'There are only 100 two-digit strings (00 to 99). Each step takes you from one to another, by a fixed rule.\n\nTake 101 steps and you must have visited some number twice. From that moment the rule repeats itself exactly — you’re in a loop.\n\nThe same argument works at **every** width: three digits have 1,000 possibilities, four have 10,000. Finite room + a fixed rule = eventually a repeat.', { claim: 'proven' }),
    translate('s5', 'attractor', 'attractor',
      'Where the routine ends up and stays — a resting place or a loop you can’t leave.',
      'An *attractor* is a value or cycle that the process falls into and never leaves. A single value that maps to itself is a *fixed point* (a resting attractor); a repeating sequence is a *cycle* (a moving attractor).'),
    choice('s6', 'Could some starting number wander forever without ever repeating?', [['a', 'No — there isn’t room'], ['b', 'Yes, if it’s chosen cleverly']], 'a', {
      conceptId: 'kap-loop', hints: ['How many two-digit strings are there?'], claim: 'proven',
      misconceptions: [picked('wander', 'b', 'With only 100 possible values, a path of more than 100 steps must revisit one. Cleverness can’t make room that isn’t there.')],
      explanation: 'No. With finitely many values, a repeat is forced (this is called the *pigeonhole principle*).',
    }),
    number('s7', 'Look at the loop: 09, 81, 63, 27, 45. What do the two digits of each number add up to?', 9, {
      conceptId: 'kap-pairs', hints: ['0 + 9, 8 + 1, …'], explanation: 'Always **9**. Every number in the loop is made of a reflection pair.',
    }),
    explain('s8', 'Every reflection pair, once', 'A two-digit step is always $10a + b - (10b + a) = 9(a - b)$: a multiple of 9.\n\nWrite $9k$ as digits: $9k = 10(k-1) + (10-k)$. So the first digit is $k-1$ and the second is $10-k$ — they always add to 9.\n\nThe loop visits 09, 81, 63, 27, 45: the pairs **0–9, 8–1, 6–3, 2–7, 4–5**. Each reflection pair appears exactly once.', { claim: 'proven' }),
  ],
};
export default lesson;
