import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles.css';
import './expedition.css';
import { registerServiceWorker } from './pwa/registerServiceWorker';

// GitHub Pages serves an SPA fallback through 404.html. Restore the original
// route before BrowserRouter reads it; local development is unaffected.
try {
  const redirect = sessionStorage.getItem('pelagos:github-pages-redirect');
  if (redirect) {
    sessionStorage.removeItem('pelagos:github-pages-redirect');
    window.history.replaceState({}, '', redirect);
  }
} catch {
  // Private browsing may deny sessionStorage; the router still renders the shell.
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
registerServiceWorker();
