import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lesson, QuestionStep } from '../content/types';
import { checkAnswer } from '../content/check';
import { initialValue } from '../widgets';
import { ProgressBar } from '../ui/components/ProgressBar';
import { Button } from '../ui/components/Button';
import { MathText } from './MathText';
import { QuestionBody, LocalWidget } from './steps/QuestionBody';
import { ExplainBody, ExploreBody, StoryBody, TranslateBody } from './steps/Static';
import './lesson.css';
import { NoteButton } from '../notes/NoteButton';
import { setNoteLocation, usePrefs } from '../notes/location';
import { useProgress } from '../store/progress';

export type StepResult = { correct: boolean; attempts: number; hintsUsed: number };
type Phase = 'answering' | 'wrong' | 'correct' | 'revealed';

const PRAISE = ['Nice.', 'Exactly.', 'Yes!', 'That’s it.', 'Spot on.', 'Got it.'];

export type Tutor = (step: QuestionStep, response: unknown, style: 'visual' | 'story' | 'plain') => Promise<string>;

export function LessonPlayer({ lesson, startAt = 0, onStepComplete, onFinish, onExit, finishLabel = 'Finish', badge, doneTitle, doneText, tutor }: {
  lesson: Lesson; startAt?: number; finishLabel?: string; badge?: (idx: number, total: number) => string; doneTitle?: string; doneText?: string; tutor?: Tutor;
  onStepComplete: (stepId: string, result: StepResult, nextIndex: number) => void;
  onFinish: () => void; onExit: () => void;
}) {
  const [idx, setIdx] = useState(Math.min(Math.max(0, startAt), lesson.steps.length));
  const step = lesson.steps[idx];
  const initialResponse = (i: number) => {
    const s = lesson.steps[i];
    return s?.kind === 'question' && s.input === 'widget' && s.widget ? initialValue(s.widget) : s?.kind === 'question' && (s.input === 'number' || s.input === 'fraction') ? '' : undefined;
  };
  const [response, setResponse] = useState<unknown>(() => initialResponse(idx));
  const [phase, setPhase] = useState<Phase>('answering');
  const [attempts, setAttempts] = useState(0);
  const [hints, setHints] = useState(0);
  const [misId, setMisId] = useState<string | undefined>();
  const [showWhy, setShowWhy] = useState(false);
  const [tutorState, setTutorState] = useState<{ loading?: boolean; text?: string; error?: string }>({});
  const grading = useRef(false);
  /** Bumped on every step change and request, so late tutor replies for an old step are dropped. */
  const tutorTicket = useRef(0);
  const { showMargin } = usePrefs();
  const marginNotes = useProgress((s) => s.data.notes);
  useEffect(() => {
    const st = lesson.steps[idx];
    setNoteLocation(
      { route: lesson.courseId === 'puzzles' ? `/puzzle/${lesson.id.replace(/^puzzle-/, '')}` : lesson.courseId === 'practice' || lesson.courseId === 'review' ? window.location.pathname : `/lesson/${lesson.id}`,
        label: `${lesson.title} · ${st ? `step ${idx + 1}` : 'end'}`, lessonId: lesson.id, stepId: st?.id },
      st ? JSON.stringify(st) : undefined,
    );
  }, [lesson, idx]);
  const praise = useMemo(() => PRAISE[(idx * 7 + lesson.id.length) % PRAISE.length], [idx, lesson.id]);

  const reset = (i: number) => {
    setResponse(initialResponse(i)); setPhase('answering'); setAttempts(0); setHints(0); setMisId(undefined); setShowWhy(false); setTutorState({}); tutorTicket.current++;
    grading.current = false;
  };
  const advance = (result: StepResult) => {
    const next = idx + 1;
    onStepComplete(step!.id, result, next);
    setIdx(next); reset(next);
    window.scrollTo?.({ top: 0 });
  };

  if (!step) {
    return (
      <div className="lesson done">
        <div className="done-burst" aria-hidden="true"><span /><span /><span /></div>
        <p className="eyebrow">{doneTitle ?? 'Lesson complete'}</p>
        <h1 className="display done-title">{lesson.title}</h1>
        <p className="muted">{doneText ?? 'Every step you just took is now part of your garden.'}</p>
        <Button variant="signal" block onClick={onFinish}>{finishLabel}</Button>
      </div>
    );
  }

  const q = step.kind === 'question' ? (step as QuestionStep) : null;
  const hasResponse = q ? (q.input === 'number' || q.input === 'fraction' ? String(response ?? '').trim() !== '' : q.input === 'widget' || q.input === 'order' ? true : response !== undefined) : true;

  const check = () => {
    if (!q || grading.current || phase !== 'answering') return;
    grading.current = true;
    const resp = q.input === 'order' && response === undefined ? q.options!.map((o) => o.id) : response;
    const r = checkAnswer(q, resp);
    setAttempts((a) => a + 1);
    setMisId(r.misconceptionId);
    setPhase(r.correct ? 'correct' : 'wrong');
  };
  const tryAgain = () => { grading.current = false; setPhase('answering'); setMisId(undefined); };
  const mis = q?.misconceptions?.find((m) => m.id === misId);
  const ask = async (style: 'visual' | 'story' | 'plain') => {
    if (!tutor || !q) return;
    const ticket = ++tutorTicket.current;
    setTutorState({ loading: true });
    try {
      const text = await tutor(q, response, style);
      if (ticket === tutorTicket.current) setTutorState({ text });
    } catch (e) {
      if (ticket === tutorTicket.current) setTutorState({ error: (e as Error).message });
    }
  };
  const tutorBox = tutor && q && (phase === 'wrong' || phase === 'revealed' || (phase === 'correct' && showWhy)) && (
    <div className="tutor">
      <span className="small muted">Explain it differently:</span>
      <span className="row">
        <button type="button" className="pill-btn" disabled={tutorState.loading} onClick={() => ask('visual')}>Picture</button>
        <button type="button" className="pill-btn" disabled={tutorState.loading} onClick={() => ask('story')}>Story</button>
        <button type="button" className="pill-btn" disabled={tutorState.loading} onClick={() => ask('plain')}>Plain words</button>
      </span>
      {tutorState.loading && <p className="small muted">Thinking…</p>}
      {tutorState.error && <p className="small muted">{tutorState.error}</p>}
      {tutorState.text && <div className="tutor-text"><MathText text={tutorState.text} /></div>}
    </div>
  );

  return (
    <div className="lesson">
      <header className="lesson-top">
        <button type="button" className="icon-btn" aria-label="Close lesson" onClick={onExit}>×</button>
        <ProgressBar value={idx / lesson.steps.length} label="Lesson progress" />
        {badge && <span className="small muted num">{badge(idx, lesson.steps.length)}</span>}
        <NoteButton inline />
      </header>

      <main className="lesson-body" key={step.id}>
        {step.kind === 'question' && <QuestionBody step={step} response={response} setResponse={setResponse} locked={phase !== 'answering'} />}
        {step.kind === 'explore' && <ExploreBody step={step} />}
        {step.kind === 'explain' && <ExplainBody step={step} />}
        {step.kind === 'translate' && <TranslateBody step={step} />}
        {step.kind === 'story' && <StoryBody step={step} />}

        {showMargin && Object.values(marginNotes).filter((n) => n.margin && n.where.lessonId === lesson.id && n.where.stepId === step.id).map((n) => (
          <aside key={n.id} className="margin-note" aria-label="Author's margin">
            <span className="eyebrow">Author’s margin{n.personal ? ' · personal' : ''}</span>
            <MathText text={n.agreed ?? n.text} />
          </aside>
        ))}
        {q && hints > 0 && (
          <div className="hints" aria-live="polite">
            {q.hints.slice(0, hints).map((h, i) => (
              <div key={i} className="hint"><span className="hint-n">Hint {i + 1}</span><MathText text={h} /></div>
            ))}
          </div>
        )}
        {q && phase === 'answering' && (
          <div className="stuck-row">
            {hints < q.hints.length
              ? <button type="button" className="link-btn" onClick={() => setHints((h) => h + 1)}>{hints === 0 ? "I'm stuck" : 'Another hint'}</button>
              : attempts > 0 && <button type="button" className="link-btn" onClick={() => setPhase('revealed')}>Show me the answer</button>}
          </div>
        )}
      </main>

      <footer className={`lesson-bar ${phase}`}>
        {q && phase === 'correct' && (
          <div className="feedback good" role="status">
            <strong>{praise}</strong>
            <button type="button" className="link-btn" onClick={() => setShowWhy((s) => !s)}>{showWhy ? 'Hide' : 'Why?'}</button>
            {showWhy && <><MathText text={q.explanation} />{q.explanationWidget && <LocalWidget config={q.explanationWidget} />}</>}
          </div>
        )}
        {q && phase === 'wrong' && (
          <div className="feedback bad" role="status">
            <strong>{mis ? 'Close — here’s the catch.' : 'Not quite.'}</strong>
            {mis ? <MathText text={mis.feedback} /> : <p>{attempts >= 2 ? 'Want to see how it works?' : 'Take another look — you can use a hint, too.'}</p>}
            {mis?.widget && <LocalWidget config={mis.widget} />}
          </div>
        )}
        {q && phase === 'revealed' && (
          <div className="feedback reveal" role="status">
            <strong>Here’s how it works</strong>
            <MathText text={q.explanation} />
            {q.explanationWidget && <LocalWidget config={q.explanationWidget} />}
          </div>
        )}
        {tutorBox}
        <div className="bar-actions">
          {q && phase === 'answering' && <Button variant="primary" block disabled={!hasResponse} onClick={check}>Check</Button>}
          {q && phase === 'wrong' && (
            <>
              {attempts >= 2 && <Button variant="ghost" onClick={() => setPhase('revealed')}>Show me</Button>}
              <Button variant="primary" block onClick={tryAgain}>Try again</Button>
            </>
          )}
          {q && (phase === 'correct' || phase === 'revealed') && (
            <Button variant={phase === 'correct' ? 'signal' : 'primary'} block onClick={() => advance({ correct: phase === 'correct', attempts, hintsUsed: hints })}>Continue</Button>
          )}
          {!q && <Button variant="primary" block onClick={() => advance({ correct: true, attempts: 0, hintsUsed: 0 })}>{step.kind === 'explore' ? (step.cta ?? 'Continue') : 'Continue'}</Button>}
        </div>
      </footer>
    </div>
  );
}
