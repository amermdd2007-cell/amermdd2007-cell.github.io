// light is the default for everyone, whatever the device is set to. Dark only if the visitor picks it, and it is remembered.
// loaded in <head>, before the first paint. The customer's menu and the staff screen keep separate choices.
const Theme = (() => {
  const KEY = /staff/.test(location.pathname) ? 'cafe:staff-theme' : 'cafe:theme', root = document.documentElement, ICON = {
    moon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.8 8.8 0 0 1 9.4 3.5a.7.7 0 0 0-.9-.9 9.9 9.9 0 1 0 12.9 12.9.7.7 0 0 0-.9-.9Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4.4" fill="currentColor" stroke="none"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>' };
  let dark = false; try { dark = localStorage.getItem(KEY) === 'dark'; } catch {}
  const meta = (n, v) => document.querySelector(`meta[name=${n}]`)?.setAttribute('content', v);
  function paint() {
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    meta('color-scheme', dark ? 'dark' : 'only light'); meta('theme-color', dark ? '#6d0a1e' : '#a50f2c'); label();
  }
  function label() { // called again when the language changes
    const b = document.getElementById('modeBtn'); if (!b) return; const en = root.lang === 'en';
    b.innerHTML = dark ? ICON.sun : ICON.moon; b.setAttribute('aria-label', dark ? (en ? 'Light colours' : 'ألوان فاتحة') : (en ? 'Dark colours' : 'ألوان غامقة'));
  }
  function toggle(e) {
    dark = !dark; try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch {}
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return paint();
    const b = e.currentTarget.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('turning'); const v = document.startViewTransition(paint); // the new colours spread out of the button
    v.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    v.finished.finally(() => root.classList.remove('turning'));
  }
  paint(); document.addEventListener('DOMContentLoaded', () => { label(); document.getElementById('modeBtn').onclick = toggle; });
  return { label };
})();
