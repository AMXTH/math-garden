import '../notes/notes.css';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { progressStore, useProgress } from '../store/progress';
import { aiConfigured, syncConfigured } from '../config';
import { getSyncState, onSyncState, signIn, signOut, type SyncState } from '../sync/firebase';
import { Button } from '../ui/components/Button';
import { setPref, usePrefs } from '../notes/location';
import './screens.css';

type Theme = 'system' | 'light' | 'dark';
export function applyTheme(t: Theme) {
  if (t === 'system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', t);
}
export function loadTheme(): Theme {
  try { return (localStorage.getItem('mg-theme') as Theme) || 'system'; } catch { return 'system'; }
}

export default function Settings() {
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [sync, setSync] = useState<SyncState>(getSyncState);
  const [msg, setMsg] = useState<string | null>(null);
  const persistence = useProgress((s) => s.persistence);
  const prefs = usePrefs();
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => { const off = onSyncState(setSync); return () => { off(); }; }, []);

  const chooseTheme = (t: Theme) => {
    setTheme(t); applyTheme(t);
    try { localStorage.setItem('mg-theme', t); } catch { /* per-device convenience only */ }
  };
  const exportBackup = () => {
    const blob = new Blob([progressStore.getState().exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `math-garden-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMsg('Backup downloaded.');
  };
  const importBackup = async (file: File) => {
    try {
      progressStore.getState().importJSON(await file.text());
      await progressStore.getState().flush();
      setMsg('Backup restored.');
    } catch (e) {
      setMsg(`Couldn’t restore that file: ${(e as Error).message}. Your progress is unchanged.`);
    }
  };
  const reset = () => {
    if (!window.confirm('Erase all progress on this device? Export a backup first if you might want it back.')) return;
    progressStore.getState().reset();
    void progressStore.getState().flush();
    setMsg('Progress erased.');
  };

  return (
    <main className="screen settings">
      <Link to="/more" className="icon-btn" aria-label="Back">←</Link>
      <h1 className="screen-title">Settings</h1>
      {msg && <div className="card" role="status">{msg}</div>}

      <section className="card stack">
        <h2 className="section-title">Appearance</h2>
        <div className="row" role="radiogroup" aria-label="Theme">
          {(['system', 'light', 'dark'] as Theme[]).map((t) => (
            <button key={t} type="button" role="radio" aria-checked={theme === t} className={`pill-btn ${theme === t ? 'on' : ''}`} onClick={() => chooseTheme(t)}>
              {t === 'system' ? 'Match phone' : t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </section>

      <section className="card stack">
        <h2 className="section-title">Sync across devices</h2>
        {!syncConfigured() ? (
          <p className="small muted">Not set up yet. Your progress is saved on this device{persistence === 'memory' ? ' — but storage is blocked here, so it will be lost when you close the app. Export a backup!' : '.'} See <strong>docs/SETUP.md</strong> to connect Google sign-in.</p>
        ) : sync.status === 'signed-out' || sync.status === 'off' ? (
          <>
            <p className="small muted">Sign in with Google to back up your progress and use it on any device.</p>
            <Button variant="primary" onClick={() => signIn().catch((e) => setMsg((e as Error).message))}>Sign in with Google</Button>
          </>
        ) : (
          <>
            <p className="small">Signed in as <strong>{sync.email}</strong></p>
            <p className="small muted">{sync.status === 'syncing' ? 'Syncing…' : sync.status === 'error' ? `Sync problem: ${sync.error}` : `Synced${sync.lastSync ? ' ' + new Date(sync.lastSync).toLocaleTimeString() : ''}.`}</p>
            <Button variant="ghost" onClick={() => signOut()}>Sign out</Button>
          </>
        )}
      </section>

      <section className="card stack">
        <h2 className="section-title">AI tutor</h2>
        <p className="small muted">{aiConfigured() ? 'Ready. After a wrong answer, tap “Picture”, “Story” or “Plain words” to hear it explained differently. Needs sign-in and a connection.' : 'Not set up yet. Lessons, hints and practice all work without it. See docs/SETUP.md.'}</p>
      </section>

      <section className="card stack">
        <h2 className="section-title">Developer tools</h2>
        <label className="toggle"><input type="checkbox" checked={prefs.showPencil} onChange={(e) => setPref('showPencil', e.target.checked)} /> Show the note pencil on every screen</label>
        <label className="toggle"><input type="checkbox" checked={prefs.showMargin} onChange={(e) => setPref('showMargin', e.target.checked)} /> Show my author’s margin in lessons</label>
      </section>

      <section className="card stack">
        <h2 className="section-title">Backup</h2>
        <p className="small muted">A backup file holds every lesson, review and placement result.</p>
        <div className="row">
          <Button variant="primary" small onClick={exportBackup}>Export</Button>
          <Button variant="ghost" small onClick={() => fileRef.current?.click()}>Import…</Button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void importBackup(f); e.target.value = ''; }} />
        </div>
      </section>

      <section className="card stack">
        <h2 className="section-title">Start over</h2>
        <Button variant="ghost" small onClick={reset}>Erase progress on this device</Button>
      </section>

      <p className="small muted center">Math Garden · built for one curious learner · learn by doing</p>
    </main>
  );
}
