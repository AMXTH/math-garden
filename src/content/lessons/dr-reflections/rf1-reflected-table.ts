import type { Lesson } from '../../types';
import { choice, explain, explore, number } from '../../build';

const full = { revealed: Array.from({ length: 9 }, () => Array(9).fill(true)) };

const lesson: Lesson = {
  id: 'rf1-reflected-table', courseId: 'dr-reflections', title: 'Reflected Rows', art: 'nine-wheel',
  blurb: 'Partner rows don’t just add to 9 — they run in reverse.',
  steps: [
    explore('s1', 'The digital-root table again, partner rows in matching colors. Read row 2 left to right, then row 7 **right to left** (ignore the last column).', { type: 'drTable', props: { highlight: 'mirror', revealAllButton: false }, initial: full }),
    choice('s2', 'Row 2 (first eight cells) is 2, 4, 6, 8, 1, 3, 5, 7. Row 7 is 7, 5, 3, 1, 8, 6, 4, 2. What is row 7?', [['a', 'Row 2 reversed'], ['b', 'Row 2 shifted by one'], ['c', 'Unrelated']], 'a', {
      conceptId: 'refl-rows', hints: ['Read row 7 backwards.'], explanation: 'Read backwards, row 7 is exactly row 2. The rows are **reflections**, not just partners.', claim: 'proven',
    }),
    number('s3', 'Row 4 is 4, 8, 3, 7, 2, 6, 1, 5. Its partner is row 5. What is the **first** number in row 5?', 5, {
      conceptId: 'refl-rows', hints: ['Row 5 is row 4 reversed.'], explanation: 'Row 4 reversed starts with **5**: 5, 1, 6, 2, 7, 3, 8, 4.',
    }),
    explain('s4', 'Why the rows reverse', 'On the mod-9 clock, $9 - a$ is the same as $-a$. So the cell in row $9-a$, column $k$ is\n\n$(9-a)\\,k \\equiv -ak \\pmod 9$\n\nand the cell in row $a$, column $9-k$ is\n\n$a\\,(9-k) \\equiv -ak \\pmod 9$\n\nThey’re equal. **Row $9-a$ read forwards is row $a$ read backwards.** The partner rows are mirror images because $9-a$ is the opposite of $a$ on the clock.', { claim: 'proven' }),
    explain('s5', 'The fifth pair', 'Alongside 1–8, 2–7, 3–6 and 4–5 sits **0–9**: two names for the same position on the clock. The digital root writes it 9; mod 9 writes it 0. They aren’t the same integer, but they are the same **residue** — the same spot on the circle.', { claim: 'proven' }),
  ],
};
export default lesson;
