import type { Lesson } from '../../types';
import { choice, explain, number, picked, translate } from '../../build';

const lesson: Lesson = {
  id: 'l1-expressions', courseId: 'language-1', title: 'Phrases of Math', art: 'book',
  blurb: 'Expressions, like terms and the distributive law.',
  steps: [
    choice('s1', 'Ali has $n$ marbles. Bo has 4 more than Ali. How many does Bo have?', [['a', '$n + 4$'], ['b', '$4n$'], ['c', '$n - 4$']], 'a', { conceptId: 'var-translate', hints: ['“More than” → add.'], explanation: '$n + 4$' }),
    translate('s2', 'expression', 'expression',
      'A math **phrase** — a recipe for a number, with no “=”.', 'An *expression* combines numbers, letters and operations, like $n + 4$ or $2a + 3b$. It has a value once you know the letters. An expression with an $=$ sign becomes an *equation*.'),
    number('s3', 'Find the value of $2a + 3b$ when $a = 5$ and $b = 2$.', 16, { conceptId: 'var-evaluate', hints: ['$2 \\times 5 + 3 \\times 2$'], explanation: '$10 + 6 = 16$' }),
    explain('s4', 'Like terms', '3 apples + 2 apples = 5 apples. In the same way:\n\n$3x + 2x = 5x$\n\nTerms with the **same letter part** are *like terms*, and you can combine them by adding their coefficients. But $3x + 2$ can’t be combined — x’s and plain numbers are different things.'),
    choice('s5', 'Simplify $4x + 3x$.', [['a', '$7x$'], ['b', '$12x$'], ['c', '$7x^2$'], ['d', '$7$']], 'a', {
      conceptId: 'var-like', hints: ['4 of them plus 3 of them.'], misconceptions: [picked('mult', 'b', 'You’re adding x’s here, not multiplying: 4 x’s + 3 x’s.'), picked('square', 'c', 'Adding x’s doesn’t create $x^2$ — that only comes from multiplying x by x.')], explanation: '$7x$',
    }),
    choice('s6', 'Simplify $2x + 5 + x$.', [['a', '$3x + 5$'], ['b', '$8x$'], ['c', '$7x + x$']], 'a', { conceptId: 'var-like', hints: ['Combine the x’s; the 5 stays on its own.'], explanation: '$2x + x = 3x$, plus 5.' }),
    explain('s7', 'The distributive law', '$3(x + 2)$ means three groups of $(x + 2)$:\n\n$(x + 2) + (x + 2) + (x + 2) = 3x + 6$\n\nThe 3 multiplies **everything** inside the brackets: $3(x + 2) = 3x + 6$.'),
    choice('s8', 'Expand $4(x + 1)$.', [['a', '$4x + 4$'], ['b', '$4x + 1$'], ['c', '$5x$']], 'a', {
      conceptId: 'var-distribute', hints: ['The 4 multiplies both the x and the 1.'], misconceptions: [picked('partial', 'b', 'The 4 multiplies **everything** in the brackets — the 1 too.')], explanation: '$4 \\cdot x + 4 \\cdot 1 = 4x + 4$',
    }),
    number('s9', 'What is $3(x + 2)$ when $x = 4$?', 18, { conceptId: 'var-evaluate', hints: ['Brackets first: 4 + 2.'], explanation: '$3 \\times 6 = 18$ (and $3x + 6 = 12 + 6 = 18$ too).' }),
  ],
};
export default lesson;
