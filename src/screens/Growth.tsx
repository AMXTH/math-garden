import { useState } from 'react';
import { Link } from 'react-router-dom';
import { allTracks } from '../content/registry';
import { attemptTrackScore, currentTrackScore } from '../content/growth';
import { useProgress } from '../store/progress';
import { GrowthChart } from '../ui/components/GrowthChart';
import './screens.css';

export default function Growth() {
  const data = useProgress((s) => s.data);
  const tracks = allTracks();
  const attempts = [...data.placements].sort((a, b) => a.date.localeCompare(b.date));
  const [compareId, setCompareId] = useState<string | null>(attempts[0]?.id ?? null);
  const [picked, setPicked] = useState<number | null>(null);
  const now = tracks.map((t) => currentTrackScore(t, data));
  const then = attempts.find((a) => a.id === compareId);
  const ghost = then ? tracks.map((t) => attemptTrackScore(t, then)) : undefined;
  const total = now.reduce((a, b) => a + b, 0) / tracks.length;
  const totalThen = ghost ? ghost.reduce((a, b) => a + b, 0) / tracks.length : 0;
  const fmtDate = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  return (
    <main className="screen growth">
      <p className="eyebrow">Look how much you’ve grown</p>
      <h1 className="screen-title">Growth</h1>
      <div className="growth-total">
        <span className="big-num">{Math.round(total * 100)}<small>%</small></span>
        <span className="muted small">of the whole map{then ? <> · <strong>{total - totalThen >= 0 ? '+' : ''}{Math.round((total - totalThen) * 100)}</strong> since {then.label ?? fmtDate(then.date)}</> : null}</span>
      </div>
      <GrowthChart tracks={tracks} scores={now} ghost={ghost} picked={picked} onPick={(i) => setPicked(picked === i ? null : i)} />
      {attempts.length > 0 && (
        <div className="compare-row" role="group" aria-label="Compare with">
          <span className="small muted">Dashed line:</span>
          {attempts.map((a) => (
            <button key={a.id} type="button" className={`pill-btn ${compareId === a.id ? 'on' : ''}`} onClick={() => setCompareId(compareId === a.id ? null : a.id)}>
              {a.label ?? fmtDate(a.date)}
            </button>
          ))}
        </div>
      )}
      <ul className="legend">
        {tracks.map((t, i) => (
          <li key={t.id} className={picked === i ? 'on' : ''} onClick={() => setPicked(picked === i ? null : i)}>
            <span className="dot" style={{ background: t.color }} />
            <span className="legend-name">{t.title}</span>
            <span className="legend-val">{Math.round(now[i] * 100)}%{ghost && now[i] - ghost[i] > 0.005 ? <em> +{Math.round((now[i] - ghost[i]) * 100)}</em> : null}</span>
          </li>
        ))}
      </ul>
      <Link to="/placement" className="btn btn-primary btn-block">{attempts.some((a) => !a.id.startsWith('seed')) ? 'Retake the placement check' : 'Take the placement check'}</Link>
    </main>
  );
}
