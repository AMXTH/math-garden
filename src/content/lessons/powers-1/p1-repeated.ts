import type { Lesson } from '../../types';
import { explain, number, translate, typed, widgetQ } from '../../build';

type A = { rows: number; cols: number; shadedRows: number; shadedCols: number };

const lesson: Lesson = {
  id: 'p1-repeated', courseId: 'powers-1', title: 'Repeated Multiplication', art: 'seedling',
  blurb: 'Squares, cubes, and the shorthand for doubling.',
  steps: [
    number('s1', 'A cell splits in two every hour. Start with 1 cell. How many after **5** hours?', 32, {
      conceptId: 'pow-meaning', hints: ['1 → 2 → 4 → 8 → …'], misconceptions: [typed('times', 10, 'That’s 2 × 5 — adding 2 five times. Each hour *doubles*: multiply by 2 five times.')],
      explanation: '$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.',
    }),
    translate('s2', 'exponent', 'exponent (power)',
      'How many times you multiply a number by itself.', '$2^5$ means $2 \\times 2 \\times 2 \\times 2 \\times 2$. The small raised 5 is the *exponent*; the 2 is the *base*. Read “2 to the power 5”.', '$2^5 = 32$, but $2 \\times 5 = 10$ — very different!'),
    widgetQ('s3', 'Build a **square** 4 by 4 and shade all of it.', { type: 'areaGrid', initial: { rows: 2, cols: 2, shadedRows: 0, shadedCols: 0 }, props: { mode: 'count' } },
      (v: A) => v.rows === 4 && v.cols === 4 && v.shadedRows === 4 && v.shadedCols === 4,
      { conceptId: 'pow-square', hints: ['4 columns, 4 rows, all shaded.'], explanation: '16 squares: $4^2 = 16$. That’s why we say “four **squared**”.' }),
    number('s4', 'A cube is 3 blocks long, 3 wide and 3 tall. How many blocks? ($3^3$)', 27, { conceptId: 'pow-cube', hints: ['3 × 3 × 3'], explanation: '**27** — “three **cubed**”.' }),
    number('s5', '$10^4 = \;?$', 10000, { conceptId: 'pow-meaning', hints: ['A 1 followed by four zeros.'], explanation: '**10,000**. Powers of ten are the place values: ones, tens, hundreds…' }),
    explain('s6', 'Powers grow fast', '$2^{10} = 1024$, about a thousand. $2^{20}$ is about a million. That’s why the lily pads covered half the lake only one day before the end.', { claim: 'proven' }),
  ],
};
export default lesson;
