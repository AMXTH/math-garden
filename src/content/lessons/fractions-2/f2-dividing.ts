import type { Lesson } from '../../types';
import { bar, explain, fraction, number, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'f2-dividing', courseId: 'fractions-2', title: 'How Many Fit?', art: 'measuring-cup',
  blurb: 'Dividing by a fraction, and why “flip and multiply” works.',
  steps: [
    number('s1', 'A recipe needs 3 cups of flour, but you only have a $\\frac{1}{4}$-cup scoop. How many scoops do you need?', 12, {
      conceptId: 'frac-div', hints: ['How many quarter-cups in one cup?', '4 scoops per cup, for 3 cups.'], explanation: '4 scoops per cup × 3 cups = **12** scoops. That’s $3 \\div \\frac{1}{4} = 12$.',
    }),
    explain('s2', 'Dividing asks “how many fit?”', '$12 \\div 3$ asks how many 3s fit into 12. In the same way, $3 \\div \\frac{1}{4}$ asks how many quarters fit into 3.\n\nDividing by a small piece gives a **big** answer — lots of them fit.', { widget: bar(4, 1, { lockParts: true }) }),
    number('s3', '$2 \\div \\frac{1}{3} = \;?$', 6, { conceptId: 'frac-div', hints: ['How many thirds in one whole? In two?'], explanation: '3 thirds per whole, 2 wholes: **6**.' }),
    number('s4', 'How many halves fit into $\\frac{3}{2}$?', 3, { conceptId: 'frac-div', hints: ['$\\frac{3}{2}$ is three halves.'], explanation: '$\\frac{3}{2} \\div \\frac{1}{2} = 3$' }),
    number('s5', '$\\frac{3}{4} \\div \\frac{1}{4} = \;?$', 3, { conceptId: 'frac-div', hints: ['How many quarters are in three quarters?'], explanation: '**3** quarters fit.' }),
    explain('s6', 'Why “flip and multiply”', 'Dividing by $\\frac{1}{3}$ asks how many thirds fit — and **3** fit in every whole. So dividing by $\\frac{1}{3}$ is the same as multiplying by 3.\n\nIn general, dividing by $\\frac{a}{b}$ is the same as multiplying by $\\frac{b}{a}$:\n\n$\\frac{2}{3} \\div \\frac{1}{6} = \\frac{2}{3} \\times \\frac{6}{1} = \\frac{12}{3} = 4$'),
    translate('s7', 'reciprocal', 'reciprocal',
      'A fraction turned upside down.', 'The *reciprocal* of $\\frac{a}{b}$ is $\\frac{b}{a}$. A number times its reciprocal is always 1: $\\frac{2}{3} \\times \\frac{3}{2} = 1$.\nDividing by a number = multiplying by its reciprocal.'),
    number('s8', '$\\frac{2}{3} \\div \\frac{1}{6} = \;?$', 4, { conceptId: 'frac-div', hints: ['Flip $\\frac{1}{6}$ to get 6.', '$\\frac{2}{3} \\times 6$'], explanation: '$\\frac{2}{3} \\times 6 = 4$' }),
    fraction('s9', '$\\frac{3}{4} \\div 2 = \;?$', [3, 8], {
      conceptId: 'frac-div', hints: ['Sharing three quarters between 2 people.', 'Dividing by 2 = multiplying by $\\frac{1}{2}$.'],
      misconceptions: [typed('multiplied', '3/2', 'That’s $\\frac{3}{4} \\times 2$. Dividing by 2 should make it **smaller** — like sharing it between two people.')],
      explanation: '$\\frac{3}{4} \\times \\frac{1}{2} = \\frac{3}{8}$',
    }),
    fraction('s10', '$\\frac{5}{6} \\div \\frac{2}{3} = \;?$', [5, 4], { conceptId: 'frac-div', hints: ['Flip $\\frac{2}{3}$ to $\\frac{3}{2}$.', '$\\frac{5}{6} \\times \\frac{3}{2}$'], explanation: '$\\frac{5}{6} \\times \\frac{3}{2} = \\frac{15}{12} = \\frac{5}{4}$' }),
  ],
};
export default lesson;
