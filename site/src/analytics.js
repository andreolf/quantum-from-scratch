import { inject, pageview, track } from '@vercel/analytics';

// Routes live in the hash: '#/learn/p03-l02' becomes path '/learn/p03-l02', route '/learn/[id]'.
// The query part is dropped, so a certificate link never sends the learner's name.
function currentView() {
  const path = '/' + (location.hash.replace(/^#\/?/, '').split('?')[0] || '');
  const route = path.replace(/^\/(learn|test|resources)\/[^/]+$/, '/$1/[id]');
  return { path, route };
}

export function initAnalytics() {
  inject({
    mode: 'production',
    framework: 'vanilla',
    disableAutoTrack: true,
    // Never send the raw URL: keep only origin plus the clean hash path.
    beforeSend: (event) => ({ ...event, url: location.origin + currentView().path }),
  });
  let last = null;
  const send = () => {
    const view = currentView();
    if (view.path === last) return;
    last = view.path;
    pageview(view);
  };
  send();
  window.addEventListener('hashchange', send);

  // Custom events (see events.js): send what queued up before this module loaded, then go live.
  const sendEvent = (name, props) => { try { track(name, props); } catch { /* ignore */ } };
  (window.__qfsEvents || []).splice(0).forEach(([name, props]) => sendEvent(name, props));
  window.__qfsTrack = sendEvent;
}
