import { useState } from 'react';
import { Link } from 'react-router-dom';
import { allTracks } from '../content/registry';
import { courseMastery } from '../content/progressMath';
import { useProgress } from '../store/progress';
import { Ring } from '../ui/components/Ring';
import './screens.css';

export default function MapScreen() {
  const data = useProgress((s) => s.data);
  const tracks = allTracks();
  const [open, setOpen] = useState<string | null>(() => {
    try { return localStorage.getItem('mg-map-open'); } catch { return null; }
  });
  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    try { next ? localStorage.setItem('mg-map-open', next) : localStorage.removeItem('mg-map-open'); } catch { /* ignore */ }
  };
  return (
    <main className="screen map">
      <p className="eyebrow">The whole garden</p>
      <h1 className="screen-title">Map</h1>
      <p className="muted map-intro">Wander anywhere. Courses show what they build on, but nothing is locked.</p>
      <div className="track-list">
        {tracks.map((t, i) => {
          const ready = t.courses.filter((c) => c.status === 'ready');
          const m = t.courses.length ? t.courses.reduce((s, c) => s + courseMastery(c, data), 0) / t.courses.length : 0;
          const isOpen = open === t.id;
          return (
            <section key={t.id} className={`track ${isOpen ? 'open' : ''} ${i % 2 ? 'flip' : ''}`} style={{ ['--track' as string]: t.color }}>
              <button type="button" className="track-head" aria-expanded={isOpen} onClick={() => toggle(t.id)}>
                <span className="track-orb" aria-hidden="true">
                  <span className="orb-fill" style={{ transform: `scale(${0.28 + 0.72 * m})` }} />
                </span>
                <span className="track-text">
                  <h2>{t.title}</h2>
                  <span className="muted small">{t.blurb}</span>
                  <span className="track-meta">{ready.length ? `${ready.length} of ${t.courses.length} courses ready` : 'Coming soon'} · {Math.round(m * 100)}%</span>
                </span>
              </button>
              {isOpen && (
                <ul className="course-chips">
                  {t.courses.map((c) => (
                    <li key={c.id}>
                      <Link to={`/course/${c.id}`} className={`course-chip ${c.status}`}>
                        <Ring value={courseMastery(c, data)} size={40} stroke={6} color={t.color === 'var(--ink)' ? 'var(--signal)' : t.color} />
                        <span><strong>{c.title}</strong><span className="small muted">{c.status === 'soon' ? 'Coming soon' : `${c.lessonIds.length} lessons`}</span></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
