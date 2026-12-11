// Anonymous product events: "a quiz was passed", "a mode was chosen".
// No cookies, no identifiers, no free text: only the event name plus a lesson
// or phase id and the reading mode. Events wait in a short queue until the
// analytics module has loaded; where analytics is off (local builds, the
// GitHub Pages copy) they are simply dropped when the queue is full.
const MAX_QUEUED = 50;

export function logEvent(name, props = {}) {
  try {
    if (typeof window.__qfsTrack === 'function') { window.__qfsTrack(name, props); return; }
    const q = (window.__qfsEvents = window.__qfsEvents || []);
    q.push([name, props]);
    if (q.length > MAX_QUEUED) q.shift();
  } catch { /* analytics must never break a lesson */ }
}
