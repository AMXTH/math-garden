import type { Lesson } from '../../types';
import { choice, explain, explore, number } from '../../build';

const lesson: Lesson = {
  id: 'kp5-atlas', courseId: 'dr-kaprekar', title: 'The Attractor Atlas', art: 'rings',
  blurb: 'Every resting point and every loop for 2 to 15 digits — and the questions they raise.',
  steps: [
    explore('s1', 'Here is every attractor for widths 2 to 15, found by running **every** starting number. Tap a row to see its numbers.', { type: 'kaprekarAtlas' }),
    choice('s2', 'Which widths have a single resting point and **no** loops?', [['a', '3 and 4 only'], ['b', 'All odd widths'], ['c', 'All even widths']], 'a', {
      conceptId: 'kap-atlas', widget: { type: 'kaprekarAtlas' }, hints: ['Find rows with 1 resting point and 0 loops.'], claim: 'proven', explanation: 'Only widths **3 and 4** (for 2–15).',
    }),
    number('s3', 'What is the longest loop between 2 and 15 digits?', 14, { conceptId: 'kap-atlas', widget: { type: 'kaprekarAtlas' }, hints: ['Look at width 9.'], claim: 'proven', explanation: 'A loop of **14** numbers at width 9.' }),
    number('s4', 'At each even width from 6 to 14, how many loops of length **7** are there?', 1, {
      conceptId: 'kap-atlas', widget: { type: 'kaprekarAtlas' }, hints: ['Check widths 6, 8, 10, 12, 14.'], claim: 'pattern',
      explanation: 'Exactly **one**, every time. An online computational survey reports the same for every even width up to 50 (not yet re-checked here). Either way it’s a pattern, not a proof: nobody has shown it must continue.',
    }),
    explain('s5', 'What we know, what we don’t', '**Proven:** every width ends in an attractor; every attractor has digital root 9; odd widths cancel a center digit; 3 and 4 digits come to rest at 495 and 6174.\n\n**Pattern (checked, not proved):** a single 7-loop at every even width from 6 (to at least 50); 3-loops become the most common at larger widths.\n\n**Open:** *why* the 7-loop persists; why 3-loops dominate; whether the odd-width center explains the different behavior of odd and even widths; why loop lengths cluster at 3, 5 and 7.', { claim: 'open' }),
  ],
};
export default lesson;
