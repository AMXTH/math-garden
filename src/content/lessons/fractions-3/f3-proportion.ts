import type { Lesson } from '../../types';
import { choice, explain, number, translate } from '../../build';

const lesson: Lesson = {
  id: 'f3-proportion', courseId: 'fractions-3', title: 'Proportional Thinking', art: 'balance',
  blurb: 'Unit rates, scaling up, and your first “x”.',
  steps: [
    number('s1', '3 notebooks cost \\$6. How much do 7 notebooks cost?', 14, { conceptId: 'prop-unit-rate', hints: ['How much is **one** notebook?'], explanation: 'One costs \\$2, so 7 cost **\\$14**.' }),
    translate('s2', 'unit-rate', 'unit rate',
      'How much for **one**.', 'A *unit rate* is a ratio with 1 in the bottom: $\\$2$ per notebook, 60 km per hour, 5 minutes per km. Find it once, and scaling becomes multiplication.'),
    number('s3', 'You run 5 km in 25 minutes. How many minutes per km?', 5, { conceptId: 'prop-unit-rate', hints: ['25 ÷ 5'], explanation: '**5** minutes per km.' }),
    number('s4', 'At that pace, how many km would you run in 60 minutes?', 12, { conceptId: 'prop-unit-rate', hints: ['60 ÷ 5'], explanation: '60 ÷ 5 = **12** km.' }),
    explain('s5', 'Proportions', 'A *proportion* says two ratios are equal:\n\n$\\frac{3}{6} = \\frac{7}{14}$\n\nWhen one number is missing, mathematicians write a letter in its place — usually **x** — meaning “the number we don’t know yet.”'),
    translate('s6', 'unknown-x', 'x, the unknown',
      '“Some number we haven’t found yet.”', 'A letter like $x$ holds the place of an unknown number. $\\frac{3}{6} = \\frac{7}{x}$ asks: what number makes these equal?',
      'Solving means finding the value: here $x = 14$.'),
    number('s7', 'Find $x$: $\\frac{3}{6} = \\frac{7}{x}$', 14, { conceptId: 'prop-solve', hints: ['$\\frac{3}{6}$ is a half.', 'Seven is half of what?'], explanation: '7 is half of **14**, so $x = 14$.' }),
    number('s8', 'A recipe for 4 people uses 6 eggs. How many eggs for 10 people?', 15, { conceptId: 'prop-solve', hints: ['Eggs per person: 6 ÷ 4 = 1.5.'], explanation: '1.5 × 10 = **15** eggs.' }),
    choice('s9', 'Are $2:5$ and $6:15$ in proportion?', [['a', 'Yes'], ['b', 'No']], 'a', { conceptId: 'prop-check', hints: ['Is there one number that turns 2 into 6 *and* 5 into 15?'], explanation: 'Both parts were multiplied by 3, so yes.' }),
    number('s10', '8 is 40% of some number. What is the number?', 20, { conceptId: 'prop-solve', hints: ['If 40% is 8, then 10% is 2.', '100% is ten times 10%.'], explanation: '10% is 2, so 100% is **20**.' }),
  ],
};
export default lesson;
