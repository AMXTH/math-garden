import type { Lesson } from '../../types';
import { choice, fraction, number, story } from '../../build';

const lesson: Lesson = {
  id: 'f3-checkpoint', courseId: 'fractions-3', title: 'Checkpoint: Three Outfits', art: 'key',
  blurb: 'Fractions, decimals, percents and ratios — one idea, many forms.',
  steps: [
    story('s0', 'Fractions, decimals and percents are the same idea wearing different clothes. Let’s see you switch outfits.', { title: 'Checkpoint' }),
    number('s1', 'Write $\\frac{2}{5}$ as a decimal.', 0.4, { conceptId: 'dec-convert', hints: ['$\\frac{2}{5} = \\frac{4}{10}$'], explanation: '$0.4$' }),
    number('s2', 'Write $0.35$ as a percent.', 35, { conceptId: 'pct-convert', hints: ['35 hundredths.'], explanation: '$35\\%$' }),
    fraction('s3', 'Write 80% as a fraction in simplest form.', [4, 5], { strict: true, conceptId: 'pct-convert', hints: ['$\\frac{80}{100}$, then simplify.'], explanation: '$\\frac{80}{100} = \\frac{4}{5}$' }),
    number('s4', 'What is 20% of 45?', 9, { conceptId: 'pct-of', hints: ['10% is 4.5.'], explanation: '2 × 4.5 = **9**' }),
    choice('s5', 'Which is largest?', [['a', '$\\frac{3}{5}$'], ['b', '$0.58$'], ['c', '$61\\%$']], 'c', { conceptId: 'dec-compare', hints: ['Turn them all into percents.'], explanation: '60%, 58%, 61% — **61%** wins.' }),
    number('s6', 'Paint is mixed blue to white in the ratio $1:4$. For 3 liters of blue, how many liters of white?', 12, { conceptId: 'ratio-scale', hints: ['Multiply both by 3.'], explanation: '$3:12$ — **12** liters.' }),
    number('s7', 'A car travels 150 km in 2 hours. At the same speed, how far in 5 hours?', 375, { conceptId: 'prop-unit-rate', hints: ['75 km per hour.'], explanation: '75 × 5 = **375** km.' }),
    number('s8', 'Find $x$: $\\frac{4}{10} = \\frac{x}{25}$', 10, { conceptId: 'prop-solve', hints: ['$\\frac{4}{10} = 0.4$', '0.4 of 25.'], explanation: '$x = 10$' }),
  ],
};
export default lesson;
