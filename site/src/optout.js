// A per-browser switch for the anonymous page counts.
// Open the site once with ?analytics=off to stop this browser being counted,
// and ?analytics=on to be counted again. One small flag in localStorage,
// nothing sent anywhere.
const KEY = 'qfs-analytics-off';

export function analyticsOff() {
  let flag = null;
  try {
    const want = new URLSearchParams(location.search).get('analytics');
    if (want === 'off') localStorage.setItem(KEY, '1');
    if (want === 'on') localStorage.removeItem(KEY);
    flag = localStorage.getItem(KEY);
    if (want === 'off' || want === 'on') {
      // Drop the switch from the address bar so it is not shared by accident.
      // Anything else in the query (a shared certificate's name and code) stays.
      const rest = new URLSearchParams(location.search);
      rest.delete('analytics');
      history.replaceState(null, '', location.pathname + (rest.size ? `?${rest}` : '') + location.hash);
      notice(want === 'off'
        ? 'Visits from this browser are no longer counted.'
        : 'Visits from this browser are counted again.');
    }
  } catch { /* storage blocked: leave counting as it is */ }
  return flag === '1';
}

function notice(text) {
  const show = () => {
    const el = document.createElement('p');
    el.className = 'analytics-notice';
    el.setAttribute('role', 'status');
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  };
  if (document.body) show(); else window.addEventListener('DOMContentLoaded', show);
}
