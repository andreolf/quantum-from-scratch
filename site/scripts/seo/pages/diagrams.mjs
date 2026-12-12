// Every hand-drawn diagram on one page at /diagrams, grouped by phase: the
// drawing, its title, caption and alt text, and a link to each lesson it
// comes from. The list is the generated site/src/diagram-list.js.
import { DIAGRAMS, diagramFigure } from '../../../src/diagrams.js';

export default async function pages(ctx) {
  const { esc, link, PHASE_NAMES } = ctx;
  const lessons = new Map(ctx.lessons.map((l) => [l.id, l]));

  const byPhase = new Map();
  for (const d of DIAGRAMS) {
    const phase = Number(d.lessons[0].slice(1, 3));
    if (!byPhase.has(phase)) byPhase.set(phase, []);
    byPhase.get(phase).push(d);
  }
  const phases = [...byPhase.keys()].sort((a, b) => a - b);

  const lessonLinks = (d) => {
    const links = d.lessons.filter((id) => lessons.has(id))
      .map((id) => `<a href="${link(`/learn/${id}`)}">${esc(lessons.get(id).title)}</a>`);
    return links.length ? ` <span class="diagram-lessons">From the lesson${links.length > 1 ? 's' : ''}: ${links.join(', ')}</span>` : '';
  };

  const body = phases.map((phase) => `<section class="diagram-group" aria-labelledby="diagrams-p${phase}">
<h2 id="diagrams-p${phase}"><a href="${link(`/course#phase-${phase}`)}">Phase ${phase}: ${esc(PHASE_NAMES[phase] || '')}</a></h2>
<div class="diagram-grid">
${byPhase.get(phase).map((d) => `<div class="prerender-diagram" id="diagram-${d.id}">
<h3>${esc(d.title)}</h3>
${diagramFigure(d, lessonLinks(d))}
</div>`).join('\n')}
</div>
</section>`).join('\n');

  return [{
    route: '/diagrams',
    kind: 'diagrams',
    title: ctx.pageTitle(`Quantum computing diagrams: ${DIAGRAMS.length} hand-drawn pictures`),
    label: 'Diagrams: every hand-drawn picture from the course',
    description: `${DIAGRAMS.length} hand-drawn quantum computing diagrams from the course, with real numbers and their sources, each linked to the lesson it comes from.`,
    html: ctx.staticPage({
      title: 'Diagrams',
      lede: `${DIAGRAMS.length} hand-drawn pictures from the course, with real numbers and their sources. Open one full size, or follow the link to the lesson it comes from.`,
      body,
    }),
    data: { diagrams: DIAGRAMS, phases },
    lastmod: ctx.lastmod('site/src/diagram-list.js'),
    priority: 0.6,
  }];
}
