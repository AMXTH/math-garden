import type { Lesson } from '../../types';
import { explain, number, translate, widgetQ } from '../../build';

type A = { rows: number; cols: number; shadedRows: number; shadedCols: number };

const lesson: Lesson = {
  id: 'n1-multiplication-area', courseId: 'number-1', title: 'Multiplication Is Area', art: 'grid-tile',
  blurb: 'Rectangles explain times tables, and why 3 × 4 = 4 × 3.',
  steps: [
    widgetQ('s1', 'Make a rectangle **3 columns wide and 4 rows tall** (use the column and row controls), then shade all of it red and blue.', { type: 'areaGrid', initial: { rows: 2, cols: 2, shadedRows: 0, shadedCols: 0 }, props: { mode: 'count' } },
      (v: A) => v.cols === 3 && v.rows === 4 && v.shadedCols === 3 && v.shadedRows === 4,
      { conceptId: 'mult-area', hints: ['Set columns to 3 and rows to 4.', 'Then shade 3 red columns and 4 blue rows.'], explanation: 'Every square is shaded: 3 × 4 = 12 squares.' }),
    number('s2', 'How many little squares fill a 3 × 4 rectangle?', 12, { conceptId: 'mult-area', hints: ['3 in each row, 4 rows.'], explanation: '**12**.' }),
    explain('s3', 'Turn it sideways', 'Rotate the rectangle a quarter turn: it becomes 4 wide and 3 tall. Nothing was added or removed, so $3 \\times 4 = 4 \\times 3$. The order of multiplying doesn’t matter — and the picture *shows* why.', { claim: 'proven' }),
    translate('s4', 'commutative', 'commutative',
      'You can swap the order and get the same answer.', 'An operation is *commutative* if $a \\times b = b \\times a$ for all numbers. Addition and multiplication are; subtraction and division are not ($5 - 3 \\ne 3 - 5$).'),
    number('s5', 'Split it: $7 \\times 12 = 7 \\times 10 + 7 \\times 2$. What is the total?', 84, { conceptId: 'mult-distribute', hints: ['70 + 14'], explanation: '**84**. Cutting a rectangle into two pieces is the distributive law in disguise.' }),
    number('s6', 'Use the same trick: $6 \\times 15 = 6 \\times 10 + 6 \\times 5 = \;?$', 90, { conceptId: 'mult-distribute', hints: ['60 + 30'], explanation: '**90**.' }),
  ],
};
export default lesson;
