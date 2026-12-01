import { useState } from 'react';
import type { ExplainStep, ExploreStep, StoryStep, TranslateStep } from '../../content/types';
import { initialValue, renderWidget } from '../../widgets';
import { MathText } from '../MathText';
import { Art } from '../../ui/art';
import { ClaimBadge } from '../ClaimBadge';

export function ExploreBody({ step }: { step: ExploreStep }) {
  const [v, setV] = useState(() => initialValue(step.widget));
  return (
    <div className="stack">
      <Art id={step.art} />
      <MathText text={step.prompt} className="prompt" />
      {renderWidget(step.widget, v, setV)}
    </div>
  );
}

export function ExplainBody({ step }: { step: ExplainStep }) {
  const [v, setV] = useState(() => (step.widget ? initialValue(step.widget) : null));
  return (
    <div className="explain-card">
      <Art id={step.art} className="art-hero" />
      <ClaimBadge claim={step.claim} />
      <h2 className="display card-title">{step.title}</h2>
      <MathText text={step.body} />
      {step.widget && renderWidget(step.widget, v, setV)}
    </div>
  );
}

export function TranslateBody({ step }: { step: TranslateStep }) {
  return (
    <div className="translate">
      <p className="eyebrow">New word for your dictionary</p>
      <h2 className="display translate-term">{step.term}</h2>
      <div className="translate-pair">
        <div className="half intuition">
          <span className="eyebrow">What you already sense</span>
          <MathText text={step.intuition} />
        </div>
        <div className="swap" aria-hidden="true">⇅</div>
        <div className="half formal">
          <span className="eyebrow">How mathematicians write it</span>
          <MathText text={step.formal} />
        </div>
      </div>
      {step.example && <div className="translate-example"><MathText text={step.example} /></div>}
    </div>
  );
}

export function StoryBody({ step }: { step: StoryStep }) {
  return (
    <div className="story">
      <Art id={step.art} className="art-hero" />
      <ClaimBadge claim={step.claim} />
      {step.title && <h2 className="display card-title">{step.title}</h2>}
      <MathText text={step.body} />
    </div>
  );
}
