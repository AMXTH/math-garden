import type { Lesson } from '../../types';
import { explain, number, translate, typed, widgetQ } from '../../build';

type B = { left: { x: number; c: number }; right: { x: number; c: number } };
const isolated = (val: number) => (v: B) => v.left.x === 1 && v.left.c === 0 && v.right.x === 0 && v.right.c === val;

const lesson: Lesson = {
  id: 'a1-balance', courseId: 'algebra-1', title: 'Keep It Level', art: 'balance',
  blurb: 'Solve equations by doing the same thing to both sides.',
  steps: [
    widgetQ('s1', 'The scale shows $x + 3 = 7$, perfectly level.\n\nTake away 1 from **both** sides at a time until the $x$ box is alone on the left.',
      { type: 'balance', props: { xValue: 4, ops: ['sub1'] }, initial: { left: { x: 1, c: 3 }, right: { x: 0, c: 7 } } }, isolated(4),
      { conceptId: 'solve-one-step', hints: ['Press “− 1 from both” until there are no red dots on the left.'], explanation: 'Three times, and you’re left with $x = 4$.' }),
    number('s2', 'So what is $x$?', 4, { conceptId: 'solve-one-step', hints: ['Read the right side.'], explanation: '$x = 4$. Check: $4 + 3 = 7$ ✓' }),
    explain('s3', 'The golden rule', 'An equation is a level balance. You may do **anything** to it — add, subtract, multiply, divide — as long as you do **the same thing to both sides**. Then it stays level, and stays true.\n\nThe goal: get $x$ alone.'),
    widgetQ('s4', 'Now $3x = 12$. Get **one** $x$ alone.',
      { type: 'balance', props: { xValue: 4, ops: ['div'] }, initial: { left: { x: 3, c: 0 }, right: { x: 0, c: 12 } } }, isolated(4),
      { conceptId: 'solve-one-step', hints: ['Divide both sides into 3 equal groups.'], explanation: '$3x = 12$ → divide both sides by 3 → $x = 4$.' }),
    number('s5', 'Solve $x + 9 = 15$.', 6, { conceptId: 'solve-one-step', hints: ['Take 9 from both sides.'], explanation: '$x = 15 - 9 = 6$' }),
    number('s6', 'Solve $5x = 35$.', 7, { conceptId: 'solve-one-step', hints: ['Divide both sides by 5.'], explanation: '$x = 35 \\div 5 = 7$' }),
    translate('s7', 'inverse-operation', 'inverse operation',
      'The move that **undoes** another move.', 'Addition and subtraction are *inverse operations*; so are multiplication and division. To undo “+ 9”, subtract 9. To undo “× 5”, divide by 5.'),
    number('s8', 'Solve $x - 4 = 10$.', 14, {
      conceptId: 'solve-one-step', hints: ['What undoes “− 4”?'], misconceptions: [typed('wrong-inverse', 6, 'If $x$ were 6, then $6 - 4 = 2$, not 10. To undo subtracting 4, **add** 4 to both sides.')], explanation: '$x = 10 + 4 = 14$',
    }),
    number('s9', 'Solve $\\frac{x}{3} = 5$.', 15, { conceptId: 'solve-one-step', hints: ['$\\frac{x}{3}$ means x divided by 3. Undo it by multiplying by 3.'], explanation: '$x = 5 \\times 3 = 15$' }),
  ],
};
export default lesson;
