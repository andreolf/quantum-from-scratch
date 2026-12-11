// PostHog, set up to be anonymous:
// - nothing is stored in the browser (no cookies, no localStorage), so a
//   visitor is only "the same visitor" until they close or reload the tab
// - no person profiles, no session recording, no autocapture, no heatmaps,
//   no surveys, no feature flags, no extra scripts loaded from PostHog
// - the browser's Do Not Track setting is respected
// - only the clean page path is sent, never the query string
import posthog from 'posthog-js';
import { POSTHOG_KEY, POSTHOG_HOST, POSTHOG_UI } from './posthog-config.js';
import { addSink, currentPath } from './events.js';
import { store } from './store.js';

export function initPostHog() {
  let last = null;      // the page being read now
  let previous = null;  // the page read before it
  // PostHog fills in the address itself, and on this site the address holds
  // the route in the hash (and, for certificate links, a name in the query).
  // Replace every address field with the clean path and drop the page title.
  const entry = currentPath();
  const cleanUrl = (event) => {
    const p = event && event.properties;
    if (p) {
      const path = currentPath();
      p.$current_url = location.origin + path;
      p.$pathname = path;
      if ('$session_entry_url' in p) p.$session_entry_url = location.origin + entry;
      if ('$session_entry_pathname' in p) p.$session_entry_pathname = entry;
      if ('$prev_pageview_pathname' in p) p.$prev_pageview_pathname = event.event === '$pageleave' ? last : previous;
      delete p.title;
      for (const k of Object.keys(p)) {
        if (typeof p[k] === 'string' && p[k].includes('#/')) delete p[k];
      }
    }
    return event;
  };

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    ui_host: POSTHOG_UI,
    persistence: 'memory',
    person_profiles: 'never',
    respect_dnt: true,
    autocapture: false,
    capture_pageview: false,       // sent by hand below, because routes live in the hash
    capture_pageleave: true,       // needed for bounce rate and time on page
    capture_heatmaps: false,
    capture_performance: false,
    capture_exceptions: false,
    capture_dead_clicks: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
    disable_external_dependency_loading: true,
    before_send: cleanUrl,
  });

  const pageview = () => {
    const path = currentPath();
    if (path === last) return;
    previous = last;
    last = path;
    // Reading mode on every page view, plus the lesson and phase on lesson
    // pages, so charts can compare Beginner with Advanced and phase with phase.
    const lesson = (/^\/learn\/(p\d\d-l\d\d)$/.exec(path) || [])[1];
    const props = { mode: store.getMode() };
    if (lesson) { props.lesson = lesson; props.phase = lesson.slice(0, 3); }
    posthog.capture('$pageview', props);
  };
  pageview();
  window.addEventListener('hashchange', pageview);

  addSink((name, props) => posthog.capture(name, props));
}
