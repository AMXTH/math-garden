import type { Lesson } from '../../types';
import { choice, explain, number, picked, translate, widgetQ } from '../../build';

const line = (pts: number[] = []) => ({ type: 'numberLine' as const, props: { min: -6, max: 6, step: 1, labelEvery: 2 }, initial: { points: pts } });

const lesson: Lesson = {
  id: 'n2-below-zero', courseId: 'number-2', title: 'Below Zero', art: 'number-ruler',
  blurb: 'Numbers on the other side of zero.',
  steps: [
    widgetQ('s1', 'At dawn it’s 2°. By midnight the temperature has dropped **5 degrees**. Place a point at the midnight temperature.', line([2]), (v: { points: number[] }) => v.points[0] === -3,
      { conceptId: 'neg-line', hints: ['Count 5 steps left from 2.', 'You pass 0 and keep going.'], explanation: '2 − 5 = **−3**: three degrees below zero.' }),
    translate('s2', 'negative-number', 'negative number',
      'An amount on the other side of zero — below, behind, owed.', 'A *negative number* like $-3$ is the mirror image of $3$ across zero on the number line. $-3$ and $3$ are the same distance from zero, in opposite directions.'),
    choice('s3', 'Which is colder: −7° or −2°?', [['a', '−7°'], ['b', '−2°']], 'a', {
      conceptId: 'neg-compare', hints: ['Which is further below zero?'], misconceptions: [picked('bigger-digit', 'b', '2 is smaller than 7, but −2 is only two steps below zero; −7 is seven steps below. Further left is smaller.')],
      explanation: '−7 is further left on the line, so it’s smaller: $-7 < -2$.',
    }),
    number('s4', '$5 - 8 = \;?$', -3, { conceptId: 'neg-add', hints: ['Start at 5, step 8 to the left.'], explanation: '**−3**.' }),
    explain('s5', 'Subtracting is adding the opposite', '$5 - 8$ is the same as $5 + (-8)$: start at 5 and move 8 steps left. Subtraction is addition of an **opposite** — one operation, not two.', { claim: 'proven', widget: line([5, -3]) }),
    number('s6', '$-4 + 9 = \;?$', 5, { conceptId: 'neg-add', hints: ['Start at −4, move 9 right.'], explanation: '**5**.' }),
  ],
};
export default lesson;
