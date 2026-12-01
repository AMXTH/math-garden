import type { Lesson } from '../../types';
import { choice, explain, explore, number, picked, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'n1-place-value', courseId: 'number-1', title: 'What 4738 Means', art: 'tiles',
  blurb: 'Ten digits, endless numbers: the idea of place value.',
  steps: [
    number('s1', 'In 4738, the 7 is worth seven of what?', 100, {
      conceptId: 'place-value', inputHint: 'Type the size of one unit (1, 10, 100, …).', hints: ['Count places from the right: ones, tens, hundreds…'],
      misconceptions: [typed('ten', 10, 'The 3 is in the tens place. The 7 is one place further left.')],
      explanation: 'Hundreds: 4738 = 4 thousands + **7 hundreds** + 3 tens + 8 ones.',
    }),
    translate('s2', 'place-value', 'place value',
      'Where a digit sits decides what it’s worth.', 'In base ten, each place is worth ten times the place to its right:\n$4738 = 4 \\cdot 1000 + 7 \\cdot 100 + 3 \\cdot 10 + 8 \\cdot 1$.', 'This is exactly the expansion behind the digital-root proof.'),
    number('s3', 'What is $5 \\cdot 1000 + 0 \\cdot 100 + 2 \\cdot 10 + 9$?', 5029, { conceptId: 'place-value', hints: ['Write the digits in their places; the zero holds the hundreds place.'], explanation: '**5029**. The 0 is a placeholder — without it, 529 would mean something else.' }),
    choice('s4', 'Why do we need the digit 0 in 5029?', [['a', 'To hold an empty place, so the 5 stays in the thousands'], ['b', 'It doesn’t change anything']], 'a', {
      conceptId: 'place-value', hints: ['Compare 5029 and 529.'], misconceptions: [picked('nothing', 'b', 'Drop it and you get 529 — the 5 slides from thousands to hundreds.')],
      explanation: 'Zero holds the place open. Place value only works because of it — it took humanity a long time to invent!',
    }),
    explore('s5', 'The same thing, one step at a time: watch 4738 shrink to its digit sum. Each place value of ten is “one more than a multiple of nine” — that’s why this works.', { type: 'digitChain', props: { editable: true }, initial: { n: 4738, shown: 1 } }),
    number('s6', 'How many hundreds are in 4738 altogether (counting the thousands as hundreds too)?', 47, { conceptId: 'place-value', hints: ['4 thousands = 40 hundreds.'], explanation: '40 + 7 = **47** hundreds (with 38 left over).' }),
    explain('s7', 'Ten digits, endless numbers', 'With just ten symbols (0–9) and the rule “each place is worth ten of the one to its right”, you can write every whole number there is. That’s a powerful piece of notation — a symbol system doing real work.', { claim: 'proven' }),
  ],
};
export default lesson;
