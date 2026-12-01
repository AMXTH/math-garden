import type { Lesson } from '../../types';
import { choice, number, picked, story, translate } from '../../build';

const lesson: Lesson = {
  id: 'a1-stories', courseId: 'algebra-1', title: 'From Words to Equations', art: 'book',
  blurb: 'Translate a situation into an equation, then solve it.',
  steps: [
    story('s1', 'Most real problems don’t arrive as equations. They arrive as **situations**. The skill is translation: name the unknown, write the relationship, solve.', { title: 'Translation', art: 'book' }),
    choice('s2', '“A number times 4, plus 3, makes 31.” Which equation says that?', [['a', '$4n + 3 = 31$'], ['b', '$4(n + 3) = 31$'], ['c', '$n + 4 + 3 = 31$']], 'a', {
      conceptId: 'model-equation', hints: ['Times 4 first, then plus 3.'], misconceptions: [picked('brackets', 'b', 'That adds 3 **before** multiplying. The words say times 4 first, then plus 3.')], explanation: '$4n + 3 = 31$',
    }),
    number('s3', 'Solve it: what is the number?', 7, { conceptId: 'solve-two-step', hints: ['$4n = 28$'], explanation: '$n = 7$' }),
    number('s4', 'A taxi charges \\$3 plus \\$2 per km. A ride cost \\$19. How many km was it?', 8, { conceptId: 'model-equation', hints: ['$3 + 2k = 19$'], explanation: '$2k = 16$, so $k = 8$ km.' }),
    number('s5', 'Tickets for 2 adults and one \\$6 child ticket cost \\$30. How much is one adult ticket?', 12, { conceptId: 'model-equation', hints: ['$2a + 6 = 30$'], explanation: '$2a = 24$, $a = 12$ — \\$12 each.' }),
    translate('s6', 'model', 'model',
      'An equation that behaves like the real situation.', 'A *mathematical model* describes a situation with math. $3 + 2k = 19$ is a model of the taxi ride: change the distance, and it predicts the price.'),
    number('s7', 'A phone plan costs \\$20 a month plus \\$0.10 per minute. One bill was \\$35. How many minutes were used?', 150, { conceptId: 'model-equation', hints: ['$20 + 0.1m = 35$'], explanation: '$0.1m = 15$, so $m = 150$ minutes.' }),
    number('s8', 'Three consecutive whole numbers add up to 48. What is the smallest?', 15, { conceptId: 'model-equation', hints: ['Call them $n$, $n + 1$, $n + 2$.', '$3n + 3 = 48$'], explanation: '$3n = 45$, $n = 15$: 15 + 16 + 17 = 48 ✓' }),
  ],
};
export default lesson;
