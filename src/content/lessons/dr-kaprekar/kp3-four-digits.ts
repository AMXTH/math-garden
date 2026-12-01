import type { Lesson } from '../../types';
import { explain, explore, number, story } from '../../build';

const lesson: Lesson = {
  id: 'kp3-four-digits', courseId: 'dr-kaprekar', title: 'Four Digits and 6174', art: 'tiles',
  blurb: 'A formula for every step, and 6174’s mirror image.',
  steps: [
    explore('s1', 'Four digits. Try any start whose digits aren’t all the same — count the steps to 6174.', { type: 'kaprekar', props: { lockWidth: true, highlightPairs: true }, initial: { width: 4, start: '3524', shown: 1 } }),
    explain('s2', 'A formula for every step', 'With digits sorted $a \\ge b \\ge c \\ge d$:\n\n$abcd - dcba = 999(a - d) + 90(b - c)$\n\nThe outer pair contributes in thousands-minus-ones; the inner pair in hundreds-minus-tens.', { claim: 'proven' }),
    number('s3', 'For 6174 the sorted digits are 7, 6, 4, 1. Compute $999 \\times (7-1) + 90 \\times (6-4)$.', 6174, {
      conceptId: 'kap-formula', hints: ['$999 \\times 6 = 5994$', '$90 \\times 2 = 180$'], explanation: '$5994 + 180 = 6174$ — so 6174 maps to itself.',
    }),
    number('s4', 'Pair each digit of 6174 with its reflection (6↔3, 1↔8, 7↔2, 4↔5) to get 3825. What is $6174 + 3825$?', 9999, {
      conceptId: 'kap-pairs', hints: ['Add column by column — each column makes 9.'], explanation: '**9999**: every column is a reflection pair.',
    }),
    number('s5', 'Kaprekar showed that every four-digit start (digits not all equal) reaches 6174 within at most how many steps?', 7, {
      conceptId: 'kap-formula', hints: ['It’s a single digit, less than 8.'], explanation: 'At most **7** steps. This was proved by checking every case — a computer-free check is possible, since only a few hundred digit combinations matter.', claim: 'proven',
    }),
    story('s6', '6174 and 495 are the only widths where *every* start comes to rest at a single number. Two digits loop. Five digits loop. Six digits have two resting points *and* a loop.\n\nWhy are three and four so tidy? The last lesson in this course lays out the whole map.', { title: 'Lucky widths' }),
  ],
};
export default lesson;
