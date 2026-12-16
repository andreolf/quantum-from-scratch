// "Become a quantum engineer" at /engineer: the full text of the app's page
// (site/src/data/engineer.js), without the reader's own progress meters.
import path from 'node:path';
import { CORE_PHASES, ROLES, ENGINEER_TEXT as T, roleJobs, openRolesText } from '../../../src/data/engineer.js';
import { firstLessonOf } from '../../../src/course.js';

export default async function pages(ctx) {
  const { esc, link, PHASE_NAMES } = ctx;
  const jobs = ctx.readJson(path.join(ctx.siteDir, 'public', 'jobs.json'));
  const openRoles = (id, word) => {
    if (!jobs || !Array.isArray(jobs.jobs)) return openRolesText(null, word);
    return openRolesText(jobs.jobs.filter((j) => j.path === id).length, word);
  };
  const phaseLink = (p) => `<li><a href="${link(`/learn/${firstLessonOf(p)}`)}">Phase ${p}: ${esc(PHASE_NAMES[p])}</a>${p === 16 ? ' <span class="eng-optional">optional</span>' : ''}</li>`;

  const body = `<section class="eng-core" aria-labelledby="eng-core-h">
<h2 id="eng-core-h">${esc(T.coreTitle)}</h2>
<p>${esc(T.core)}</p>
<ul class="eng-phases">${CORE_PHASES.map(phaseLink).join('')}</ul>
<a href="${link('/course')}" class="btn btn-small">See all phases</a>
</section>
<div class="eng-roles">
${ROLES.map((r) => `<section class="eng-role" id="role-${r.id}" aria-labelledby="role-${r.id}-h">
<h2 id="role-${r.id}-h">${esc(r.title)}</h2>
<h3>${esc(T.does)}</h3>
<p>${esc(r.does)}</p>
<h3>${esc(T.asks)}</h3>
<p>${esc(r.asks)}</p>
<h3>${esc(T.reach)}</h3>
<p>${esc(r.reach)}</p>
<h3>${esc(T.phases)}</h3>
<ul class="eng-phases">${r.phases.map(phaseLink).join('')}</ul>
<p class="eng-lessons">Start with: ${r.lessons.map(([id, t]) => `<a href="${link(`/learn/${id}`)}">${esc(t)}</a>`).join(', ')}</p>
<p class="eng-jobs-row">${roleJobs(r).map(([p, word]) => `<a href="#/jobs/${p}" class="btn btn-small eng-jobs">${openRoles(p, word)}</a>`).join(' ')}</p>
</section>`).join('\n')}
</div>
<section class="eng-show" aria-labelledby="eng-show-h">
<h2 id="eng-show-h">${esc(T.showTitle)}</h2>
<ul>
${T.show.map((li) => `<li>${li}</li>`).join('\n')}
</ul>
</section>
<p class="eng-note">${T.note}</p>`;

  return [{
    route: '/engineer',
    kind: 'engineer',
    title: ctx.pageTitle('How to become a quantum engineer: roles and what they ask for'),
    label: 'Become a quantum engineer',
    description: 'Five kinds of quantum computing job, what each one does, what employers usually ask for, and which parts of this free course prepare you for it.',
    html: `<div class="engineer-page">${ctx.staticPage({ title: T.title, lede: esc(T.lede), body })}</div>`,
    data: { roles: ROLES },
    lastmod: ctx.lastmod(['site/src/data/engineer.js', 'site/src/views/engineer.js']),
    priority: 0.8,
  }];
}
