// Anonymous product events: "a quiz was passed", "a mode was chosen".
// No cookies, no identifiers, no free text: only the event name plus a lesson
// or phase id and the reading mode. Each analytics module (Vercel, PostHog)
// registers itself as a sink once it has loaded and first receives the few
// events that happened before it was ready. With no sink (local builds, the
// GitHub Pages copy) events just sit in a short list and go nowhere.
const MAX_KEPT = 50;
const sinks = [];

function recent() {
  return (window.__qfsEvents = window.__qfsEvents || []);
}

export function logEvent(name, props = {}) {
  try {
    const q = recent();
    q.push([name, props]);
    if (q.length > MAX_KEPT) q.shift();
    sinks.forEach((send) => { try { send(name, props); } catch { /* ignore */ } });
  } catch { /* analytics must never break a lesson */ }
}

export function addSink(send) {
  recent().forEach(([name, props]) => { try { send(name, props); } catch { /* ignore */ } });
  sinks.push(send);
}

// Routes live in the hash: '#/learn/p03-l02' is the page '/learn/p03-l02'.
// The query part is dropped, so a certificate link never sends the learner's name.
export function currentPath() {
  return '/' + (location.hash.replace(/^#\/?/, '').split('?')[0] || '');
}
