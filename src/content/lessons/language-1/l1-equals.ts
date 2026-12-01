import type { Lesson } from '../../types';
import { choice, explain, explore, number, picked, story, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'l1-equals', courseId: 'language-1', title: 'What “=” Really Promises', art: 'balance',
  blurb: 'The equals sign is a balance, not “the answer is”.',
  steps: [
    number('s1', 'What number goes in the box?\n\n$3 + 4 = \\square + 5$', 2, {
      conceptId: 'equals-balance', hints: ['The left side is 7. The right side must also be 7.'],
      misconceptions: [typed('answer-is', 7, '7 is what $3 + 4$ makes — but then the right side would be $7 + 5 = 12$, not 7. Both sides must be **equal**.')],
      explanation: 'Left side: 7. So the right side must be 7 too: $\\mathbf{2} + 5 = 7$.',
    }),
    explain('s2', 'A promise, not a command', 'In school, “=” often feels like “and the answer is…”. But to a mathematician, $=$ is a **promise**: *the thing on the left has exactly the same value as the thing on the right.*\n\nThink of it as a balance scale, perfectly level.'),
    translate('s3', 'equals-sign', 'the equals sign',
      'Both sides weigh the same — a level balance.', '$A = B$ means $A$ and $B$ have the same value. It can be read in either direction: $7 = 3 + 4$ is just as true as $3 + 4 = 7$.'),
    explore('s4', 'Here is a balance showing $3x + 5 = 20$. Each blue box is one hidden $x$; each red dot is 1. It’s level — so whatever $x$ is, both sides weigh the same.', { type: 'balance', props: { xValue: 5, ops: [] }, initial: { left: { x: 3, c: 5 }, right: { x: 0, c: 20 } } }),
    number('s5', '$\\square + 6 = 10 + 2$', 6, { conceptId: 'equals-balance', hints: ['The right side is 12.'], explanation: '$6 + 6 = 12$' }),
    choice('s6', 'Is this true? $8 = 5 + 3$', [['a', 'True'], ['b', 'False — it’s backwards']], 'a', { conceptId: 'equals-balance', hints: ['Do both sides have the same value?'], misconceptions: [picked('backwards', 'b', 'Equality works both ways. Both sides are 8, so it’s true.')], explanation: 'True: both sides are 8.' }),
    translate('s7', 'equation', 'equation',
      'A balance with a hidden weight — find what keeps it level.', 'An *equation* is a statement that two expressions are equal, often with an unknown: $3x + 5 = 20$. To *solve* it is to find the value of $x$ that makes it true.'),
    story('s8', 'Remember the very first warm-up we did together? You saw $3x + 5 = 20$, reasoned your way to 15, and then the notation stopped you: *“what’s 3x?”*\n\nYou now know $3x$ means 3 times a number. Let’s finish it.', { title: 'An old friend', art: 'key' }),
    number('s9', 'Solve $3x + 5 = 20$. What is $x$?', 5, {
      conceptId: 'solve-two-step', hints: ['You already found the first step: $20 - 5 = 15$, so $3x = 15$.', 'Three times what is 15?'],
      misconceptions: [typed('stopped-at-15', 15, 'That’s $3x$ — three of them. One $x$ is a third of that.')],
      explanation: '$3x = 15$, so $x = 5$. Check: $3 \\times 5 + 5 = 20$. ✓\n\nThe barrier was never the reasoning — it was the language.',
    }),
  ],
};
export default lesson;
