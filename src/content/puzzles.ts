import type { Lesson, Rich } from './types';
import { choice, explain, number, picked, story, typed } from './build';

export type Puzzle = { id: string; title: string; kind: 'riddle' | 'illusion' | 'trick' | 'logic'; art: string; lesson: Lesson };

const p = (id: string, title: string, kind: Puzzle['kind'], art: string, steps: Lesson['steps']): Puzzle =>
  ({ id, title, kind, art, lesson: { id: `puzzle-${id}`, courseId: 'puzzles', title, blurb: '', art, steps } });
const reveal = (body: Rich) => explain('reveal', 'The math behind it', body);

export const PUZZLES: Puzzle[] = [
  p('bat-ball', 'The Bat and the Ball', 'riddle', 'balance', [
    number('q', 'A bat and a ball cost **\\$1.10** together. The bat costs **\\$1.00 more** than the ball.\n\nHow much does the ball cost, in dollars?', 0.05, {
      tolerance: 0.001, conceptId: 'puzzle-bat-ball', hints: ['If the ball cost \\$0.10, the bat would cost \\$1.10 — total \\$1.20. Too much.', 'Call the ball $b$. Then the bat is $b + 1$, and $b + (b + 1) = 1.10$.'],
      misconceptions: [typed('intuitive', 0.1, 'That’s the answer almost everyone’s gut gives! But then the bat is \\$1.10, and together they’d cost \\$1.20.'), typed('intuitive-cents', 10, 'Answer in dollars — and check: a 10¢ ball means a \\$1.10 bat, \\$1.20 in total.')],
      explanation: '$b + (b + 1) = 1.10$, so $2b = 0.10$ and $b = 0.05$. The ball is **5¢**, the bat \\$1.05.',
    }),
    reveal('Your fast, intuitive brain jumps to 10¢. Your slow, careful brain writes an equation. Algebra is a tool for overruling a confident gut.'),
  ]),
  p('lily-pads', 'Lily Pads', 'riddle', 'seedling', [
    number('q', 'A patch of lily pads **doubles** in size every day. It covers the whole lake on day **48**.\n\nOn which day did it cover **half** the lake?', 47, {
      conceptId: 'puzzle-doubling', hints: ['Think backwards from day 48.'], misconceptions: [typed('halve', 24, 'Halving the days would work for steady growth — but this patch **doubles**. Go back just one day.')],
      explanation: 'It doubles each day, so the day before it was full, it was half full: **day 47**.',
    }),
    reveal('Doubling is *exponential* growth: tiny for a long time, then sudden. On day 43 the lake is only about 3% covered.'),
  ]),
  p('muller-lyer', 'Arrows That Lie', 'illusion', 'muller-lyer', [
    choice('q', 'Look at the two horizontal lines in the picture. Which is **longer**?', [['a', 'The top one'], ['b', 'The bottom one'], ['c', 'They’re the same length']], 'c', {
      art: 'muller-lyer', conceptId: 'puzzle-illusion', hints: ['Ignore the arrowheads. Measure only the shafts.'],
      misconceptions: [picked('fooled', 'a', 'Almost everyone sees the top as longer — that’s the illusion. Measure them: identical.')],
      explanation: 'They are **exactly the same length** — 120 units each in the drawing.',
    }),
    reveal('This is the Müller-Lyer illusion (1889). Your visual system reads the fins as depth cues. It’s a good reminder of why mathematicians measure and prove rather than trusting how things look.'),
  ]),
  p('ebbinghaus', 'The Shrinking Circle', 'illusion', 'ebbinghaus', [
    choice('q', 'Compare the two **red** circles. Which is bigger?', [['a', 'The left one'], ['b', 'The right one'], ['c', 'Same size']], 'c', {
      art: 'ebbinghaus', conceptId: 'puzzle-illusion', hints: ['Look only at the red circles, not their neighbors.'], explanation: 'Both red circles have radius 14 in the drawing — **the same size**.',
    }),
    reveal('The Ebbinghaus illusion: we judge size by comparison. Surrounded by giants, a circle looks small; surrounded by dots, it looks big. Ratios fool our eyes too.'),
  ]),
  p('nine-trick', 'The Mind-Reading Nine', 'trick', 'nine-wheel', [
    story('setup', 'Try this on a friend:\n\n1. Think of any number.\n2. Multiply it by 9.\n3. Add the digits of the answer. Keep adding until one digit is left.\n\n“Your number is… **9**.”'),
    number('q', 'Why does it always work? Try it: $57 \\times 9 = 513$. What is $\\text{dr}(513)$?', 9, { conceptId: 'dr-nine', hints: ['5 + 1 + 3'], explanation: '9 — every multiple of 9 has digital root 9.' }),
    reveal('Any multiple of 9 is $\\equiv 0 \\pmod 9$, and the digital root writes 0 as 9. The trick cannot fail.'),
  ]),
  p('smudged', 'The Smudged Digit', 'trick', 'tiles', [
    number('q', 'I took a number, scrambled its digits, and subtracted the smaller from the larger. The answer was **4 ? 3 7** — one digit got smudged, and it isn’t 0 or 9.\n\nWhat is the smudged digit?', 4, {
      conceptId: 'dr-check', hints: ['Scramble-and-subtract always gives a multiple of 9.', 'The digits must add to a multiple of 9: 4 + ? + 3 + 7.'], explanation: '4 + 3 + 7 = 14; the next multiple of 9 is 18, so the digit is **4**.',
    }),
    reveal('A number and its scramble have the same remainder mod 9, so their difference is a multiple of 9 — the same reason Kaprekar’s routine always lands on multiples of 9.'),
  ]),
  p('magic-square', 'Magic Square', 'logic', 'grid-tile', [
    number('q', 'Arrange 1 to 9 in a 3 × 3 grid so every row, column and diagonal has the same sum.\n\nWithout building it — what must that sum be?', 15, {
      conceptId: 'puzzle-magic', hints: ['1 + 2 + … + 9 = 45.', 'The three rows share that total equally.'], explanation: '45 ÷ 3 = **15**.',
    }),
    reveal('One solution:\n\n2 7 6\n9 5 1\n4 3 8\n\nThe middle must be 5 — the average of 1 to 9. Every magic square of 1–9 is a rotation or reflection of this one.'),
  ]),
  p('handshakes', 'Handshakes', 'logic', 'gears', [
    number('q', 'Six people meet, and everyone shakes hands with everyone else exactly once. How many handshakes?', 15, {
      conceptId: 'puzzle-count', hints: ['Each person shakes 5 hands: 6 × 5 = 30… but each handshake was counted twice.'], misconceptions: [typed('double-count', 30, 'Each handshake involves two people, so 30 counts every handshake twice.')],
      explanation: '$\\frac{6 \\times 5}{2} = 15$',
    }),
    reveal('In general, $n$ people make $\\frac{n(n-1)}{2}$ handshakes — the same as the number of chords joining $n$ points on a circle.'),
  ]),
  p('gauss', 'Young Gauss', 'riddle', 'number-ruler', [
    number('q', 'Legend says a teacher asked a class to add up all the numbers from 1 to 100, hoping to keep them busy. One student answered in moments.\n\nWhat is $1 + 2 + 3 + \\dots + 100$?', 5050, {
      conceptId: 'puzzle-gauss', hints: ['Pair the first and last: 1 + 100.', 'How many such pairs are there?'], explanation: '50 pairs, each adding to 101: $50 \\times 101 = 5050$.',
    }),
    reveal('Write the sum forwards and backwards and add: every column is 101, and there are 100 columns — twice the sum. So the sum is $\\frac{100 \\times 101}{2}$. The student was Carl Friedrich Gauss.'),
  ]),
  p('socks', 'Socks in the Dark', 'logic', 'puzzle', [
    number('q', 'A drawer holds 10 black socks and 10 white socks, all mixed up. It’s pitch dark. How many socks must you take to be **sure** you have a matching pair?', 3, {
      conceptId: 'puzzle-pigeonhole', hints: ['There are only two colors.', 'What’s the worst luck you could have with two socks?'], misconceptions: [typed('eleven', 11, 'That guarantees two of the **same specific color** — but any matching pair will do.')],
      explanation: 'Two socks might differ. A third must match one of them: **3**.',
    }),
    reveal('This is the *pigeonhole principle*: put more items than boxes, and some box holds two. Simple, and surprisingly powerful in proofs.'),
  ]),
];

export const getPuzzle = (id: string) => PUZZLES.find((x) => x.id === id);
/** One puzzle per day, cycling through the list. */
export function dailyPuzzle(isoDate: string): Puzzle {
  const day = Math.floor(Date.parse(isoDate + 'T12:00:00Z') / 86400000);
  return PUZZLES[((day % PUZZLES.length) + PUZZLES.length) % PUZZLES.length];
}
