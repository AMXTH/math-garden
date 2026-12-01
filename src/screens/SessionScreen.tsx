import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { allLessons, getLesson } from '../content/registry';
import { buildReviewLesson } from '../review/buildReview';
import { LessonPlayer } from '../lesson/LessonPlayer';
import { progressStore, useProgress } from '../store/progress';
import { isDue, todayISO } from '../review/scheduler';
import { pickNextLesson } from './Today';
import { dailyPuzzle } from '../content/puzzles';
import { Art } from '../ui/art';
import { Button } from '../ui/components/Button';
import './screens.css';

const MAX_QUICK = 8, MAX_FULL = 5;

function ReviewRun({ max, rng, onDone, onExit }: { max: number; rng?: () => number; onDone: () => void; onExit: () => void }) {
  const today = todayISO();
  const lesson = useMemo(() => {
    const due = Object.values(progressStore.getState().data.reviews).filter((c) => isDue(c, today)).sort((a, b) => a.due.localeCompare(b.due)).slice(0, max);
    return buildReviewLesson(due, allLessons(), rng, `review-${today}`);
  }, [today, max, rng]);
  if (lesson.steps.length === 0) return (
    <main className="screen session-empty">
      <Art id="seedling" className="art-hero" />
      <h1 className="screen-title">Nothing to review</h1>
      <p className="muted">Every idea you’ve met is resting until its next review date. That’s the spacing doing its job. Come back tomorrow, or learn something new.</p>
      <Button variant="primary" block onClick={onDone}>Continue</Button>
      <Button variant="ghost" block onClick={onExit}>Back to Today</Button>
    </main>
  );
  return (
    <LessonPlayer lesson={lesson} badge={(i, n) => `${Math.min(i + 1, n)} of ${n}`} doneTitle="Review complete" doneText="Each idea you just recalled will now rest a little longer before it comes back."
      onExit={onExit} finishLabel="Done"
      onStepComplete={(stepId, result) => {
        const conceptId = stepId.split('::')[0];
        progressStore.getState().recordReview(conceptId, result.correct && result.attempts <= 1, todayISO());
      }}
      onFinish={() => { void progressStore.getState().flush(); onDone(); }} />
  );
}

function FullHub() {
  const data = useProgress((s) => s.data);
  const today = todayISO();
  const due = Object.values(data.reviews).filter((c) => isDue(c, today)).length;
  const next = pickNextLesson(data);
  const lessonToday = Object.values(data.lessons).some((l) => l.completedAt === today);
  const puzzle = dailyPuzzle(today);
  const stages = [
    { done: due === 0, title: 'Review', sub: due ? `${due} ${due === 1 ? 'idea' : 'ideas'} waiting` : 'All caught up', to: '/session/review' },
    { done: lessonToday, title: 'Lesson', sub: next ? getLesson(next.lessonId)?.title ?? '' : 'Everything planted is done', to: next ? `/lesson/${next.lessonId}` : '/map' },
    { done: !!data.puzzles[puzzle.id], title: 'Puzzle', sub: puzzle.title, to: `/puzzle/${puzzle.id}` },
  ];
  const firstOpen = stages.findIndex((s) => !s.done);
  return (
    <main className="screen session-hub">
      <Link to="/" className="icon-btn" aria-label="Back">←</Link>
      <p className="eyebrow">Full session · about 25 minutes</p>
      <h1 className="screen-title">Today’s path</h1>
      <ol className="stage-list">
        {stages.map((s, i) => (
          <li key={s.title}>
            <Link to={s.to} className={`stage ${s.done ? 'done' : i === firstOpen ? 'next' : ''}`}>
              <span className="stage-orb">{s.done ? '✓' : i + 1}</span>
              <span><strong>{s.title}</strong><span className="small muted">{s.sub}</span></span>
            </Link>
          </li>
        ))}
      </ol>
      {firstOpen === -1 && <div className="card"><strong>Path complete.</strong> <span className="muted">That’s a full day in the garden.</span></div>}
    </main>
  );
}

export default function SessionScreen({ rng }: { rng?: () => number }) {
  const { size = 'quick' } = useParams();
  const nav = useNavigate();
  const [done, setDone] = useState(false);
  if (size === 'full') return <FullHub />;
  if (done) return <Navigate to={size === 'review' ? '/session/full' : '/'} replace />;
  return <ReviewRun max={size === 'review' ? MAX_FULL : MAX_QUICK} rng={rng} onDone={() => setDone(true)} onExit={() => nav('/')} />;
}
