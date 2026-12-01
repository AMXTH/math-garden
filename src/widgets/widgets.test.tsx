import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import { renderWidget, initialValue } from './index';
import type { WidgetConfig } from '../content/types';

function Harness({ config, spy }: { config: WidgetConfig; spy: (v: unknown) => void }) {
  const [v, setV] = useState<unknown>(initialValue(config));
  return <>{renderWidget(config, v, (nv) => { setV(nv); spy(nv); })}</>;
}

test('FractionBar: tapping 3 of 4 segments', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'fractionBar', props: { lockParts: true }, initial: { parts: 4, shaded: 0 } }} spy={spy} />);
  for (const i of [1, 2, 3]) fireEvent.click(screen.getByLabelText(`piece ${i} of 4`));
  expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ parts: 4, shaded: 3 }));
});
test('FractionBar: + increases parts', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'fractionBar', initial: { parts: 2, shaded: 1 } }} spy={spy} />);
  fireEvent.click(screen.getByRole('button', { name: 'More pieces' }));
  expect(spy).toHaveBeenLastCalledWith(expect.objectContaining({ parts: 3, shaded: 1 }));
});
test('ModClock: doubling from 1 walks the 1-2-4-8-7-5 orbit', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'modClock', props: { n: 9, labels: 'dr', multiplyBy: 2 }, initial: { position: 1, path: [1] } }} spy={spy} />);
  for (let i = 0; i < 6; i++) fireEvent.click(screen.getByRole('button', { name: '× 2' }));
  expect(spy).toHaveBeenLastCalledWith({ position: 1, path: [1, 2, 4, 8, 7, 5, 1] });
});
test('DRTable: tapping cell 3×3 reveals 9', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'drTable' }} spy={spy} />);
  fireEvent.click(screen.getByLabelText('3 times 3'));
  expect(screen.getByLabelText('3 times 3')).toHaveTextContent('9');
});
test('BalanceScale: subtract 1 from both sides', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'balance', props: { xValue: 5 }, initial: { left: { x: 3, c: 5 }, right: { x: 0, c: 20 } } }} spy={spy} />);
  fireEvent.click(screen.getByRole('button', { name: '− 1 from both' }));
  expect(spy).toHaveBeenLastCalledWith({ left: { x: 3, c: 4 }, right: { x: 0, c: 19 } });
  expect(screen.getByLabelText('equation')).toHaveTextContent('3x + 4 = 19');
});
test('NumberLine: step controls place a point', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'numberLine', props: { min: 0, max: 1, step: 0.25 } }} spy={spy} />);
  fireEvent.click(screen.getByRole('button', { name: 'Move right' }));
  fireEvent.click(screen.getByRole('button', { name: 'Move right' }));
  expect(spy).toHaveBeenLastCalledWith({ points: [0.5] });
});
test('CircleWrap draws n chords', () => {
  const { container } = render(<Harness config={{ type: 'circleWrap', initial: { n: 9, k: 2 } }} spy={vi.fn()} />);
  expect(container.querySelectorAll('line.chord')).toHaveLength(9);
});

test('FractionCircle: each tap toggles only that slice', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'fractionCircle', props: { lockParts: true }, initial: { parts: 5, shaded: 0 } }} spy={spy} />);
  fireEvent.click(screen.getByLabelText('piece 3 of 5'));
  fireEvent.click(screen.getByLabelText('piece 5 of 5'));
  expect(spy).toHaveBeenLastCalledWith({ parts: 5, shaded: 2, on: [2, 4] });
  expect(screen.getByLabelText('piece 1 of 5')).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByLabelText('piece 5 of 5')).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByLabelText('piece 3 of 5'));
  expect(spy).toHaveBeenLastCalledWith({ parts: 5, shaded: 1, on: [4] });
});
test('FractionBar: changing parts keeps lit pieces that still exist', () => {
  const spy = vi.fn();
  render(<Harness config={{ type: 'fractionBar', initial: { parts: 4, shaded: 0 } }} spy={spy} />);
  fireEvent.click(screen.getByLabelText('piece 1 of 4'));
  fireEvent.click(screen.getByLabelText('piece 4 of 4'));
  fireEvent.click(screen.getByRole('button', { name: 'Fewer pieces' }));
  expect(spy).toHaveBeenLastCalledWith({ parts: 3, shaded: 1, on: [0] });
});

test('KaprekarExplorer runs 352 to rest at 495', () => {
  render(<Harness config={{ type: 'kaprekar', initial: { width: 3, start: '352', shown: 1 } }} spy={vi.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Run to the end' }));
  expect(screen.getByText(/Rests at 495/)).toBeInTheDocument();
});
test('KaprekarExplorer: repdigit collapses to zero', () => {
  render(<Harness config={{ type: 'kaprekar', initial: { width: 3, start: '777', shown: 1 } }} spy={vi.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Run to the end' }));
  expect(screen.getByText(/collapses to 0/)).toBeInTheDocument();
});
test('RingSequence reveals values one at a time', () => {
  render(<Harness config={{ type: 'ringSequence', props: { values: [1, 1, 2, 3] } }} spy={vi.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(screen.getAllByText('1')).toHaveLength(2);
});
