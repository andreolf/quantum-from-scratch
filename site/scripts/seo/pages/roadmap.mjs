// The roadmap at /roadmap: the suggested pace through the course, one step per
// phase (site/src/data/roadmap.js). The app's "continue where you left off"
// button and the test-out badges depend on saved progress and are left out.
import { ROADMAP_TITLE, ROADMAP_LEDE, ROADMAP_STEPS, ROADMAP_MILESTONE } from '../../../src/data/roadmap.js';
import { firstLessonOf, PHASE_LESSON_COUNTS, TEST_OUT_BY_PHASE, TOTAL_LESSONS } from '../../../src/course.js';

export default async function pages(ctx) {
  const { esc, link } = ctx;
  const last = ROADMAP_STEPS[ROADMAP_STEPS.length - 1].weeks.replace(/^.*?(\d+)$/, '$1');

  const body = `<p><a href="${link(`/learn/${firstLessonOf(0)}`)}" class="btn btn-primary">Start Phase 0</a> <a href="${link('/course')}" class="btn btn-quiet">View All Lessons</a></p>
<div class="roadmap-diagram">
${ROADMAP_STEPS.map(({ phase, weeks, title, desc }) => `<div class="roadmap-step">
<div class="roadmap-week">${esc(weeks)}</div>
<div class="roadmap-phase">
<h2><a href="${link(`/course#phase-${phase}`)}">Phase ${phase}: ${esc(title)}</a></h2>
<p>${PHASE_LESSON_COUNTS[phase]} lessons</p>
<p class="roadmap-desc">${esc(desc)}</p>
<div class="phase-actions">
<a href="${link(`/learn/${firstLessonOf(phase)}`)}" class="btn btn-small">Start Phase ${phase}</a>${TEST_OUT_BY_PHASE[phase] ? `
<a href="#/test-out/${phase}" class="test-out-link">Already know this? Test out</a>` : ''}
</div>
</div>
</div>`).join('\n')}
<div class="roadmap-milestone">
<strong>${esc(ROADMAP_MILESTONE.title)}</strong>
<p>${esc(ROADMAP_MILESTONE.text(TOTAL_LESSONS, PHASE_LESSON_COUNTS.length))}</p>
</div>
</div>`;

  return [{
    route: '/roadmap',
    kind: 'roadmap',
    title: ctx.pageTitle(`Quantum computing roadmap: a ${last}-week study plan`),
    label: 'Roadmap: a suggested pace through the course',
    description: `A week-by-week plan for learning quantum computing from scratch: ${ROADMAP_STEPS.length} phases and ${TOTAL_LESSONS} lessons in ${last} weeks at about 3–4 hours a week.`,
    html: `<div class="roadmap-page">${ctx.staticPage({ title: ROADMAP_TITLE, lede: esc(ROADMAP_LEDE), body })}</div>`,
    data: { steps: ROADMAP_STEPS },
    lastmod: ctx.lastmod(['site/src/data/roadmap.js', 'site/src/views/roadmap.js']),
    priority: 0.7,
  }];
}
