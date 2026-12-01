import type { Lesson } from '../../types';
import { choice, explain, fraction, number, picked, translate } from '../../build';

const lesson: Lesson = {
  id: 'f3-percent', courseId: 'fractions-3', title: 'Out of a Hundred', art: 'grid-tile',
  blurb: 'Percent is a fraction with its bottom fixed at 100.',
  steps: [
    fraction('s1', 'A grid has 100 squares; 37 are shaded. What fraction is shaded?', [37, 100], { conceptId: 'pct-meaning', hints: ['37 out of 100.'], explanation: '$\\frac{37}{100}$' }),
    translate('s2', 'percent', 'percent (%)',
      '“Out of a hundred.”', '*Per cent* is Latin for “per hundred”. $37\\%$ means $\\frac{37}{100}$, or $0.37$.'),
    number('s3', 'Write $\\frac{1}{2}$ as a percent.', 50, { conceptId: 'pct-convert', hints: ['$\\frac{1}{2} = \\frac{?}{100}$'], explanation: '$\\frac{50}{100} = 50\\%$' }),
    number('s4', 'Write $\\frac{3}{4}$ as a percent.', 75, { conceptId: 'pct-convert', hints: ['$\\frac{3}{4} = \\frac{75}{100}$'], explanation: '$75\\%$' }),
    number('s5', 'What is 25% of 80?', 20, { conceptId: 'pct-of', hints: ['25% is a quarter.'], explanation: 'A quarter of 80 is **20**.' }),
    number('s6', 'What is 10% of 350?', 35, { conceptId: 'pct-of', hints: ['10% is a tenth.'], explanation: 'A tenth of 350 is **35**.' }),
    explain('s7', 'The 10% trick', 'To find 10%, divide by 10. From there you can build almost anything:\n\n- 5% is half of 10%\n- 20% is double 10%\n- 15% is 10% + 5%\n\nAnd “percent **of**” means multiply: $15\\%$ of $40 = 0.15 \\times 40$.'),
    number('s8', 'What is 15% of 40?', 6, { conceptId: 'pct-of', hints: ['10% of 40 is 4. 5% is half of that.'], explanation: '4 + 2 = **6**.' }),
    number('s9', 'A \\$60 jacket is 30% off. How many dollars do you save?', 18, { conceptId: 'pct-of', hints: ['10% of 60 is 6.'], explanation: '3 × 6 = **\\$18**.' }),
    number('s10', 'So what do you pay?', 42, { conceptId: 'pct-of', hints: ['60 − 18'], explanation: '\\$60 − \\$18 = **\\$42** (which is 70% of 60).' }),
    choice('s11', 'Which percent equals $0.6$?', [['a', '6%'], ['b', '60%'], ['c', '0.6%']], 'b', {
      conceptId: 'pct-convert', hints: ['0.6 = 0.60 = 60 hundredths.'], misconceptions: [picked('six-pct', 'a', '6% is $0.06$. $0.6$ is six **tenths**, which is sixty hundredths.')], explanation: '$0.6 = \\frac{60}{100} = 60\\%$',
    }),
  ],
};
export default lesson;
