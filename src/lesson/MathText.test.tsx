import { render } from '@testing-library/react';
import { MathText } from './MathText';

test('escaped dollars render as text, math renders as KaTeX', () => {
  const { container } = render(<MathText text={'A \\$60 jacket, **\\$18** off, and $\\frac{1}{2}$.'} />);
  expect(container.textContent).toContain('A $60 jacket');
  expect(container.querySelector('strong')!.textContent).toBe('$18');
  expect(container.querySelectorAll('.katex')).toHaveLength(1);
});
test('bullets and paragraphs', () => {
  const { container } = render(<MathText text={'One\n\n- a\n- b'} />);
  expect(container.querySelectorAll('p')).toHaveLength(1);
  expect(container.querySelectorAll('li')).toHaveLength(2);
});
test('math inside bold still renders', () => {
  const { container } = render(<MathText text={'**$x = 14$** and **\\$5**'} />);
  expect(container.querySelectorAll('strong .katex')).toHaveLength(1);
  expect(container.textContent).toContain('$5');
});
