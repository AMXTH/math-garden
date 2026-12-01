import type { Lesson } from '../../types';
import { choice, explain, number, picked, story, translate } from '../../build';

const lesson: Lesson = {
  id: 'l1-symbols', courseId: 'language-1', title: 'Symbol vs Concept', art: 'book',
  blurb: 'The word “five” isn’t five. Why that matters, and why 0.999… = 1.',
  steps: [
    number('s1', 'A riddle to start. Spell the numbers in English: one, two, three, four, five… Which number has **exactly as many letters in its name as the number itself**?', 4, {
      conceptId: 'symbol-concept', hints: ['Count letters: o-n-e has 3, t-w-o has 3…', 'Try f-o-u-r.'],
      explanation: '**Four**: f-o-u-r. The *word* is a string of letters; the *number* is an amount. Here, for once, they happen to match.',
    }),
    story('s1b', 'The riddle works because a **symbol** is not the **thing** it points to. The marks “4”, “four”, “IV” and “100” in binary all point at one idea — an amount you could hold up on your fingers.', { title: 'Symbol vs concept' }),
    translate('s2', 'numeral-number', 'numeral vs number',
      'The marks you write versus the amount you mean.', 'A *numeral* is a symbol (5, V, five, 101 in binary). A *number* is the quantity it names. Different numerals can name the **same** number.',
      '“12” in base ten and “14” in base eight name the same number: twelve.'),
    choice('s3', 'Which of these name the **same number**?', [['a', '$\\frac{1}{2}$, 0.5 and 50%'], ['b', '$\\frac{1}{2}$, 0.2 and 20%']], 'a', {
      conceptId: 'symbol-concept', hints: ['Turn each into hundredths.'], claim: 'proven', explanation: 'Three numerals, one number: a half.',
    }),
    number('s4', 'Let’s test a famous one. $0.9 + 0.1 = \;?$', 1, { conceptId: 'symbol-concept', hints: ['Nine tenths plus one tenth.'], explanation: '**1**.' }),
    number('s5', 'What do you add to 0.99 to make 1? (Type a decimal.)', 0.01, { conceptId: 'symbol-concept', hints: ['One hundredth.'], explanation: '0.01. And 0.999 needs 0.001. Each extra 9 shrinks the gap ten times.' }),
    choice('s6', 'Now **0.999…** with nines going on forever. How big is the gap between it and 1?', [['a', 'Zero — there is no gap'], ['b', 'A tiny positive amount'], ['c', 'We can’t say']], 'a', {
      conceptId: 'symbol-concept', claim: 'proven', hints: ['Name any positive gap — is 0.999… still that far from 1 after enough nines?'],
      misconceptions: [picked('tiny-gap', 'b', 'Name any tiny gap — one billionth, say. After ten nines, 0.999… is already closer to 1 than that. No positive gap survives, so the gap is exactly 0.')],
      explanation: 'Any positive gap you name is beaten after enough nines. The only gap left is **0**.',
    }),
    explain('s7', 'Two names, one number', '$\\frac{1}{3} = 0.333\\ldots$, so $3 \\times \\frac{1}{3} = 0.999\\ldots$ — but $3 \\times \\frac{1}{3} = 1$.\n\nIn the real numbers, **$0.999\\ldots = 1$ exactly**. Not “almost”, not “in the limit-but-not-really”: they are two numerals for one number, like $\\frac{1}{2}$ and $0.5$.\n\nEach *finite* string 0.9, 0.99, 0.999 is less than 1. The endless one isn’t a step in that list — it’s where the list is heading, and that place is 1.', { claim: 'proven' }),
  ],
};
export default lesson;
