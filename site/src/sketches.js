// Hand-drawn pictures for Beginner mode. Each one shows the lesson's everyday
// analogy with Qubie, the course's own character, and a one-line caption.
// Drawings live in ./sketches/pNN.js (one file per phase) and are loaded only
// when a lesson of that phase is opened in Beginner mode.

const loaders = import.meta.glob('./sketches/p[0-9][0-9].js');
const cache = new Map();

async function phaseSketches(lessonId) {
  const key = `./sketches/${lessonId.slice(0, 3)}.js`;
  if (!loaders[key]) return null;
  if (!cache.has(key)) cache.set(key, loaders[key]().then(m => m.default).catch(() => null));
  return cache.get(key);
}

export function figureHtml(s) {
  return `<figure class="sketch" role="group" aria-label="${s.alt.replace(/"/g, '&quot;')}">${s.svg()}<figcaption>${s.caption}</figcaption></figure>`;
}

// The figure for a lesson's Beginner text, or '' when it has none.
export async function sketchHtml(lessonId) {
  const set = await phaseSketches(lessonId);
  const s = set && set[lessonId];
  return s ? figureHtml(s) : '';
}

// Put the sketch after the first paragraph of the Beginner text.
export async function withSketch(lessonId, html) {
  const fig = await sketchHtml(lessonId);
  if (!fig) return html;
  const i = html.indexOf('</p>');
  return i === -1 ? fig + html : html.slice(0, i + 4) + fig + html.slice(i + 4);
}
