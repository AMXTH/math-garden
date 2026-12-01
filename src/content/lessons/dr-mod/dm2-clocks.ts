import type { Lesson } from '../../types';
import { choice, explain, explore, number, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'dm2-clocks', courseId: 'dr-mod', title: 'Clock Arithmetic', art: 'clock',
  blurb: 'Numbers that wrap around: arithmetic mod n.',
  steps: [
    explore('s1', 'A 12-hour clock. Start at 9 and press **+ 5** — five hours later.', { type: 'modClock', props: { n: 12, stepBy: 5, labels: 'dr' }, initial: { position: 9, path: [9] } }),
    number('s2', 'On a 12-hour clock, what is 9 o’clock plus 5 hours?', 2, { conceptId: 'mod-add', hints: ['9 + 5 = 14, but the clock wraps after 12.'], misconceptions: [typed('no-wrap', 14, 'There’s no 14 on the clock — it wraps around after 12.')], explanation: '14 − 12 = **2** o’clock.' }),
    translate('s3', 'mod', 'mod (congruence)',
      'Clock arithmetic — counting that wraps around.', '$a \\equiv b \\pmod{n}$ (“a is congruent to b mod n”) means $a$ and $b$ leave the **same remainder** when divided by $n$.\nOn a 12-hour clock, $14 \\equiv 2 \\pmod{12}$.',
      '“$a \\bmod n$” on its own means the remainder: $20 \\bmod 12 = 8$.'),
    number('s4', 'What is $20 \\bmod 12$?', 8, { conceptId: 'mod-remainder', hints: ['20 − 12'], explanation: '**8**' }),
    explore('s5', 'Here’s a **mod 9** clock. Notice the top position is **0** — where the digital root wrote 9. Start anywhere and step by 4.', { type: 'modClock', props: { n: 9, stepBy: 4 }, initial: { position: 0, path: [0] } }),
    number('s6', 'What is $(7 + 5) \\bmod 9$?', 3, { conceptId: 'mod-add', hints: ['12 wraps once past 9.'], explanation: '12 − 9 = **3**' }),
    number('s7', 'What is $(4 \\times 5) \\bmod 9$?', 2, { conceptId: 'mod-mul', hints: ['20 = 18 + 2.'], explanation: '20 = 9 × 2 + **2**' }),
    choice('s8', 'Which statement is true?', [['a', '$25 \\equiv 7 \\pmod 9$'], ['b', '$25 \\equiv 5 \\pmod 9$'], ['c', '$25 \\equiv 2 \\pmod 9$']], 'a', { conceptId: 'mod-congruence', hints: ['25 = 18 + ?'], explanation: '25 = 18 + 7, so $25 \\equiv 7 \\pmod 9$. (Check: $\\text{dr}(25) = 7$.)' }),
    explain('s9', 'Digital roots, translated', 'Everything you learned about digital roots is arithmetic **mod 9**:\n\n- $\\text{dr}(n) \\equiv n \\pmod 9$\n- “Adding 9 changes nothing” is $9 \\equiv 0 \\pmod 9$\n- The digital-root table is the multiplication table mod 9\n\nThe only difference is cosmetic: the digital root writes 9 where mod 9 writes 0.'),
  ],
};
export default lesson;
