// The quantum jobs board: /jobs (every open role) and one page per kind of
// role at /jobs/<path>. The list is site/public/jobs.json, refreshed by
// scripts/build-jobs.mjs; the wording is the app's (site/src/data/jobs.js).
import path from 'node:path';
import { JOB_PATHS, JOBS_ABOUT, JOBS_ABOUT_TITLE, fmtDate, jobsLede } from '../../../src/data/jobs.js';

const PATH_LABEL = Object.fromEntries(JOB_PATHS);
// How each kind reads in a title and a sentence.
const kindOf = (id) => (id === 'business' ? 'everything else' : `${PATH_LABEL[id].toLowerCase()} roles`);

export default async function pages(ctx) {
  const { esc, link } = ctx;
  const data = ctx.readJson(path.join(ctx.siteDir, 'public', 'jobs.json'));
  if (!data || !Array.isArray(data.jobs) || !Array.isArray(data.companies)) return [];
  const updated = /^\d{4}-\d{2}-\d{2}$/.test(data.updated || '') ? data.updated : undefined;
  const builds = new Map(data.companies.map((c) => [c.name, c.builds]));
  const countOf = (id) => data.jobs.filter((j) => j.path === id).length;
  const roles = (n) => (n === 1 ? '1 role' : `${n} roles`);

  const chips = (current) => `<nav class="jobs-chips" aria-label="Kind of role">
<a class="jobs-chip${current ? '' : ' active'}" href="${link('/jobs')}"${current ? '' : ' aria-current="page"'}>All <span>${data.jobs.length}</span></a>
${JOB_PATHS.map(([id, label]) => `<a class="jobs-chip${current === id ? ' active' : ''}" href="${link(`/jobs/${id}`)}"${current === id ? ' aria-current="page"' : ''}>${esc(label)} <span>${countOf(id)}</span></a>`).join('\n')}
</nav>`;

  const row = (j) => `<li class="jobs-row">
<a class="jobs-title" href="${esc(j.url)}" target="_blank" rel="noopener">${esc(j.title)}</a>
<span class="jobs-meta"><strong>${esc(j.company)}</strong> · ${esc(j.location)}${j.remote && !/remote/i.test(j.location || '') ? ' · Remote' : ''}</span>
<span class="jobs-side"><span class="jobs-tag">${esc(PATH_LABEL[j.path] || '')}</span>${j.date && fmtDate(j.date) ? `<time datetime="${esc(j.date)}">${fmtDate(j.date)}</time>` : ''}</span>
</li>`;

  const companiesHtml = (jobs) => {
    const counts = new Map();
    for (const j of jobs) counts.set(j.company, (counts.get(j.company) || 0) + 1);
    const list = data.companies.filter((c) => counts.has(c.name));
    return `<section class="jobs-companies" aria-labelledby="jobs-companies-h">
<h2 id="jobs-companies-h">Companies on this list</h2>
<ul>
${list.map((c) => `<li><strong>${esc(c.name)}</strong>: ${esc(c.builds)}, ${roles(counts.get(c.name))}</li>`).join('\n')}
</ul>
</section>`;
  };

  const about = `<section class="jobs-about" aria-labelledby="jobs-about-h">
<h2 id="jobs-about-h">${esc(JOBS_ABOUT_TITLE)}</h2>
<ul>
${JOBS_ABOUT.map((li) => `<li>${li}</li>`).join('\n')}
</ul>
</section>`;

  const page = (id) => {
    const jobs = id ? data.jobs.filter((j) => j.path === id) : data.jobs;
    const companies = data.companies.filter((c) => jobs.some((j) => j.company === c.name));
    const when = updated ? fmtDate(updated) : '';
    const n = jobs.length;
    const what = id === 'business'
      ? `open role${n === 1 ? '' : 's'} outside software, hardware, research and security`
      : `open ${PATH_LABEL[id || 'software'].toLowerCase()} role${n === 1 ? '' : 's'}`;
    const at = `${companies.length} quantum computing ${companies.length === 1 ? 'company' : 'companies'}`;
    const lede = id
      ? `${n} ${what} at ${at}, taken from each company's own careers page.${when ? ` Last updated ${when}.` : ''}`
      : jobsLede(data);
    const body = `<div class="jobs-filters">${chips(id)}</div>
<p class="jobs-count">${roles(jobs.length)}</p>
<ul class="jobs-list">
${jobs.map(row).join('\n')}
</ul>
${companiesHtml(jobs)}
${about}`;
    return {
      route: id ? `/jobs/${id}` : '/jobs',
      kind: id ? 'jobs-path' : 'jobs',
      title: ctx.pageTitle(id ? `Quantum computing jobs: ${kindOf(id)}` : `Quantum computing jobs: open roles at ${data.companies.length} companies`),
      label: id ? undefined : 'Quantum computing jobs',
      description: id
        ? `${n} ${what} at ${at}, each linking to the company's own application page.`
        : `${n} open roles at ${at}, sorted by kind, each linking to the company's own application page.`,
      html: `<div class="jobs-page">${ctx.staticPage({
        title: id ? `Quantum jobs: ${kindOf(id)}` : 'Quantum jobs',
        crumbs: id ? [{ label: 'Quantum jobs', route: '/jobs' }, { label: PATH_LABEL[id] }] : undefined,
        lede: esc(lede),
        body,
      })}</div>`,
      data: { ...(id ? { path: id } : {}), jobs, companies, updated: data.updated },
      lastmod: updated,
      priority: id ? 0.6 : 0.8,
    };
  };

  return [page(), ...JOB_PATHS.map(([id]) => page(id))];
}
