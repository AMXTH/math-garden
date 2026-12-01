import type { Lesson } from '../../types';
import { choice, explain, number, picked, translate } from '../../build';

const lesson: Lesson = {
  id: 'n2-zero-balance', courseId: 'number-2', title: 'Zero as Balance', art: 'balance',
  blurb: 'Zero looks empty. It can hide an enormous balance.',
  steps: [
    number('s1', '$5 + (-5) = \;?$', 0, { conceptId: 'neg-opposite', hints: ['Five steps right, five steps left.'], explanation: '**0** — you end where you began.' }),
    number('s2', '$1{,}000{,}000 + (-1{,}000{,}000) = \;?$', 0, { conceptId: 'neg-opposite', hints: ['Same distance, opposite directions.'], explanation: 'Still **0**.' }),
    number('s3', 'But how much **movement** was in that second sum? Add up the sizes: $1{,}000{,}000 + 1{,}000{,}000$.', 2000000, { conceptId: 'neg-opposite', hints: ['Ignore the signs and add.'], explanation: '**2,000,000** of movement, and a net result of zero.' }),
    translate('s4', 'additive-inverse', 'opposite (additive inverse)',
      'The amount that exactly cancels another.', 'For every number $x$ there is $-x$ with $x + (-x) = 0$. Mathematicians call $-x$ the *additive inverse* of $x$. The total size $|x| + |-x| = 2|x|$ can be huge while the sum is zero.'),
    explain('s5', 'Zero can hide a balance', 'Make two opposites a million times bigger and their sum is still zero. So a zero result does **not** have to mean “nothing was there”. It can be the signature of perfectly matched opposites, as large as you like.', { claim: 'proven' }),
    choice('s6', 'A sum came out to 0. Can you tell what was added?', [['a', 'No — 0 + 0 and 7 + (−7) both give 0'], ['b', 'Yes — it must have been opposites']], 'a', {
      conceptId: 'neg-opposite', claim: 'proven', hints: ['Is there more than one way to make 0?'],
      misconceptions: [picked('must-be-opposites', 'b', 'Equal opposites always give 0 — but 0 + 0 gives 0 too. The zero alone can’t tell you which happened.')],
      explanation: 'No. The total is known; the ingredients aren’t. Zero is a signature of balance, but not a fingerprint.',
    }),
    explain('s7', 'Balance in the physical world', 'Two equal skaters push off each other and glide apart at the same speed. Their **total momentum** is zero (equal and opposite), yet both are moving and have energy. Zero net, plenty of activity.', { claim: 'proven' }),
  ],
};
export default lesson;
