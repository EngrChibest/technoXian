import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import 'react-toastify/dist/ReactToastify.css';

// Recover cleanly if a long-lived browser tab requests an outdated Vite chunk after a deploy
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  const reloadKey = 'tx_chunk_reloaded_at';
  const lastReload = Number(sessionStorage.getItem(reloadKey) || 0);
  if (Date.now() - lastReload > 30000) {
    sessionStorage.setItem(reloadKey, String(Date.now()));
    window.location.reload();
  }
});

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
