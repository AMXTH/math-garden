import { useState } from 'react';
import type { QuestionStep, WidgetConfig } from '../../content/types';
import { initialValue, renderWidget } from '../../widgets';
import { MathText } from '../MathText';
import { Keypad } from '../Keypad';
import { Art } from '../../ui/art';
import { ClaimBadge } from '../ClaimBadge';

export function QuestionBody({ step, response, setResponse, locked }: { step: QuestionStep; response: unknown; setResponse: (v: unknown) => void; locked: boolean }) {
  return (
    <div className="stack">
      <Art id={step.art} />
      <ClaimBadge claim={step.claim} />
      <MathText text={step.prompt} className="prompt" />
      {step.widget && step.input === 'widget' && renderWidget(step.widget, response, (v) => { if (!locked) setResponse(v); }, locked)}
      {step.widget && step.input !== 'widget' && <LocalWidget key={step.id} config={step.widget} />}
      {step.input === 'choice' && (
        <div className="choices" role="radiogroup">
          {step.options!.map((o) => (
            <button key={o.id} type="button" role="radio" aria-checked={response === o.id} disabled={locked}
              className={`choice ${response === o.id ? 'selected' : ''}`} onClick={() => setResponse(o.id)}>
              <MathText text={o.label} />
            </button>
          ))}
        </div>
      )}
      {(step.input === 'number' || step.input === 'fraction') && (
        <Keypad value={(response as string) ?? ''} onChange={setResponse} disabled={locked}
          allowFraction={step.input === 'fraction'} allowNegative={step.answer.kind === 'number' && step.answer.value < 0} />
      )}
      {step.input === 'order' && <OrderList step={step} value={(response as string[]) ?? step.options!.map((o) => o.id)} onChange={setResponse} locked={locked} />}
      {step.inputHint && <p className="muted small">{step.inputHint}</p>}
    </div>
  );
}

function OrderList({ step, value, onChange, locked }: { step: QuestionStep; value: string[]; onChange: (v: string[]) => void; locked: boolean }) {
  const label = (id: string) => step.options!.find((o) => o.id === id)!.label;
  const swap = (i: number, j: number) => { const v = [...value]; [v[i], v[j]] = [v[j], v[i]]; onChange(v); };
  return (
    <ol className="order-list">
      {value.map((id, i) => (
        <li key={id}>
          <span className="order-n">{i + 1}</span>
          <MathText text={label(id)} />
          <span className="row">
            <button type="button" className="icon-btn" aria-label={`Move ${id} up`} disabled={locked || i === 0} onClick={() => swap(i, i - 1)}>↑</button>
            <button type="button" className="icon-btn" aria-label={`Move ${id} down`} disabled={locked || i === value.length - 1} onClick={() => swap(i, i + 1)}>↓</button>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function LocalWidget({ config }: { config: WidgetConfig }) {
  const [v, setV] = useState(() => initialValue(config));
  return <>{renderWidget(config, v, setV)}</>;
}
