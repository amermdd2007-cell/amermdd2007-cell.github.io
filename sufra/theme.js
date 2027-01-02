// Light unless the person chose dark here before. Runs in <head>, so a dark page never flashes light.
// Each page (menu, staff) remembers its own choice on this device.
const Theme = (() => {
  const root = document.documentElement, KEY = 'sufra:theme:' + root.dataset.page;
  const dark = () => root.dataset.theme === 'dark';
  const apply = on => { if (on) root.dataset.theme = 'dark'; else delete root.dataset.theme; };
  try { apply(localStorage.getItem(KEY) === 'dark'); } catch {}
  return {
    dark,
    // the new colours open as a circle from the button
    toggle(btn, done = () => {}) {
      const on = !dark(), change = () => { apply(on); done(); };
      try { localStorage.setItem(KEY, on ? 'dark' : 'light'); } catch {}
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return change();
      const b = btn.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(change).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 600, easing: 'cubic-bezier(.3,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    },
  };
})();
