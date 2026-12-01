import type { Lesson } from '../../types';
import { choice, explain, explore, number, story, translate, typed } from '../../build';

const lesson: Lesson = {
  id: 'dr1-meet-the-digital-root', courseId: 'dr-intro', title: 'Meet the Digital Root', art: 'nine-wheel',
  blurb: 'Add the digits. Keep going. See what’s left.',
  steps: [
    explore('s1', 'Here’s a little ritual any whole number can go through.\n\nTake **4738**. Add its digits together. If the answer has more than one digit, add *those* digits. Keep going until **one digit** is left.\n\nTap the button to watch.',
      { type: 'digitChain', props: { editable: false }, initial: { n: 4738, shown: 1 } }),
    number('s2', 'Your turn. Do the ritual on **56**. What single digit is left?', 2, {
      conceptId: 'dr-compute', hints: ['5 + 6 = ?', '5 + 6 = 11. That’s still two digits — keep going.'],
      misconceptions: [typed('stop-early', 11, 'So close! 11 still has **two** digits. Add them once more.')],
      explanation: '5 + 6 = 11, then 1 + 1 = **2**.',
    }),
    translate('s3', 'digital-root', 'digital root',
      'Keep adding a number’s digits until **one digit** remains.',
      'That last digit is the number’s *digital root*. It’s often written $\\text{dr}(n)$.\n\n$\\text{dr}(4738) = 4$ and $\\text{dr}(56) = 2$.'),
    number('s4', 'What is $\\text{dr}(999)$?', 9, {
      conceptId: 'dr-compute', hints: ['9 + 9 + 9 = 27.'], explanation: '9 + 9 + 9 = 27, then 2 + 7 = **9**.',
    }),
    number('s5', 'What is $\\text{dr}(1{,}000{,}000)$?', 1, {
      conceptId: 'dr-compute', hints: ['Most of those digits are zeros.'], explanation: '1 + 0 + 0 + 0 + 0 + 0 + 0 = **1**. Zeros add nothing.',
    }),
    explore('s6', 'Try any number you like — a year, a price, a phone number. Every whole number ends at a single digit from 1 to 9.',
      { type: 'digitChain', initial: { n: 1987, shown: 1 } }),
    choice('s7', 'Which of these numbers has a digital root of **9**?', [['a', '81'], ['b', '82'], ['c', '83'], ['d', '84']], 'a', {
      conceptId: 'dr-compute', hints: ['Add the two digits of each.'], explanation: '8 + 1 = 9. (82 → 1, 83 → 2, 84 → 3.)',
    }),
    explain('s8', 'The nine that hides',
      'Look at these numbers, each one **9 more** than the last:\n\n5, 14, 23, 32, 41, 50\n\nTheir digital roots: 5, 5, 5, 5, 5, 5.\n\n**Adding 9 never changes the digital root.** It’s as if, in the world of digital roots, 9 behaves like 0.'),
    number('s9', '$\\text{dr}(4738) = 4$.\n\nWithout adding any digits, what is $\\text{dr}(4738 + 9)$?', 4, {
      conceptId: 'dr-nine', hints: ['What did you just learn about adding 9?'], explanation: 'Adding 9 doesn’t change the digital root: still **4**. (Check: 4747 → 22 → 4.)',
    }),
    number('s10', 'And $\\text{dr}(4738 + 18)$?', 4, {
      conceptId: 'dr-nine', hints: ['18 is 9 + 9.'], explanation: 'Adding 18 is adding 9 twice. Nothing changes: still **4**.',
    }),
    number('s11', 'What is $\\text{dr}(9 + 9 + 9 + 9)$?', 9, {
      conceptId: 'dr-nine', hints: ['9 + 9 + 9 + 9 = 36.'], explanation: '36 → 3 + 6 = **9**. A pile of nines always lands on 9.',
    }),
    story('s12', 'Nine keeps showing up, acting almost like zero.\n\nThat’s not a coincidence — there’s a deeper reason, and later in your garden there’s a whole track that tracks it down. For now, notice it, and keep it in your pocket.', { title: 'Hold that thought', art: 'nine-wheel' }),
  ],
};
export default lesson;
