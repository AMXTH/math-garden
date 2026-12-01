import type { Lesson } from '../../types';
import { explain, number, typed, widgetQ } from '../../build';

type B = { left: { x: number; c: number }; right: { x: number; c: number } };

const lesson: Lesson = {
  id: 'a1-two-step', courseId: 'algebra-1', title: 'Two Steps', art: 'balance',
  blurb: 'Undo things in reverse order — like taking off shoes before socks.',
  steps: [
    widgetQ('s1', 'Solve $3x + 5 = 20$ on the balance. Get one $x$ alone on the left.',
      { type: 'balance', props: { xValue: 5, ops: ['sub1', 'div'] }, initial: { left: { x: 3, c: 5 }, right: { x: 0, c: 20 } } },
      (v: B) => v.left.x === 1 && v.left.c === 0 && v.right.c === 5,
      { conceptId: 'solve-two-step', hints: ['First remove the 5 loose dots (from both sides).', 'Then split both sides into 3 equal groups.'], explanation: '$3x + 5 = 20$ → $3x = 15$ → $x = 5$.' }),
    explain('s2', 'Reverse order', 'To build $3x + 5$, you first **multiply** x by 3, then **add** 5.\n\nTo undo it, go backwards: first **subtract** 5, then **divide** by 3. Like getting undressed — shoes off before socks.'),
    number('s3', 'Solve $2x + 3 = 11$.', 4, { conceptId: 'solve-two-step', hints: ['Subtract 3: $2x = 8$.'], explanation: '$2x = 8$, $x = 4$' }),
    number('s4', 'Solve $4x - 7 = 13$.', 5, { conceptId: 'solve-two-step', hints: ['Add 7 to both sides.'], misconceptions: [typed('sign', 1.5, 'Undo “− 7” by **adding** 7: $4x = 20$.')], explanation: '$4x = 20$, $x = 5$' }),
    number('s5', 'Solve $\\frac{x}{3} + 2 = 6$.', 12, { conceptId: 'solve-two-step', hints: ['Subtract 2 first.', '$\\frac{x}{3} = 4$'], explanation: '$\\frac{x}{3} = 4$, so $x = 12$' }),
    number('s6', 'Solve $2(x - 3) = 10$.', 8, { conceptId: 'solve-two-step', hints: ['Divide both sides by 2 first.', '$x - 3 = 5$'], explanation: '$x - 3 = 5$, so $x = 8$' }),
    widgetQ('s7', 'Now x’s on **both** sides: $5x + 2 = 3x + 10$. Get a single $x$ alone on the left.',
      { type: 'balance', props: { xValue: 4, ops: ['subx', 'sub1', 'div'] }, initial: { left: { x: 5, c: 2 }, right: { x: 3, c: 10 } } },
      (v: B) => v.left.x === 1 && v.left.c === 0 && v.right.x === 0 && v.right.c === 4,
      { conceptId: 'solve-both-sides', hints: ['Take an x from both sides until the right has none.', 'Then remove loose dots, then divide.'], explanation: '$2x + 2 = 10$ → $2x = 8$ → $x = 4$' }),
    number('s8', 'Solve $5x + 2 = 3x + 10$.', 4, { conceptId: 'solve-both-sides', hints: ['You just did it on the balance!'], explanation: '$x = 4$. Check: $22 = 22$ ✓' }),
    number('s9', 'Solve $7x - 4 = 2x + 21$.', 5, { conceptId: 'solve-both-sides', hints: ['Subtract 2x from both sides.', '$5x - 4 = 21$'], explanation: '$5x = 25$, $x = 5$' }),
  ],
};
export default lesson;
