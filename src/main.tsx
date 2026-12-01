import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import './ui/tokens.css';
import { AppRoutes } from './App';
import { progressStore } from './store/progress';
import { SEED_ATTEMPTS } from './seed';
import { startSync } from './sync/firebase';
import { startNotesSync } from './notes/client';
import { applyTheme, loadTheme } from './screens/Settings';

applyTheme(loadTheme());

document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void progressStore.getState().flush(); });
window.addEventListener('pagehide', () => { void progressStore.getState().flush(); });

async function boot() {
  await progressStore.getState().hydrate();
  progressStore.getState().applySeed(SEED_ATTEMPTS);
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </StrictMode>,
  );
  void startSync().then(() => startNotesSync());
}
void boot();
