import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { allTerms } from '../content/dictionary';
import { useProgress } from '../store/progress';
import { MathText } from '../lesson/MathText';
import { Art } from '../ui/art';
import '../lesson/lesson.css';
import './screens.css';

const plain = (s: string) => s.replace(/\$[^$]*\$|\*|\\[a-z]+/g, ' ').toLowerCase();

export default function Dictionary() {
  const learned = useProgress((s) => s.data.dictionary);
  const [q, setQ] = useState('');
  const terms = useMemo(() => allTerms(), []);
  const mine = terms.filter((t) => learned.includes(t.termId));
  const shown = mine.filter((t) => !q.trim() || plain(`${t.term} ${t.intuition} ${t.formal}`).includes(q.trim().toLowerCase()));
  const [open, setOpen] = useState<string | null>(null);
  return (
    <main className="screen dictionary">
      <Link to="/more" className="icon-btn" aria-label="Back">←</Link>
      <p className="eyebrow">Your translations</p>
      <h1 className="screen-title">Dictionary</h1>
      <p className="muted small">{mine.length} of {terms.length} words collected. Each one bridges what you sense with how it’s written.</p>
      <input type="search" className="search" placeholder="Search your words" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the dictionary" />
      {mine.length === 0 ? (
        <div className="card soon-card"><Art id="book" /><p>Your dictionary fills up as you learn. Every <strong>translation card</strong> you meet in a lesson lands here.</p></div>
      ) : (
        <ul className="term-list">
          {shown.map((t) => (
            <li key={t.termId}>
              <button type="button" className="term-head" aria-expanded={open === t.termId} onClick={() => setOpen(open === t.termId ? null : t.termId)}>
                <span className="term-name">{t.term}</span>
                <span className="small muted">{t.lessonTitle}</span>
              </button>
              {open === t.termId && (
                <div className="translate-pair compact">
                  <div className="half intuition"><span className="eyebrow">What you sense</span><MathText text={t.intuition} /></div>
                  <div className="half formal"><span className="eyebrow">How it’s written</span><MathText text={t.formal} /></div>
                  {t.example && <div className="half example"><MathText text={t.example} /></div>}
                </div>
              )}
            </li>
          ))}
          {shown.length === 0 && <li className="muted">No words match “{q}”.</li>}
        </ul>
      )}
    </main>
  );
}
