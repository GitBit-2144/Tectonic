import './styles/main.css';
import { bootTectonic } from './app/tectonic';

bootTectonic();

// Register offline service worker when served over HTTP/HTTPS (PWA mode)
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
