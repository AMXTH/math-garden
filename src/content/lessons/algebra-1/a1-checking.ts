import type { Lesson } from '../../types';
import { choice, explain, number, translate } from '../../build';

const lesson: Lesson = {
  id: 'a1-checking', courseId: 'algebra-1', title: 'Check Your Work', art: 'magnifier',
  blurb: 'Plug it back in — the most reliable habit in math.',
  steps: [
    explain('s1', 'You can always check', 'The beautiful thing about an equation: once you have an answer, you can **test** it. Put your value back in for $x$ and see if both sides match.'),
    choice('s2', 'Is $x = 3$ a solution of $4x - 2 = 10$?', [['a', 'Yes'], ['b', 'No']], 'a', { conceptId: 'solve-check', hints: ['$4 \\times 3 - 2 = ?$'], explanation: '$12 - 2 = 10$ ✓ Yes.' }),
    choice('s3', 'Is $x = 2$ a solution of $3x + 4 = 11$?', [['a', 'Yes'], ['b', 'No']], 'b', { conceptId: 'solve-check', hints: ['$3 \\times 2 + 4 = ?$'], explanation: '$6 + 4 = 10$, not 11. No.' }),
    translate('s4', 'substitute', 'substitute & solution',
      'Try the number in place of the letter, and see if it fits.', 'To *substitute* is to replace a variable with a number. A value is a *solution* of an equation if substituting it makes both sides equal.'),
    number('s5', 'Someone says $x = 4$ solves $6x - 4 = 20$. Substitute: what does $6x - 4$ equal when $x = 4$?', 20, { conceptId: 'solve-check', hints: ['$6 \\times 4 - 4$'], explanation: '$24 - 4 = 20$ — they were right.' }),
    choice('s6', 'Someone says $x = 3$ solves $2x + 7 = 15$. Are they right?', [['a', 'Yes'], ['b', 'No']], 'b', { conceptId: 'solve-check', hints: ['$2 \\times 3 + 7$'], explanation: '$6 + 7 = 13 \\ne 15$. Not a solution.' }),
    number('s7', 'Then what **is** the solution of $2x + 7 = 15$?', 4, { conceptId: 'solve-two-step', hints: ['Subtract 7, then divide by 2.'], explanation: '$2x = 8$, $x = 4$. Check: $8 + 7 = 15$ ✓' }),
    number('s8', 'Solve and check: $7x - 5 = 30$.', 5, { conceptId: 'solve-two-step', hints: ['Add 5 to both sides.'], explanation: '$7x = 35$, $x = 5$. Check: $35 - 5 = 30$ ✓' }),
  ],
};
export default lesson;
