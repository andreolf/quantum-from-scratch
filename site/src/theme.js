// Light and dark. Dark is the default; the choice is kept in this browser only
// (its own key, so it is there before the app's store loads) and applied by a
// small script in the page head before the first paint.
const KEY = 'qfs-theme';
const root = document.documentElement;

export const currentTheme = () => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

function apply(theme) {
  if (theme === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
  const set = (name, value) => { const m = document.querySelector(`meta[name="${name}"]`); if (m) m.setAttribute('content', value); };
  set('theme-color', theme === 'light' ? '#ffffff' : '#000000');
  set('color-scheme', theme);
  const b = document.getElementById('theme-toggle');
  if (b) {
    b.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    b.setAttribute('aria-pressed', String(theme === 'light'));
  }
}

export function initTheme(onChange) {
  apply(currentTheme());
  const b = document.getElementById('theme-toggle');
  if (!b) return;
  b.addEventListener('click', () => {
    const next = currentTheme() === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(KEY, next); } catch { /* private mode: lasts for this page only */ }
    apply(next);
    if (onChange) onChange(next);
  });
}
