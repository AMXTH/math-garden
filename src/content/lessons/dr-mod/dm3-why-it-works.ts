import type { Lesson } from '../../types';
import { choice, explain, number, picked, translate } from '../../build';

const lesson: Lesson = {
  id: 'dm3-why-it-works', courseId: 'dr-mod', title: 'Why It Works: A Proof', art: 'key',
  blurb: 'Prove that every number matches its digit sum mod 9.',
  steps: [
    number('s1', 'What is $10 \\bmod 9$?', 1, { conceptId: 'mod-remainder', hints: ['10 = 9 + 1'], explanation: '**1**' }),
    number('s2', 'What is $100 \\bmod 9$?', 1, { conceptId: 'mod-remainder', hints: ['100 = 99 + 1'], explanation: '**1**' }),
    explain('s3', 'The key fact', '$10 = 9 + 1$\n$100 = 99 + 1$\n$1000 = 999 + 1$\n\nEvery power of ten is **one more than a multiple of 9**. In the language of clocks:\n\n$10^k \\equiv 1 \\pmod 9$ for every $k$.'),
    explain('s4', 'The proof', 'Write 4738 in place-value form:\n\n$4738 = 4 \\cdot 1000 + 7 \\cdot 100 + 3 \\cdot 10 + 8$\n\nMod 9, each power of ten is just 1, so:\n\n$4738 \\equiv 4 + 7 + 3 + 8 \\pmod 9$\n\nA number and its digit sum leave the **same remainder** mod 9. Repeat until one digit is left, and you’ve proved:\n\n$\\text{dr}(n) \\equiv n \\pmod 9$\n\nNothing about 4738 was special — the same argument works for **every** whole number.'),
    translate('s5', 'proof', 'proof',
      'A reason that works for **every** case — not just the ones you tried.', 'A *proof* is an argument that shows a statement must be true in all cases. Checking examples builds confidence; a proof gives certainty.'),
    choice('s6', 'Which fact does the heavy lifting in the proof?', [['a', 'Every power of 10 leaves remainder 1 when divided by 9'], ['b', '4738 happens to have root 4'], ['c', '9 is the largest digit']], 'a', {
      conceptId: 'mod-proof', hints: ['What lets us replace 1000, 100 and 10 with 1?'], misconceptions: [picked('example', 'b', 'One example can’t prove a rule for every number. The proof works because of something true for **all** powers of 10.')], explanation: 'Because $10^k \\equiv 1 \\pmod 9$, each digit counts just once.',
    }),
    explain('s7', 'Proving the mirror rows', 'In the table, rows $n$ and $9 - n$ were partners whose cells added to 9. Now we can prove it:\n\n$n \\cdot k + (9 - n) \\cdot k = 9k \\equiv 0 \\pmod 9$\n\nTwo digital roots that add to a multiple of 9 must add to exactly 9 (each is between 1 and 9). That’s the butterfly symmetry — proved.'),
    number('s8', 'Since $9 = 3 \\times 3$, the same trick works for 3. What is the remainder of 4738 ÷ 3? (Use the digit sum 22.)', 1, { conceptId: 'mod-proof', hints: ['22 ÷ 3 leaves what remainder?'], explanation: '22 = 21 + 1, so **1**. That’s the divisibility-by-3 rule, explained.' }),
    choice('s9', 'Why does adding 9 never change a digital root?', [['a', 'Because $9 \\equiv 0 \\pmod 9$'], ['b', 'Because 9 is odd'], ['c', 'It’s a coincidence']], 'a', { conceptId: 'mod-proof', hints: ['What is 9 on the mod-9 clock?'], explanation: 'Adding 9 is adding 0 on the mod-9 clock.' }),
  ],
};
export default lesson;
