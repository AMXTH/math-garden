import type { Lesson } from '../../types';
import { bar, choice, explain, fraction, number, picked, translate, widgetQ } from '../../build';

type F = { parts: number; shaded: number };

const lesson: Lesson = {
  id: 'f3-decimals', courseId: 'fractions-3', title: 'Decimals Are Fractions', art: 'number-ruler',
  blurb: 'Tenths, hundredths and the point between them.',
  steps: [
    widgetQ('s1', 'This bar is cut into **10** equal pieces. Shade $\\frac{3}{10}$.', bar(10, 0, { lockParts: true }), (v: F) => v.shaded === 3,
      { conceptId: 'dec-meaning', hints: ['Three of the ten pieces.'], explanation: 'Three tenths.' }),
    translate('s2', 'decimal', 'decimal',
      '“Three tenths” — pieces of 10, 100, 1000…', 'A *decimal* is a fraction whose denominator is 10, 100, 1000… written after a point:\n$0.3 = \\frac{3}{10}$, $0.07 = \\frac{7}{100}$, $0.25 = \\frac{25}{100}$.\nThe first place after the point is **tenths**, the second **hundredths**, the third **thousandths**.'),
    number('s3', 'Write $\\frac{7}{10}$ as a decimal.', 0.7, { conceptId: 'dec-convert', hints: ['Seven tenths: one digit after the point.'], explanation: '$0.7$' }),
    number('s4', '$0.25$ is how many **hundredths**?', 25, { conceptId: 'dec-meaning', hints: ['Two digits after the point means hundredths.'], explanation: '25 hundredths: $\\frac{25}{100}$.' }),
    fraction('s5', 'Write $0.75$ as a fraction in simplest form.', [3, 4], { strict: true, conceptId: 'dec-convert', hints: ['$0.75 = \\frac{75}{100}$', 'Divide top and bottom by 25.'], explanation: '$\\frac{75}{100} = \\frac{3}{4}$' }),
    widgetQ('s6', 'Place $0.4$ on the line.', { type: 'numberLine', props: { min: 0, max: 1, step: 0.1, labelEvery: 5 } }, (v: { points: number[] }) => Math.abs((v.points[0] ?? -1) - 0.4) < 1e-9,
      { conceptId: 'dec-meaning', hints: ['Four tenth-steps from 0.'], explanation: '$0.4 = \\frac{4}{10}$' }),
    choice('s7', 'Which is bigger: $0.5$ or $0.45$?', [['a', '$0.5$'], ['b', '$0.45$']], 'a', {
      conceptId: 'dec-compare', hints: ['Write 0.5 with two digits: 0.50.'],
      misconceptions: [picked('longer-is-bigger', 'b', 'More digits doesn’t mean bigger. Write both in hundredths: 0.50 vs 0.45 — fifty hundredths beat forty-five.')],
      explanation: '$0.50 > 0.45$',
    }),
    explain('s8', 'Any fraction → decimal', 'Remember the fraction bar means divide? $\\frac{3}{8} = 3 \\div 8 = 0.375$.\n\nSome fractions never end: $\\frac{1}{3} = 0.333\\ldots$ — the 3s go on forever.'),
    number('s9', 'Write $\\frac{1}{4}$ as a decimal.', 0.25, { conceptId: 'dec-convert', hints: ['$\\frac{1}{4} = \\frac{25}{100}$'], explanation: '$0.25$' }),
    number('s10', 'Write $\\frac{3}{8}$ as a decimal.', 0.375, { conceptId: 'dec-convert', hints: ['$\\frac{1}{8} = 0.125$'], explanation: '$3 \\times 0.125 = 0.375$' }),
  ],
};
export default lesson;
