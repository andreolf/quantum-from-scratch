// The glossary at /glossary (every term, each linking to its own page) and one
// page per term at /glossary/<slug>: the definition, the lesson that teaches
// it, and links to related and neighbouring terms. The terms are the ones the
// app shows (site/src/data/glossary.js); nothing is written here.
import { TERMS, termSlug, glossaryLede } from '../../../src/data/glossary.js';

// How each term reads in a question, for the page title ("What is a qubit?").
const ASKED = {
  Amplitude: 'an amplitude', Ancilla: 'an ancilla', Basis: 'a basis', 'Bell state': 'a Bell state', Bit: 'a bit',
  'Bloch sphere': 'the Bloch sphere', 'Born rule': 'the Born rule', Circuit: 'a quantum circuit', CNOT: 'a CNOT gate',
  'Coherence time': 'coherence time', Decoherence: 'decoherence', 'Density matrix': 'a density matrix',
  Entanglement: 'entanglement', 'Error correction': 'quantum error correction', Fidelity: 'fidelity', Gate: 'a quantum gate',
  'Grover\'s algorithm': 'Grover\'s algorithm', 'Hadamard gate': 'the Hadamard gate',
  'Harvest now, decrypt later': 'harvest now, decrypt later', Interference: 'interference', 'Logical qubit': 'a logical qubit',
  Measurement: 'measurement', NISQ: 'NISQ', 'No-cloning': 'no-cloning', Oracle: 'an oracle', Phase: 'phase',
  'Phase estimation': 'phase estimation', 'Physical qubit': 'a physical qubit',
  'Post-quantum cryptography': 'post-quantum cryptography', 'Quantum Fourier transform': 'the quantum Fourier transform',
  'Quantum key distribution': 'quantum key distribution', Qubit: 'a qubit', 'Shor\'s algorithm': 'Shor\'s algorithm',
  Shot: 'a shot', Superposition: 'superposition', 'Surface code': 'the surface code', Syndrome: 'a syndrome',
  Teleportation: 'quantum teleportation', 'Tensor product': 'a tensor product', Threshold: 'the threshold',
  Transpilation: 'transpilation', Unitary: 'a unitary', VQE: 'VQE',
};
const asked = (term) => ASKED[term] || term;

// Does `text` use `term` as a whole word? Plurals count ("amplitudes"), longer words do not ("qubit" for "bit").
function mentions(text, term) {
  const stem = term.toLowerCase().replace(/'s\b/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z])${stem}(e?s)?([^a-z]|$)`, 'i').test(text);
}

// The first paragraph of a lesson's Beginner text (Markdown), skipping headings, figures, lists and labs.
function opening(lesson) {
  const blocks = String(lesson.like5 || lesson.standard || '').split(/\n\s*\n/).map((b) => b.trim());
  return blocks.find((b) => /^[A-Za-z*"“]/.test(b) && !/^\*\*[^*]+\*\*:?$/.test(b)) || '';
}

// Cut a sentence to fit a meta description.
function clip(text, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '') + '…';
}

export default async function pages(ctx) {
  const { esc, link, PHASE_NAMES } = ctx;
  const lessons = new Map(ctx.lessons.map((l) => [l.id, l]));
  const terms = TERMS.map(([term, definition, lesson], i) => ({ term, definition, lesson, slug: termSlug(term), i }));
  const route = (t) => `/glossary/${t.slug}`;
  const lessonLink = (id) => {
    const l = lessons.get(id);
    return l ? `<a href="${link(l.route)}">${esc(l.title)}</a>` : '';
  };

  // Related: terms this definition uses, terms whose definition uses this one, and terms taught in the same phase.
  const related = (t) => terms.filter((o) => o !== t && (
    mentions(t.definition, o.term) || mentions(o.definition, t.term) || o.lesson.slice(0, 3) === t.lesson.slice(0, 3)
  ));

  const letters = [...new Set(terms.map((t) => t.term[0].toUpperCase()))];
  const index = {
    route: '/glossary',
    kind: 'glossary',
    title: ctx.pageTitle(`Quantum computing glossary: ${terms.length} terms in plain words`),
    label: 'Glossary of quantum computing terms',
    description: `${terms.length} quantum computing terms explained in plain words, from amplitude to VQE, each linked to the lesson that teaches it.`,
    html: ctx.staticPage({
      title: 'Glossary',
      lede: esc(glossaryLede(terms.length)),
      body: `<nav class="glossary-letters" aria-label="Jump to a letter">
${letters.map((l) => `<a href="#letter-${l}">${l}</a>`).join('')}
</nav>
<dl class="glossary-list">
${terms.map((t, i) => {
    const letter = t.term[0].toUpperCase();
    const first = i === 0 || terms[i - 1].term[0].toUpperCase() !== letter;
    return `<div class="glossary-item"${first ? ` id="letter-${letter}"` : ''}>
<dt><a href="${link(route(t))}">${esc(t.term)}</a></dt>
<dd>${esc(t.definition)} ${lessons.has(t.lesson) ? `<a href="${link(`/learn/${t.lesson}`)}" class="glossary-link">Lesson: ${esc(lessons.get(t.lesson).title)}</a>` : ''}</dd>
</div>`;
  }).join('\n')}
</dl>`,
    }),
    data: { terms: terms.map((t) => ({ term: t.term, slug: t.slug, definition: t.definition, lessons: [t.lesson] })) },
    lastmod: ctx.lastmod(['site/src/data/glossary.js', 'site/src/views/glossary.js']),
    priority: 0.8,
  };

  const termPages = terms.map((t) => {
    const lesson = lessons.get(t.lesson);
    const phase = lesson ? lesson.phase : Number(t.lesson.slice(1, 3));
    const rel = related(t);
    const more = ctx.lessons.filter((l) => l.id !== t.lesson && mentions(l.title, t.term));
    const start = lesson ? opening(lesson) : '';
    const prev = terms[t.i - 1];
    const next = terms[t.i + 1];
    const body = `<p class="lede course-intro">${esc(t.definition)}</p>
${lesson ? `<h2>Where the course teaches it</h2>
<p>${lessonLink(t.lesson)}, lesson ${lesson.num} of ${lesson.total} in <a href="${link(`/course#phase-${phase}`)}">Phase ${phase}: ${esc(PHASE_NAMES[phase])}</a>.</p>${start ? `
<p>The lesson starts like this:</p>
<blockquote>${ctx.renderMarkdown(start)}</blockquote>` : ''}` : ''}
${more.length ? `<h2>Also in these lesson titles</h2>
<ul>
${more.map((l) => `<li><a href="${link(l.route)}">${esc(l.title)}</a>, Phase ${l.phase}: ${esc(l.phaseName)}</li>`).join('\n')}
</ul>` : ''}
${rel.length ? `<h2>Related terms</h2>
<dl class="glossary-list">
${rel.map((o) => `<div class="glossary-item">
<dt><a href="${link(route(o))}">${esc(o.term)}</a></dt>
<dd>${esc(o.definition)}</dd>
</div>`).join('\n')}
</dl>` : ''}
<nav class="lesson-nav" aria-label="Glossary terms">${prev ? `<a href="${link(route(prev))}" class="btn btn-quiet" rel="prev">← ${esc(prev.term)}</a>` : '<span></span>'}${next ? `<a href="${link(route(next))}" class="btn btn-quiet" rel="next">${esc(next.term)} →</a>` : '<span></span>'}</nav>
<p class="prerender-more"><a href="${link('/glossary')}">All ${terms.length} terms</a></p>`;
    return {
      route: route(t),
      kind: 'glossary-term',
      title: ctx.pageTitle(`What is ${asked(t.term)}? Definition`),
      description: clip(`${t.term}: ${t.definition}`),
      html: ctx.staticPage({
        title: t.term,
        crumbs: [{ label: 'Glossary', route: '/glossary' }, { label: t.term }],
        body,
      }),
      data: { term: t.term, slug: t.slug, definition: t.definition, lessons: [t.lesson, ...more.map((l) => l.id)] },
      lastmod: ctx.lastmod(['site/src/data/glossary.js', 'site/src/views/glossary.js']),
      priority: 0.6,
    };
  });

  return [index, ...termPages];
}
