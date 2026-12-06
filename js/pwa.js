import { $ } from './components/dom.js';

export function initPWA() {
  if ('serviceWorker' in navigator) {
    addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('sw.js');
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              const b = $('update-banner');
              b.classList.add('visible');
              b.addEventListener('click', () => { nw.postMessage({ type: 'SKIP_WAITING' }); location.reload(); });
            }
          });
        });
      } catch (e) { console.warn('SW failed:', e); }
    });
  }
  const pill = $('offline');
  const sync = () => pill.classList.toggle('visible', !navigator.onLine);
  addEventListener('online', sync); addEventListener('offline', sync); sync();

  let deferred = null;
  const bar = $('install');
  const hide = () => { bar.classList.remove('visible'); deferred = null; };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; setTimeout(() => bar.classList.add('visible'), 3000); });
  $('install-btn').addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; hide(); });
  $('install-dismiss').addEventListener('click', hide);
  addEventListener('appinstalled', hide);
}
