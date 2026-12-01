import { Link } from 'react-router-dom';
import { Art } from '../ui/art';
import './screens.css';

const ITEMS = [
  { to: '/dictionary', art: 'book', title: 'Dictionary', sub: 'Every translation card you’ve collected.' },
  { to: '/puzzles', art: 'puzzle', title: 'Puzzle corner', sub: 'Riddles, tricks and illusions.' },
  { to: '/placement', art: 'rings', title: 'Placement check', sub: 'Find your level — retake to see your growth.' },
  { to: '/notes', art: 'book', title: 'Notes', sub: 'Your ideas and fixes for the next build — and discussions with Claude.' },
  { to: '/settings', art: 'gears', title: 'Settings & backup', sub: 'Theme, sync, AI tutor, export your progress.' },
];

export default function More() {
  return (
    <main className="screen">
      <h1 className="screen-title">More</h1>
      <div className="stack">
        {ITEMS.map((i) => (
          <Link key={i.to} to={i.to} className="card nudge-card"><Art id={i.art} /><span><strong>{i.title}</strong><span className="small muted">{i.sub}</span></span></Link>
        ))}
      </div>
    </main>
  );
}
