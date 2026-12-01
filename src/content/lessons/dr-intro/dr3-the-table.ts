import type { Lesson } from '../../types';
import { choice, explain, explore, number, story, typed, widgetQ } from '../../build';

type T = { revealed: boolean[][] };
const full = { revealed: Array.from({ length: 9 }, () => Array(9).fill(true)) };

const lesson: Lesson = {
  id: 'dr3-the-table', courseId: 'dr-intro', title: 'The Digital Root Table', art: 'grid-tile',
  blurb: 'A times table where every answer shrinks to one digit.',
  steps: [
    story('s1', 'Picture the ordinary times table — 1 × 1 up to 9 × 9.\n\nNow replace every answer with its **digital root**. 7 × 8 = 56 becomes 2. 6 × 6 = 36 becomes 9.\n\nLet’s build it.', { art: 'grid-tile' }),
    widgetQ('s2', 'Tap the cell for **3 × 3** to fill it in.', { type: 'drTable', props: { revealAllButton: false } }, (v: T) => v.revealed[2][2],
      { conceptId: 'dr-table', hints: ['Find row 3, then column 3.'], explanation: '3 × 3 = 9, and dr(9) = 9.' }),
    number('s3', 'What will the cell for **7 × 8** show?', 2, {
      conceptId: 'dr-table', hints: ['7 × 8 = 56.', '5 + 6 = 11, keep going.'],
      misconceptions: [typed('no-root', 56, 'That’s 7 × 8 — now take its digital root.'), typed('half-root', 11, 'One more step: 1 + 1.')],
      explanation: '7 × 8 = 56 → 11 → **2**.',
    }),
    widgetQ('s4', 'Fill in **the whole row for 2** (tap each cell in row 2).', { type: 'drTable', props: { revealAllButton: false } }, (v: T) => v.revealed[1].every(Boolean),
      { conceptId: 'dr-table', hints: ['Row 2 is the second row from the top.'], explanation: 'Row 2 reads 2, 4, 6, 8, 1, 3, 5, 7, 9 — 10 becomes 1, 12 becomes 3, and so on.' }),
    explore('s5', 'Here is the whole table. Look at **row 9** and **column 9**.', { type: 'drTable', props: { highlight: 'nine', revealAllButton: false }, initial: full }),
    choice('s6', 'What is in every cell of row 9?', [['a', '9'], ['b', '0'], ['c', 'The numbers 1 to 9']], 'a', {
      conceptId: 'dr-nine', hints: ['9 × 4 = 36. What’s its root?'], explanation: 'Every multiple of 9 has digital root **9**. Nine swallows whatever it touches.',
    }),
    explain('s7', 'Nine swallows everything', 'Any number times 9 has digital root 9. Remember how adding 9 changes nothing? Multiplying by 9 is the mirror of that: it lands you on 9 every time.'),
    number('s8', 'Row 3 repeats a short pattern: 3, 6, 9, 3, 6, 9, …\n\nWhat is $\\text{dr}(3 \\times 7)$?', 3, {
      conceptId: 'dr-table', hints: ['3 × 7 = 21.'], explanation: '21 → **3**. Row 3 cycles 3, 6, 9 forever.',
    }),
    choice('s9', 'Which digits ever appear in **row 6**?', [['a', 'Only 3, 6 and 9'], ['b', 'Only 6'], ['c', 'All of 1 to 9'], ['d', '2, 4, 6 and 8']], 'a', {
      conceptId: 'dr-369', hints: ['6 × 1 = 6, 6 × 2 = 12 → 3, 6 × 3 = 18 → 9 …'], explanation: 'Row 6 is 6, 3, 9, 6, 3, 9, … — only 3, 6 and 9.',
    }),
    explore('s10', 'Here the 3s, 6s and 9s are lit up. They live on their own grid of rows and columns — 3, 6 and 9.', { type: 'drTable', props: { highlight: '369', revealAllButton: false }, initial: full }),
    number('s11', 'How many **different** digits appear in row 1?', 9, { conceptId: 'dr-table', hints: ['Row 1 is just 1, 2, 3, …'], explanation: 'Row 1 is 1 through 9 — all **9** digits.' }),
    choice('s12', 'Rows 1, 2, 4, 5, 7 and 8 each contain…', [['a', 'every digit from 1 to 9, exactly once'], ['b', 'only odd digits'], ['c', 'repeats of three digits']], 'a', {
      conceptId: 'dr-table', hints: ['Look at row 2 again: 2, 4, 6, 8, 1, 3, 5, 7, 9.'], explanation: 'Those rows are shuffles of 1 to 9 — each digit exactly once. Rows 3 and 6 are different: they only use 3, 6, 9.',
    }),
  ],
};
export default lesson;
