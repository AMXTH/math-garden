import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import './ui/tokens.css';
import { AppRoutes } from './App';
import { progressStore } from './store/progress';
import { SEED_ATTEMPTS } from './seed';

document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void progressStore.getState().flush(); });
window.addEventListener('pagehide', () => { void progressStore.getState().flush(); });

void progressStore.getState().hydrate().then(() => progressStore.getState().applySeed(SEED_ATTEMPTS)).then(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
));
