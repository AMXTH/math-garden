import type { Lesson } from '../../types';
import { choice, explain, explore, number, story, typed, widgetQ } from '../../build';

type Clock = { position: number; path: number[] };
const full = { revealed: Array.from({ length: 9 }, () => Array(9).fill(true)) };

const lesson: Lesson = {
  id: 'dr4-symmetry', courseId: 'dr-intro', title: 'Hidden Symmetry', art: 'nine-wheel',
  blurb: 'Mirror rows, two families, and a loop that never ends.',
  steps: [
    explore('s1', 'The table again, with **partner rows** painted the same color. Row 1 with row 8, row 2 with row 7…', { type: 'drTable', props: { highlight: 'mirror', revealAllButton: false }, initial: full }),
    number('s2', 'Row 1 is 1, 2, 3, 4, 5, 6, 7, 8, 9.\nRow 8 is 8, 7, 6, 5, 4, 3, 2, 1, 9.\n\nAdd them cell by cell — 1 + 8, 2 + 7, 3 + 6… What does each of the first eight pairs add up to?', 9, {
      conceptId: 'dr-mirror', hints: ['Try the first pair: 1 + 8.'], explanation: 'Every pair makes **9**: 1+8, 2+7, 3+6, 4+5, …',
    }),
    number('s3', 'Row 2’s partner is row …?', 7, {
      conceptId: 'dr-mirror', hints: ['Partners add up to 9.'], misconceptions: [typed('double', 4, 'Close idea, but partners don’t double — they **add to 9**.')], explanation: '2 + 7 = 9, so row 2 partners with row **7**.',
    }),
    explain('s4', 'Mirror partners', 'Rows **n** and **9 − n** are partners: 1 & 8, 2 & 7, 3 & 6, 4 & 5.\n\nCell by cell, partners add to 9. Row 8 is row 1 read backwards; row 7 is row 2 read backwards. The table is folded around the middle like a butterfly.'),
    explore('s5', 'Now look along the **diagonals**. The red cells run from the top-left corner down; the blue cells run the other way.', { type: 'drTable', props: { highlight: 'diagonal', revealAllButton: false }, initial: full }),
    choice('s6', 'If you folded the table along the red diagonal, would the two halves match?', [['a', 'Yes'], ['b', 'No']], 'a', {
      conceptId: 'dr-diagonal', hints: ['Compare 3 × 7 with 7 × 3.'], explanation: 'Yes — 3 × 7 and 7 × 3 are the same number, so the cell in row 3, column 7 matches row 7, column 3.',
    }),
    explore('s7', 'Here are the nine digital roots arranged in a circle. Start at **1** and keep **doubling** (and taking the root): tap × 2.', { type: 'modClock', props: { n: 9, labels: 'dr', multiplyBy: 2, allowPick: false }, initial: { position: 1, path: [1] } }),
    widgetQ('s8', 'Double your way around until you land **back on 1**.', { type: 'modClock', props: { n: 9, labels: 'dr', multiplyBy: 2, allowPick: false }, initial: { position: 1, path: [1] } },
      (v: Clock) => v.path.length >= 7 && v.position === 1,
      { conceptId: 'dr-doubling', hints: ['1, 2, 4, 8, then 16 → 7…'], explanation: '1 → 2 → 4 → 8 → 7 → 5 → 1. A closed loop.' }),
    number('s9', 'How many doublings did it take to get back to 1?', 6, { conceptId: 'dr-doubling', hints: ['Count the arrows: 1→2→4→8→7→5→1.'], explanation: '**6** steps: 1, 2, 4, 8, 7, 5 — and home.' }),
    widgetQ('s10', 'Now start at **3** instead. Tap 3 on the circle, then double a few times.', { type: 'modClock', props: { n: 9, labels: 'dr', multiplyBy: 2 }, initial: { position: 1, path: [1] } },
      (v: Clock) => v.path[0] === 3 && v.path.length >= 3,
      { conceptId: 'dr-369', hints: ['Tap the 3 on the circle first, then press × 2.'], explanation: '3 → 6 → 12 → 3 → 6 … The 3 and 6 swap forever, and 9 doubles to 18 → 9: it never moves.' }),
    explain('s11', 'Two families', 'The nine digits split into two families:\n\n- **1, 2, 4, 8, 7, 5** — the doubling loop. Start anywhere in it and you never leave it.\n- **3, 6, 9** — 3 and 6 trade places forever; 9 never moves.\n\nNo amount of doubling takes you from one family to the other.', { art: 'nine-wheel' }),
    explore('s12', 'Finally, the whole table painted by value. This pattern is traditionally known as the **Vedic square**, and it has turned up in art and design for centuries. Notice the symmetry you now understand: the mirror rows, the 3-6-9 grid, the diagonal fold.', { type: 'drTable', props: { highlight: 'color', revealAllButton: false }, initial: full }),
    story('s13', 'You’ve noticed something real: patterns of 9, mirror partners, two families that never mix.\n\nThere’s a **deeper reason** behind every one of them. When digital roots return later on your map, you’ll learn the language for it — and prove each pattern, not just see it.', { title: 'We’ll come back to this', art: 'star-circle' }),
  ],
};
export default lesson;
