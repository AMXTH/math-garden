import type { Lesson } from '../../types';
import { choice, explain, explore, number, picked, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'l1-letters', courseId: 'language-1', title: 'Letters That Stand for Numbers', art: 'gears',
  blurb: 'Why mathematicians write 3x — and what it means.',
  steps: [
    explore('s1', 'This machine follows a secret rule. Pick an input with + and −, press **Run**, and watch what comes out. Try a few.', { type: 'functionMachine', props: { rule: (x: number) => 3 * x, hidden: true, max: 12 }, initial: { input: 2, history: [] } }),
    number('s2', 'The machine turns 2 into 6 and 5 into 15. What will it turn **4** into?', 12, { conceptId: 'var-rule', hints: ['What do you do to 2 to get 6?'], explanation: 'It multiplies by 3: 4 → **12**.' }),
    explain('s3', 'A rule for every number', 'How would you write the machine’s rule so it works for **any** input?\n\n“Three times whatever goes in.”\n\nThat sentence is long. Mathematicians shorten “whatever goes in” to a single letter.'),
    translate('s4', 'variable', 'variable',
      '“Whatever number goes in” — a placeholder for a number.',
      'A *variable* is a letter that stands for a number, like $x$ or $n$.\nThe machine’s rule is $3x$, which means $3 \\times x$. Writing the 3 right next to the letter **means multiply** — the × is left out so it isn’t confused with the letter x.',
      'If $x = 4$, then $3x = 3 \\times 4 = 12$.'),
    number('s5', 'If $x = 4$, what is $3x$?', 12, {
      conceptId: 'var-evaluate', hints: ['$3x$ means $3 \\times x$.'],
      misconceptions: [typed('concat', 34, 'Writing 3 next to x doesn’t glue the digits together — it means **3 times x**.')],
      explanation: '$3 \\times 4 = 12$',
    }),
    number('s6', 'If $x = 7$, what is $x + 5$?', 12, { conceptId: 'var-evaluate', hints: ['Replace x with 7.'], explanation: '$7 + 5 = 12$' }),
    number('s7', 'If $n = 6$, what is $2n - 1$?', 11, { conceptId: 'var-evaluate', hints: ['$2n$ is $2 \\times 6$.'], explanation: '$2 \\times 6 - 1 = 11$' }),
    choice('s8', 'Which means “five more than a number $n$”?', [['a', '$n + 5$'], ['b', '$5n$'], ['c', '$n - 5$']], 'a', {
      conceptId: 'var-translate', hints: ['“More than” means add.'], misconceptions: [picked('times', 'b', '$5n$ is five **times** n. “Five more than” means add five.')], explanation: '$n + 5$',
    }),
    translate('s9', 'coefficient', 'coefficient',
      'The number stuck to the front of a letter — how many of it you have.', 'In $3x$, the *coefficient* is 3. In $x$ on its own, the coefficient is 1 (one x).'),
    choice('s10', 'Which is the same as $x + x + x$?', [['a', '$3x$'], ['b', '$x^3$'], ['c', '$x + 3$']], 'a', {
      conceptId: 'var-like', hints: ['Three x’s, added.'], misconceptions: [picked('power', 'b', '$x^3$ means $x \\times x \\times x$ — multiplying. Adding three x’s gives three of them: $3x$.')], explanation: 'Three x’s: $3x$.',
    }),
  ],
};
export default lesson;
