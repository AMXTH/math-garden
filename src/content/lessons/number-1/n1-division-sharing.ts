import type { Lesson } from '../../types';
import { choice, explain, number, picked, translate } from '../../build';

const lesson: Lesson = {
  id: 'n1-division-sharing', courseId: 'number-1', title: 'Two Meanings of Division', art: 'measuring-cup',
  blurb: 'Sharing and fitting — and what a remainder is.',
  steps: [
    number('s1', '12 cookies are shared equally by 3 friends. How many each?', 4, { conceptId: 'div-meaning', hints: ['Deal them out one at a time.'], explanation: '**4** each: $12 \\div 3 = 4$.' }),
    number('s2', 'How many bags of 3 cookies can you fill from 12 cookies?', 4, { conceptId: 'div-meaning', hints: ['How many 3s fit in 12?'], explanation: 'Also **4** — a different question with the same answer.' }),
    explain('s3', 'Sharing and fitting', '$12 \\div 3$ can mean **sharing** (12 split into 3 equal groups) or **fitting** (how many 3s fit in 12). Same arithmetic, two stories. The “fitting” meaning is the one that makes sense of $3 \\div \\frac{1}{4}$ later on.', { claim: 'proven' }),
    number('s4', '14 cookies, bags of 3. How many cookies are **left over**?', 2, { conceptId: 'div-remainder', hints: ['4 bags use 12 cookies.'], explanation: '14 = 4 × 3 + **2**.' }),
    translate('s5', 'quotient-remainder', 'quotient & remainder',
      'How many full groups, and what’s left.', '$14 \\div 3$ gives *quotient* 4 and *remainder* 2, because $14 = 3 \\times 4 + 2$. The remainder is always smaller than the divisor.'),
    choice('s6', 'Can the remainder when dividing by 3 ever be 3 or more?', [['a', 'No — then another full group would fit'], ['b', 'Yes, sometimes']], 'a', {
      conceptId: 'div-remainder', hints: ['If 3 were left over, could you fill one more bag?'], claim: 'proven',
      misconceptions: [picked('yes', 'b', 'If 3 or more were left, you could fill another bag — so it wasn’t really the remainder.')],
      explanation: 'No. Remainders when dividing by 3 are only 0, 1 or 2 — which is exactly why a clock with 3 positions describes them.',
    }),
  ],
};
export default lesson;
