import { Link, useNavigate, useParams } from 'react-router-dom';
import { PUZZLES, dailyPuzzle, getPuzzle } from '../content/puzzles';
import { LessonPlayer } from '../lesson/LessonPlayer';
import { progressStore, useProgress } from '../store/progress';
import { todayISO } from '../review/scheduler';
import { Art } from '../ui/art';
import './screens.css';

const KIND: Record<string, string> = { riddle: 'Riddle', illusion: 'Illusion', trick: 'Number trick', logic: 'Logic' };

export default function Puzzles() {
  const solved = useProgress((s) => s.data.puzzles);
  const daily = dailyPuzzle(todayISO());
  return (
    <main className="screen puzzles">
      <Link to="/more" className="icon-btn" aria-label="Back">←</Link>
      <p className="eyebrow">Just for fun</p>
      <h1 className="screen-title">Puzzle corner</h1>
      <Link to={`/puzzle/${daily.id}`} className="hero-card daily" style={{ ['--track' as string]: 'var(--butter)' }}>
        <span className="hero-art"><Art id={daily.art} /></span>
        <span className="eyebrow">Today’s puzzle · {KIND[daily.kind]}</span>
        <span className="hero-title">{daily.title}</span>
        <span className="hero-foot"><span className="small">{solved[daily.id] ? 'Solved ✓' : 'Unsolved'}</span><span className="hero-go">Play</span></span>
      </Link>
      <ul className="puzzle-grid">
        {PUZZLES.map((p) => (
          <li key={p.id}>
            <Link to={`/puzzle/${p.id}`} className={`puzzle-tile ${solved[p.id] ? 'solved' : ''}`}>
              <Art id={p.art} />
              <strong>{p.title}</strong>
              <span className="small muted">{KIND[p.kind]}{solved[p.id] ? ' · ✓' : ''}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export function PuzzleScreen() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const p = getPuzzle(id);
  if (!p) return <main className="screen"><h1 className="screen-title">Puzzle not found</h1></main>;
  return (
    <LessonPlayer key={p.id} lesson={p.lesson} doneTitle="Puzzle solved" doneText="Puzzles are just math wearing a costume." finishLabel="Back to puzzles"
      onExit={() => nav('/puzzles')} onStepComplete={() => {}}
      onFinish={() => { progressStore.getState().solvePuzzle(p.id, todayISO()); void progressStore.getState().flush(); nav('/puzzles'); }} />
  );
}
