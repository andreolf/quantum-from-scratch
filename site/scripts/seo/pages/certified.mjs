// The public certificate pages at /certified/stage-N and /certified/course.
// A shared certificate link opens one of these with the learner's name and
// code in the query; the app checks them and shows the certificate. The
// static copy describes the certificate, so a link preview on a social site
// has a title, a description and its own image.
import { STAGES, TOTAL_LESSONS, PHASE_LESSON_COUNTS, phaseLessonIds } from '../../../src/course.js';

export default async function pages(ctx) {
  const { esc, link } = ctx;
  const core = STAGES.filter((s) => !s.optional);
  const cta = `<p><a href="${link('/learn/p00-l01')}" class="btn btn-primary">Start lesson 1</a> <a href="${link('/course')}" class="btn btn-quiet">See the course</a></p>`;
  const lastmod = ctx.lastmod(['site/src/views/certified.js', 'site/src/course.js']);

  const stagePages = core.map((stage) => {
    const lessons = stage.phases.reduce((sum, p) => sum + phaseLessonIds(p).length, 0);
    const tests = stage.phases.length;
    const body = `<p>${esc(stage.promise)}</p>
<ul><li>${lessons} lessons</li><li>${tests} phase test${tests === 1 ? '' : 's'} (passed with 80% or better)</li></ul>
<p>Quantum from Scratch is a free quantum computing course with no signup. Each of its ${core.length} stages gives a certificate of completion.</p>
${cta}`;
    return {
      route: `/certified/stage-${stage.id}`,
      kind: 'certificate',
      title: ctx.pageTitle(`${stage.title} certificate (stage ${stage.id} of ${core.length})`),
      description: `A certificate of completion for stage ${stage.id} of Quantum from Scratch, a free quantum computing course: ${lessons} lessons and ${tests} phase test${tests === 1 ? '' : 's'}. ${stage.promise}`,
      html: ctx.staticPage({ title: `Stage ${stage.id} certificate: ${stage.title}`, body }),
      data: { stage: stage.id, stageTitle: stage.title, stages: core.length },
      lastmod,
      priority: 0.3,
    };
  });

  const phases = PHASE_LESSON_COUNTS.length;
  return [...stagePages, {
    route: '/certified/course',
    kind: 'certificate',
    title: ctx.pageTitle('Course certificate'),
    description: `A certificate of completion for the whole of Quantum from Scratch, a free quantum computing course: ${TOTAL_LESSONS} lessons and ${phases} phase tests, from complex numbers to Shor's algorithm and error correction.`,
    html: ctx.staticPage({
      title: 'Quantum from Scratch course certificate',
      body: `<p>For finishing every lesson and every phase test of the course.</p>
<ul><li>${TOTAL_LESSONS} lessons across ${phases} phases</li><li>${phases} phase tests (passed with 80% or better)</li></ul>
${cta}`,
    }),
    data: { course: true },
    lastmod,
    priority: 0.3,
  }];
}
