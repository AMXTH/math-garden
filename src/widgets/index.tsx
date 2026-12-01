import './widgets.css';
import type { ReactNode } from 'react';
import type { WidgetConfig } from '../content/types';
import { FractionBar } from './FractionBar';
import { FractionCircle } from './FractionCircle';
import { NumberLine } from './NumberLine';
import { AreaGrid } from './AreaGrid';
import { BalanceScale } from './BalanceScale';
import { ModClock } from './ModClock';
import { DRTable, emptyReveal } from './DRTable';
import { FunctionMachine } from './FunctionMachine';
import { CircleWrap } from './CircleWrap';
import { DigitChain } from './DigitChain';
import { KaprekarExplorer } from './KaprekarExplorer';
import { KaprekarAtlas } from './KaprekarAtlas';
import { RingSequence } from './RingSequence';

/** Default starting value for a widget, unless the config supplies `initial`. */
export function initialValue(config: WidgetConfig): unknown {
  if (config.initial !== undefined) return structuredClone(config.initial);
  const p = config.props ?? {};
  switch (config.type) {
    case 'fractionBar': case 'fractionCircle': return { parts: 2, shaded: 0 };
    case 'numberLine': return { points: [] };
    case 'areaGrid': return { rows: 4, cols: 4, shadedRows: 0, shadedCols: 0 };
    case 'balance': return { left: { x: 1, c: 0 }, right: { x: 0, c: 0 } };
    case 'modClock': return { position: 1, path: [1] };
    case 'drTable': return { revealed: emptyReveal((p.size as number) ?? 9) };
    case 'functionMachine': return { input: 1, history: [] };
    case 'circleWrap': return { n: 10, k: 2 };
    case 'digitChain': return { n: 4738, shown: 1 };
    case 'kaprekar': return { width: 3, start: '352', shown: 1 };
    case 'kaprekarAtlas': return null;
    case 'ringSequence': return { revealed: 0 };
  }
}

export function renderWidget(config: WidgetConfig, value: unknown, onChange: (v: unknown) => void, readOnly = false): ReactNode {
  const p = (config.props ?? {}) as Record<string, never>;
  const common = { value: value as never, onChange: onChange as never, readOnly };
  switch (config.type) {
    case 'fractionBar': return <FractionBar {...p} {...common} />;
    case 'fractionCircle': return <FractionCircle {...p} {...common} />;
    case 'numberLine': return <NumberLine {...p} {...common} />;
    case 'areaGrid': return <AreaGrid {...p} {...common} />;
    case 'balance': return <BalanceScale {...p} {...common} />;
    case 'modClock': return <ModClock {...p} {...common} />;
    case 'drTable': return <DRTable {...p} {...common} />;
    case 'functionMachine': return <FunctionMachine rule={(x: number) => x} {...p} {...common} />;
    case 'circleWrap': return <CircleWrap {...p} {...common} />;
    case 'digitChain': return <DigitChain {...p} {...common} />;
    case 'kaprekar': return <KaprekarExplorer {...p} {...common} />;
    case 'kaprekarAtlas': return <KaprekarAtlas {...common} />;
    case 'ringSequence': return <RingSequence values={[]} {...p} {...common} />;
  }
}

export const WIDGET_TYPES = ['fractionBar', 'fractionCircle', 'numberLine', 'areaGrid', 'balance', 'modClock', 'drTable', 'functionMachine', 'circleWrap', 'digitChain', 'kaprekar', 'kaprekarAtlas', 'ringSequence'] as const;
