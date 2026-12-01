import type { Lesson } from '../../types';
import { choice, explain, explore, number, widgetQ } from '../../build';

const lesson: Lesson = {
  id: 'dp1-circles', courseId: 'dr-patterns', title: 'Times Tables on a Circle', art: 'star-circle',
  blurb: 'Wrap multiplication around a circle and shapes appear.',
  steps: [
    explore('s1', 'Put **9 points** round a circle, numbered 0 to 8. Join each point $i$ to $2i \\bmod 9$. That’s the doubling loop, drawn.', { type: 'circleWrap', initial: { n: 9, k: 2 } }),
    explore('s2', 'Now use **many** points — try 60, 100 or more — still multiplying by 2. A heart-like curve appears: a *cardioid*.', { type: 'circleWrap', initial: { n: 60, k: 2 }, props: { maxN: 200 } }),
    number('s3', 'Set the multiplier to **3** with lots of points. How many pointed tips (cusps) does the curve have?', 2, {
      conceptId: 'wrap-cusps', widget: { type: 'circleWrap', initial: { n: 120, k: 3 }, props: { maxN: 200 } }, hints: ['×2 gave one tip. Count the tips for ×3.'], explanation: '**2** tips — a curve called a *nephroid*. Multiplier $k$ gives $k - 1$ tips.',
    }),
    explain('s4', 'Why shapes appear', 'Each chord joins $i$ to $k \\cdot i$ around the circle. Neighboring chords are nearly parallel, and together they trace an *envelope* — a curve that every chord just touches. Multiplying by $k$ wraps the circle around itself $k$ times, which makes $k - 1$ tips.'),
    widgetQ('s5', 'Set **9 points** and multiplier **10**. What happens?', { type: 'circleWrap', initial: { n: 9, k: 2 } }, (v: { n: number; k: number }) => v.n === 9 && v.k === 10,
      { conceptId: 'wrap-mod', hints: ['Press + on the multiplier until it reads × 10.'], explanation: 'Nothing is drawn — every point joins to itself.' }),
    choice('s6', 'Why does ×10 on 9 points look the same as ×1?', [['a', 'Because $10 \\equiv 1 \\pmod 9$'], ['b', 'Because 10 is even'], ['c', 'It’s a drawing glitch']], 'a', { conceptId: 'wrap-mod', hints: ['What is 10 on the mod-9 clock?'], explanation: '$10i \\equiv i \\pmod 9$ — every point maps to itself.' }),
    number('s7', 'On 9 points, multiplying by $k$ draws the same picture as multiplying by $k + \\,?$', 9, { conceptId: 'wrap-mod', hints: ['Which number is 0 on this clock?'], explanation: '$k + 9 \\equiv k \\pmod 9$, so **9**.' }),
  ],
};
export default lesson;
