import { useState } from 'react';
import type { WidgetConfig } from '../content/types';
import { initialValue, renderWidget } from '../widgets';

const CONFIGS: WidgetConfig[] = [
  { type: 'fractionBar', initial: { parts: 4, shaded: 3 }, props: { compareWith: [2, 3] } },
  { type: 'fractionCircle', initial: { parts: 6, shaded: 5 } },
  { type: 'numberLine', props: { min: 0, max: 2, step: 0.25, denominator: 4, marks: [{ at: 0.75, label: '¾' }] }, initial: { points: [1.25] } },
  { type: 'areaGrid', initial: { rows: 4, cols: 3, shadedRows: 3, shadedCols: 2 } },
  { type: 'balance', props: { xValue: 5 }, initial: { left: { x: 3, c: 5 }, right: { x: 0, c: 20 } } },
  { type: 'modClock', props: { n: 9, labels: 'dr', multiplyBy: 2 }, initial: { position: 5, path: [1, 2, 4, 8, 7, 5] } },
  { type: 'drTable', props: { highlight: 'color' }, initial: { revealed: Array.from({ length: 9 }, () => Array(9).fill(true)) } },
  { type: 'functionMachine', props: { rule: (x: number) => 2 * x + 1, ruleLabel: '2x + 1' }, initial: { input: 3, history: [[1, 3], [3, 7]] } },
  { type: 'circleWrap', initial: { n: 9, k: 2 } },
  { type: 'digitChain', initial: { n: 4738, shown: 3 } },
];

function One({ c }: { c: WidgetConfig }) {
  const [v, setV] = useState(() => initialValue(c));
  return <section data-widget={c.type}><p className="eyebrow">{c.type}</p>{renderWidget(c, v, setV)}</section>;
}

export default function WidgetGallery() {
  return <main className="screen stack">{CONFIGS.map((c) => <One key={c.type} c={c} />)}</main>;
}
