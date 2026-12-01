import type { Lesson } from '../../types';
import { choice, explain, number, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'l1-order', courseId: 'language-1', title: 'Order of Operations', art: 'tiles',
  blurb: 'The grammar that makes 2 + 3 × 4 mean one thing.',
  steps: [
    number('s1', '$2 + 3 \\times 4 = \;?$', 14, {
      conceptId: 'order-ops', hints: ['Mathematicians agree to multiply before adding.'],
      misconceptions: [typed('left-to-right', 20, 'Reading left to right gives 20 — but the agreed grammar is to **multiply first**: 3 × 4 = 12, then 2 + 12.')],
      explanation: '$3 \\times 4 = 12$, then $2 + 12 = 14$.',
    }),
    explain('s2', 'A grammar everyone shares', 'Without a rule, $2 + 3 \\times 4$ could mean 14 or 20. So mathematicians agreed on an order. It isn’t a law of nature — it’s grammar, like the rule that adjectives come before nouns in English.\n\nMultiplication binds tighter than addition: think of $3 \\times 4$ as a single chunk.'),
    translate('s3', 'order-of-operations', 'order of operations',
      'What to do first when an expression has several operations.',
      '1. **Brackets** $( )$\n2. **Exponents** (powers)\n3. **Multiply and divide**, left to right\n4. **Add and subtract**, left to right'),
    number('s4', '$(2 + 3) \\times 4 = \;?$', 20, { conceptId: 'order-ops', hints: ['Brackets first.'], explanation: '$5 \\times 4 = 20$. Brackets let you override the usual order.' }),
    number('s5', '$10 - 4 - 3 = \;?$', 3, { conceptId: 'order-ops', hints: ['Subtraction goes left to right.'], misconceptions: [typed('right-first', 9, 'That did $4 - 3$ first. Same-level operations go **left to right**: $10 - 4 = 6$, then $6 - 3$.')], explanation: '$6 - 3 = 3$' }),
    number('s6', '$18 \\div 3 \\times 2 = \;?$', 12, { conceptId: 'order-ops', hints: ['Divide and multiply are the same level: left to right.'], misconceptions: [typed('mult-first', 3, 'Multiplying doesn’t outrank dividing — they share a level, so go left to right: $18 \\div 3 = 6$, then $\\times 2$.')], explanation: '$6 \\times 2 = 12$' }),
    number('s7', '$5 + 2 \\times (8 - 3) = \;?$', 15, { conceptId: 'order-ops', hints: ['Brackets: 8 − 3 = 5.', 'Then 2 × 5 before adding.'], misconceptions: [typed('add-first', 35, 'After the brackets, multiply before adding: $2 \\times 5 = 10$, then $5 + 10$.')], explanation: '$5 + 2 \\times 5 = 5 + 10 = 15$' }),
    number('s8', '$20 - 2 \\times 3 + 1 = \;?$', 15, { conceptId: 'order-ops', hints: ['2 × 3 first.', '20 − 6 + 1, left to right.'], explanation: '$20 - 6 + 1 = 15$' }),
    choice('s9', 'Where should the brackets go so that $2 + 3 \\times 4$ equals 20?', [['a', '$(2 + 3) \\times 4$'], ['b', '$2 + (3 \\times 4)$']], 'a', { conceptId: 'order-ops', hints: ['You want the adding to happen first.'], explanation: '$(2 + 3) \\times 4 = 20$. The other version is just 14 again.' }),
  ],
};
export default lesson;
