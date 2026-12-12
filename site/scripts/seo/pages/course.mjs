// The course outline at /course: every phase with its lessons as real links,
// grouped by the stages defined in site/src/course.js.

export default async function pages(ctx) {
  const { esc, link, STAGES, PHASE_NAMES, TOTAL_LESSONS } = ctx;
  const byPhase = new Map();
  for (const l of ctx.lessons) {
    if (!byPhase.has(l.phase)) byPhase.set(l.phase, []);
    byPhase.get(l.phase).push(l);
  }
  const corePhases = STAGES.filter((s) => !s.optional).flatMap((s) => s.phases).length;
  const coreStages = STAGES.filter((s) => !s.optional).length;

  const phaseHtml = (phase, optional) => {
    const lessons = byPhase.get(phase) || [];
    return `<section class="prerender-phase" id="phase-${phase}">
<h3>Phase ${phase}: ${esc(PHASE_NAMES[phase])}</h3>
<p class="prerender-meta">${lessons.length} lessons${optional ? ', optional' : ''}</p>
<ol class="course-lesson-list">
${lessons.map((l) => `<li class="course-lesson"><a href="${link(l.route)}">${esc(l.title)}</a></li>`).join('\n')}
</ol>
</section>`;
  };

  const body = STAGES.map((s) => `<section class="course-stage" id="stage-${s.id}">
<div class="stage-head">
<span class="stage-kicker">${s.optional ? 'Optional' : `Stage ${s.id}`}</span>
<h2 class="stage-title">${esc(s.title)}</h2>
<p class="stage-promise">${esc(s.promise)}</p>
</div>
${s.phases.map((p) => phaseHtml(p, s.optional)).join('\n')}
</section>`).join('\n');

  const electives = ctx.lessons.length - TOTAL_LESSONS;
  const description = `The full outline of Quantum from Scratch, a free quantum computing course: ${corePhases} phases and ${TOTAL_LESSONS} lessons, from complex numbers to Shor, hardware and cryptography.`;

  return [{
    route: '/course',
    kind: 'course',
    title: ctx.pageTitle(`Course outline: ${corePhases} phases, ${TOTAL_LESSONS} lessons`),
    label: 'Course outline: all phases and lessons',
    description,
    html: ctx.staticPage({
      title: 'Course',
      lede: `All ${corePhases} phases and ${TOTAL_LESSONS} lessons, in ${coreStages} stages${electives ? `, plus ${electives} optional elective lessons` : ''}. Every lesson has a Beginner and an Advanced explanation and a quiz. Start with <a href="${link(ctx.lessons[0].route)}">${esc(ctx.lessons[0].title)}</a>.`,
      body,
    }),
    data: { stages: STAGES, lessons: ctx.lessons },
    lastmod: ctx.lastmod(ctx.lessons.map((l) => `lessons/${l.id}.md`)),
    priority: 0.9,
  }];
}
