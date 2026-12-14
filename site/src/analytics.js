import { inject, pageview, track } from '@vercel/analytics';

import { addSink, currentPath } from './events.js';

// '/learn/p03-l02' is reported under the route '/learn/[id]', a job page under '/jobs/j/[id]'.
function currentView() {
  const path = currentPath();
  const route = path.replace(/^\/(learn|test|resources)\/[^/]+$/, '/$1/[id]');
  if (/^\/jobs\/j\/[^/]+$/.test(path)) return { path, route: '/jobs/j/[id]' };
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

  // Custom events (see events.js).
  addSink((name, props) => track(name, props));
}
