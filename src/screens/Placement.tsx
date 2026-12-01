import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlacementSession } from '../placement/engine';
import { PLACEMENT_ITEMS } from '../placement/items';
import { checkAnswer } from '../content/check';
import { QuestionBody } from '../lesson/steps/QuestionBody';
import { progressStore } from '../store/progress';
import { todayISO } from '../review/scheduler';
import { allTracks, getCourse } from '../content/registry';
import { attemptTrackScore } from '../content/growth';
import { GrowthChart } from '../ui/components/GrowthChart';
import { ProgressBar } from '../ui/components/ProgressBar';
import { Button } from '../ui/components/Button';
import { Art } from '../ui/art';
import '../lesson/lesson.css';
import './screens.css';

export default function Placement() {
  const nav = useNavigate();
  const session = useMemo(() => new PlacementSession(PLACEMENT_ITEMS, 22), []);
  const [phase, setPhase] = useState<'intro' | 'asking' | 'done'>('intro');
  const [response, setResponse] = useState<unknown>('');
  const [, force] = useState(0);
  const item = phase === 'asking' ? session.next() : null;

  const submit = (dontKnow: boolean) => {
    if (!item) return;
    session.answer(item.id, !dontKnow && checkAnswer(item.step, response).correct);
    setResponse(item.step.input === 'choice' ? undefined : '');
    if (!session.next()) setPhase('done'); else force((x) => x + 1);
  };

  if (phase === 'intro') return (
    <main className="screen placement">
      <button type="button" className="icon-btn" aria-label="Back" onClick={() => nav(-1)}>←</button>
      <Art id="rings" className="art-hero" />
      <h1 className="screen-title">Find your level</h1>
      <p>A short, adaptive check — usually 12 to 20 questions. It gets harder when you’re right and eases off when you’re not, so it finds your edge quickly.</p>
      <ul className="small muted">
        <li>No hints, no feedback, no score to worry about.</li>
        <li><strong>“I don’t know” is a great answer</strong> — it tells the map just as much.</li>
        <li>Retake it any time. Each result is saved so you can see how you’ve grown.</li>
      </ul>
      <Button variant="signal" block onClick={() => { setResponse(''); setPhase('asking'); }}>Begin</Button>
    </main>
  );

  if (phase === 'done') {
    const attempt = session.result(todayISO());
    const tracks = allTracks();
    const solid = Object.entries(attempt.results).filter(([, v]) => v >= 1).map(([c]) => getCourse(c)?.title).filter(Boolean);
    const edge = Object.entries(attempt.results).filter(([, v]) => v < 1).map(([c]) => getCourse(c)).filter((c) => c);
    const startHere = edge.find((c) => c!.status === 'ready');
    return (
      <main className="screen placement">
        <p className="eyebrow">All done</p>
        <h1 className="screen-title">Here’s your map</h1>
        <GrowthChart tracks={tracks} scores={tracks.map((t) => attemptTrackScore(t, attempt))} size={280} />
        {solid.length > 0 && <div className="card"><strong>Solid ground</strong><p className="small">{solid.join(' · ')}</p></div>}
        {startHere && <div className="card"><strong>A good place to grow</strong><p className="small">{startHere.title} — {startHere.blurb}</p></div>}
        <Button variant="signal" block onClick={() => {
          const st = progressStore.getState();
          st.addPlacement({ id: attempt.id, date: attempt.date, results: attempt.results, answers: attempt.answers });
          void st.flush();
          nav(startHere ? `/course/${startHere.id}` : '/growth');
        }}>Save {startHere ? '& start growing' : '& see growth'}</Button>
        <Button variant="ghost" block onClick={() => nav('/growth')}>Discard</Button>
      </main>
    );
  }

  if (!item) return null;
  const has = item.step.input === 'choice' ? response !== undefined && response !== '' : String(response ?? '').trim() !== '';
  return (
    <div className="lesson">
      <header className="lesson-top">
        <button type="button" className="icon-btn" aria-label="Stop placement" onClick={() => nav(-1)}>×</button>
        <ProgressBar value={session.count / Math.max(1, session.estimatedTotal)} label="Placement progress" />
        <span className="small muted num">{session.count + 1}</span>
      </header>
      <main className="lesson-body" key={item.id}>
        <QuestionBody step={item.step} response={response} setResponse={setResponse} locked={false} />
      </main>
      <footer className="lesson-bar">
        <div className="bar-actions">
          <Button variant="ghost" onClick={() => submit(true)}>I don’t know</Button>
          <Button variant="primary" block disabled={!has} onClick={() => submit(false)}>Next</Button>
        </div>
      </footer>
    </div>
  );
}
