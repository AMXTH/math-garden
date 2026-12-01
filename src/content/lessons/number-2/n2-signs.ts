import type { Lesson } from '../../types';
import { explain, number, story } from '../../build';

const lesson: Lesson = {
  id: 'n2-signs', courseId: 'number-2', title: 'Why Minus Times Minus Is Plus', art: 'key',
  blurb: 'Not a rule to memorize — a pattern you can see, and a reason.',
  steps: [
    number('s1', '$3 \\times (-2) = \;?$', -6, { conceptId: 'neg-mult', hints: ['Three jumps of −2.'], explanation: '**−6**: three steps of 2 to the left.' }),
    story('s2', 'Watch a pattern. Multiply by $-2$, counting down:\n\n$3 \\times (-2) = -6$\n$2 \\times (-2) = -4$\n$1 \\times (-2) = -2$\n$0 \\times (-2) = 0$\n\nEach line goes **up by 2**.', { title: 'Follow the pattern' }),
    number('s3', 'Keep the pattern going. $(-1) \\times (-2) = \;?$', 2, { conceptId: 'neg-mult', hints: ['The answers go up by 2 each line.'], explanation: '**2**. And $(-2) \\times (-2) = 4$.' }),
    explain('s4', 'Why it has to be so', 'We want the distributive law to keep working:\n\n$(-2) \\times (3 + (-3)) = (-2) \\times 0 = 0$\n\nBut also $= (-2)(3) + (-2)(-3) = -6 + (-2)(-3)$.\n\nSo $-6 + (-2)(-3) = 0$, which forces $(-2)(-3) = 6$. **Minus times minus is plus**, or arithmetic would contradict itself.', { claim: 'proven' }),
    number('s5', '$(-3) \\times (-4) = \;?$', 12, { conceptId: 'neg-mult', hints: ['Two negatives make a positive.'], explanation: '**12**.' }),
    number('s6', '$(-5) \\times 2 = \;?$', -10, { conceptId: 'neg-mult', hints: ['One negative: the answer is negative.'], explanation: '**−10**.' }),
  ],
};
export default lesson;
