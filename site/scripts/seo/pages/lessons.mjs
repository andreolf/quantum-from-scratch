// One static page per lesson at /learn/<id>: the Beginner text, the Advanced
// text, the Go deeper text and the quiz with its answers, all readable
// without JavaScript. The two test-outs (p01-l01, p02-l01) are not lessons
// in the app, so they get no page.

const LAB = /<div[^>]*\bid="[a-z0-9-]+-lab"/;

function quizHtml(ctx, questions) {
  return `<ol class="prerender-quiz">${questions.map((q) => {
    const options = (q.options || []).map((o) => `<li>${ctx.renderInline(String(o))}</li>`).join('');
    const answer = q.options && q.options[q.correct] != null ? ctx.renderInline(String(q.options[q.correct])) : '';
    return `<li>
<p>${ctx.renderInline(q.question || '')}</p>
${options ? `<ul>${options}</ul>` : ''}
<p class="prerender-answer"><strong>Answer:</strong> ${answer}${q.explanation ? `<br>${ctx.renderInline(q.explanation)}` : ''}</p>
</li>`;
  }).join('\n')}</ol>`;
}

function lessonHtml(ctx, lesson, titles) {
  const { esc, link, renderMarkdown, stripLabs, demoteHeadings } = ctx;
  const text = (md) => demoteHeadings(renderMarkdown(stripLabs(md)));
  const beginner = (lesson.like5 || '').trim();
  const advanced = (lesson.standard || lesson.deeper || '').trim();
  const deeper = lesson.standard ? stripLabs(lesson.deeper).trim() : '';
  const hasLab = [lesson.like5, lesson.standard, lesson.deeper].some((s) => LAB.test(s || ''));
  const beginnerQuiz = Array.isArray(lesson.beginnerQuiz) ? lesson.beginnerQuiz : [];
  const quiz = Array.isArray(lesson.quiz) ? lesson.quiz : [];

  const sections = [];
  if (hasLab) sections.push('<p class="prerender-note">This lesson has an interactive lab. It loads when JavaScript is switched on.</p>');
  if (beginner) sections.push(`<h2>Beginner</h2>\n${text(beginner)}`);
  if (advanced) sections.push(`<h2>Advanced</h2>\n${text(advanced)}`);
  if (deeper) sections.push(`<h2>Go deeper</h2>\n${text(deeper)}`);
  if (beginnerQuiz.length || quiz.length) {
    sections.push(`<h2>Quiz</h2>
${beginnerQuiz.length ? `<h3>Beginner questions</h3>\n${quizHtml(ctx, beginnerQuiz)}` : ''}
${quiz.length ? `${beginnerQuiz.length ? '<h3>Advanced questions</h3>\n' : ''}${quizHtml(ctx, quiz)}` : ''}`);
  }

  const prev = lesson.prevId ? `<a href="${link(`/learn/${lesson.prevId}`)}" class="btn btn-quiet" rel="prev">← Previous: ${esc(titles.get(lesson.prevId))}</a>` : '<span></span>';
  const next = lesson.nextId ? `<a href="${link(`/learn/${lesson.nextId}`)}" class="btn btn-primary" rel="next">Next: ${esc(titles.get(lesson.nextId))} →</a>` : '<span></span>';

  return `<article class="lesson prerender-lesson">
<div class="lesson-head"><div class="wrap">
${ctx.breadcrumbs([
    { label: 'Course', route: '/course' },
    { label: `Phase ${lesson.phase}: ${lesson.phaseName}`, route: `/course#phase-${lesson.phase}` },
    { label: lesson.title },
  ])}
<h1>${esc(lesson.title)}</h1>
</div></div>
<div class="wrap"><div class="lesson-body-wrapper">
<div class="lesson-body">
${sections.join('\n')}
</div>
<nav class="lesson-nav" aria-label="Lessons">${prev}${next}</nav>
<p class="prerender-more"><a href="${link('/course')}">All phases and lessons</a></p>
</div></div>
</article>`;
}

export default async function pages(ctx) {
  const titles = new Map(ctx.lessons.map((l) => [l.id, l.title]));
  return ctx.lessons.map((lesson) => ({
    route: lesson.route,
    kind: 'lesson',
    title: ctx.pageTitle(lesson.title),
    description: ctx.stripToText(lesson.like5 || lesson.standard || lesson.deeper || lesson.title, 155),
    html: lessonHtml(ctx, lesson, titles),
    data: lesson,
    lastmod: ctx.lastmod(`lessons/${lesson.id}.md`),
    priority: 0.7,
  }));
}
