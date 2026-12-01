import type { Lesson } from '../../types';
import { choice, explain, explore, fraction, number, picked, translate, widgetQ } from '../../build';

type A = { rows: number; cols: number; shadedRows: number; shadedCols: number };

const lesson: Lesson = {
  id: 'f2-multiplying', courseId: 'fractions-2', title: 'A Fraction of a Fraction', art: 'grid-tile',
  blurb: 'Multiplying fractions is finding overlap.',
  steps: [
    explore('s1', 'This square is **one whole**. Shade some red columns and some blue rows, and watch the **black overlap**. Play for a moment.', { type: 'areaGrid', initial: { rows: 4, cols: 3, shadedRows: 1, shadedCols: 1 }, props: { lockSize: true } }),
    widgetQ('s2', 'Shade $\\frac{2}{3}$ with red columns and $\\frac{3}{4}$ with blue rows.', { type: 'areaGrid', initial: { rows: 4, cols: 3, shadedRows: 0, shadedCols: 0 }, props: { lockSize: true } },
      (v: A) => v.shadedCols === 2 && v.shadedRows === 3, { conceptId: 'frac-mul', hints: ['There are 3 columns: shade 2.', 'There are 4 rows: shade 3.'], explanation: 'The black overlap is $\\frac{2}{3}$ **of** $\\frac{3}{4}$.' }),
    fraction('s3', 'What fraction of the whole square is black?', [6, 12], {
      conceptId: 'frac-mul', hints: ['Count the black cells, and count all the cells.'], explanation: '6 of 12 cells: $\\frac{6}{12} = \\frac{1}{2}$. So $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$.',
    }),
    explain('s4', 'Tops times tops, bottoms times bottoms', 'The **bottoms** multiply to count all the cells (3 × 4 = 12). The **tops** multiply to count the overlap (2 × 3 = 6).\n\n$\\frac{2}{3} \\times \\frac{3}{4} = \\frac{2 \\times 3}{3 \\times 4} = \\frac{6}{12}$\n\nNo common denominator needed — multiplying is actually the *easy* one.'),
    translate('s5', 'of-means-times', '“of” means ×',
      '“Half **of** six”, “two-thirds **of** the cake”.', 'In math, *of* between a fraction and an amount means multiply: $\\frac{1}{2}$ of $6$ $= \\frac{1}{2} \\times 6 = 3$.'),
    fraction('s6', '$\\frac{1}{2} \\times \\frac{1}{3} = \;?$', [1, 6], { conceptId: 'frac-mul', hints: ['Half of a third.'], explanation: '$\\frac{1 \\times 1}{2 \\times 3} = \\frac{1}{6}$. Half of a third is a sixth.' }),
    fraction('s7', '$\\frac{2}{5} \\times \\frac{3}{4} = \;?$', [6, 20], { conceptId: 'frac-mul', hints: ['Tops: 2 × 3. Bottoms: 5 × 4.'], explanation: '$\\frac{6}{20} = \\frac{3}{10}$' }),
    number('s8', 'What is $\\frac{1}{3}$ of 12?', 4, { conceptId: 'frac-mul', hints: ['Split 12 into 3 equal groups.'], explanation: '$\\frac{1}{3} \\times 12 = 4$' }),
    choice('s9', 'When you multiply a number by a fraction **less than 1**, the result is…', [['a', 'smaller than the number'], ['b', 'bigger than the number'], ['c', 'always the same']], 'a', {
      conceptId: 'frac-mul-size', hints: ['Half of 12 is…'],
      misconceptions: [picked('mul-bigger', 'b', 'Multiplying by whole numbers makes things bigger — but taking **half of** something makes it smaller. Multiplying by a fraction less than 1 takes *part of* the number.')],
      explanation: 'Taking *part of* something gives less than the whole thing: $\\frac{1}{2} \\times 12 = 6 < 12$.',
    }),
    number('s10', '$\\frac{3}{4} \\times 8 = \;?$', 6, { conceptId: 'frac-mul', hints: ['A quarter of 8 is 2. Three quarters is…'], explanation: '$\\frac{3}{4} \\times 8 = \\frac{24}{4} = 6$' }),
  ],
};
export default lesson;
