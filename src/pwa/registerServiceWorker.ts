export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  function register() {
    const base = import.meta.env.BASE_URL;
    void navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => undefined);
  }
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
}
