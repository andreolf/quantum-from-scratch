// Quantum jobs board. The list comes from public/jobs.json, which
// scripts/build-jobs.mjs refreshes from each company's own careers feed.
import { JOB_LEVELS, JOB_PATHS, JOB_QUANTUM, JOBS_ABOUT, JOBS_ABOUT_TITLE, jobsLede, jobsCourseHtml } from '../data/jobs.js';
import { logEvent } from '../events.js';
import { jobPageBody, jobRowHtml, slugOf } from '../data/job-page.js';
import { pinSponsored } from '../data/sponsored.js';

export { JOB_PATHS };
const PATH_LABEL = Object.fromEntries(JOB_PATHS);
const PAGE = 60;

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let cache = null;
export async function loadJobs() {
  if (!cache) {
    const r = await fetch(`${import.meta.env.BASE_URL}jobs.json`);
    if (!r.ok) throw new Error(`jobs.json ${r.status}`);
    cache = await r.json();
  }
  return cache;
}

// The page of one job: #/jobs/j/<id>.
export async function renderJob(container, id) {
  container.innerHTML = '<div class="wrap page-wrap jobs-page job-page"><p class="lede course-intro">Loading the role…</p></div>';
  let data;
  try { data = await loadJobs(); } catch { data = null; }
  const job = data && data.jobs.find((j) => j.id === id);
  if (!job) {
    container.innerHTML = `<div class="wrap page-wrap jobs-page job-page"><h1>This role is no longer listed</h1><p class="lede course-intro">${data ? 'The company has closed it or filled it.' : 'The list could not be loaded. Try again in a moment.'}</p><p><a class="btn btn-primary" href="#/jobs">See all open roles</a></p></div>`;
    return;
  }
  let detail = null;
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}jobs-detail/${encodeURIComponent(job.id)}.json`);
    if (r.ok) detail = await r.json();
  } catch { /* the facts and the apply link still show */ }
  const builds = (data.companies.find((c) => c.name === job.company) || {}).builds;
  container.innerHTML = `<div class="wrap page-wrap jobs-page job-page">
    <nav class="job-crumbs" aria-label="Breadcrumb"><a href="#/jobs">Quantum jobs</a> <span aria-hidden="true">›</span> <a href="#/jobs/${esc(job.path)}">${esc(PATH_LABEL[job.path])}</a></nav>
    <h1 tabindex="-1">${esc(job.title)}</h1>
    ${jobPageBody({ job, detail, builds, jobs: data.jobs, updated: data.updated })}
  </div>`;
}

export async function renderJobs(container, initialPath) {
  container.innerHTML = '<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">Loading the list…</p></div>';
  let data;
  try {
    data = await loadJobs();
  } catch {
    container.innerHTML = '<div class="wrap page-wrap jobs-page"><h1>Quantum jobs</h1><p class="lede course-intro">The list could not be loaded. Try again in a moment.</p></div>';
    return;
  }
  const state = { path: PATH_LABEL[initialPath] ? initialPath : 'all', company: '', country: '', level: '', quantum: '', q: '', remote: false, shown: PAGE };
  const tally = (values) => { const c = new Map(); for (const v of values) c.set(v, (c.get(v) || 0) + 1); return [...c].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };
  const countries = tally(data.jobs.flatMap((j) => j.countries || []));
  const has = (key, id) => data.jobs.filter((j) => j[key] === id).length;
  const countOf = (p) => data.jobs.filter((j) => j.path === p).length;

  container.innerHTML = `
    <div class="wrap page-wrap jobs-page">
      <h1>Quantum jobs</h1>
      <p class="lede course-intro">${jobsLede(data)}</p>

      ${jobsCourseHtml()}

      <p class="jobs-hire" data-testid="jobs-hire">Hiring? <a href="#/hire">Add a job</a>, <a href="#/hire/company">add a company</a> or <a href="#/hire/sponsor">sponsor a role</a>.</p>

      <div class="jobs-filters">
        <div class="jobs-chips" role="group" aria-label="Kind of role">
          <button type="button" class="jobs-chip" data-path="all">All <span>${data.jobs.length}</span></button>
          ${JOB_PATHS.map(([id, label]) => `<button type="button" class="jobs-chip" data-path="${id}">${label} <span>${countOf(id)}</span></button>`).join('')}
        </div>
        <div class="jobs-controls">
          <label class="jobs-field"><span>Search</span><input type="search" id="jobs-q" placeholder="Title, company or place" autocomplete="off"></label>
          <label class="jobs-field"><span>Company</span>
            <select id="jobs-company">
              <option value="">All companies</option>
              ${data.companies.map((c) => `<option value="${esc(c.name)}">${esc(c.name)} (${c.count})</option>`).join('')}
            </select>
          </label>
          <label class="jobs-field"><span>Country</span>
            <select id="jobs-country">
              <option value="">Anywhere</option>
              ${countries.map(([name, n]) => `<option value="${esc(name)}">${esc(name)} (${n})</option>`).join('')}
            </select>
          </label>
          <label class="jobs-field"><span>Level</span>
            <select id="jobs-level">
              <option value="">Any level</option>
              ${JOB_LEVELS.filter(([id]) => has('level', id)).map(([id, label]) => `<option value="${id}">${label} (${has('level', id)})</option>`).join('')}
            </select>
          </label>
          <label class="jobs-field"><span>Quantum knowledge</span>
            <select id="jobs-quantum">
              <option value="">Any</option>
              ${JOB_QUANTUM.filter(([id]) => has('quantum', id)).map(([id, label]) => `<option value="${id}">${label} (${has('quantum', id)})</option>`).join('')}
            </select>
          </label>
          <label class="jobs-check"><input type="checkbox" id="jobs-remote"><span>Remote only</span></label>
          <button type="button" class="jobs-clear" id="jobs-clear" hidden>Clear filters</button>
        </div>
      </div>

      <p class="jobs-count" id="jobs-count" role="status" aria-live="polite"></p>
      <ul class="jobs-list" id="jobs-list" data-testid="jobs-list"></ul>
      <button type="button" class="btn btn-small jobs-more" id="jobs-more" hidden>Show more</button>

      <section class="jobs-about" aria-labelledby="jobs-about-h">
        <h2 id="jobs-about-h">${JOBS_ABOUT_TITLE}</h2>
        <ul>
          ${JOBS_ABOUT.map((li) => `<li>${li}</li>`).join('\n          ')}
        </ul>
      </section>
    </div>
  `;

  const $ = (sel) => container.querySelector(sel);
  const list = $('#jobs-list'); const count = $('#jobs-count'); const more = $('#jobs-more');

  const matches = () => {
    const q = state.q.trim().toLowerCase();
    return data.jobs.filter((j) => (state.path === 'all' || j.path === state.path)
      && (!state.company || j.company === state.company)
      && (!state.country || (j.countries || []).includes(state.country))
      && (!state.level || j.level === state.level)
      && (!state.quantum || j.quantum === state.quantum)
      && (!state.remote || j.remote)
      && (!q || `${j.title} ${j.location} ${j.company}`.toLowerCase().includes(q)));
  };

  const draw = () => {
    const rows = pinSponsored(matches()); // paid roles first, among the roles that match
    container.querySelectorAll('.jobs-chip').forEach((b) => {
      const on = b.dataset.path === state.path;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    count.textContent = rows.length === 1 ? '1 role' : `${rows.length} roles`;
    list.innerHTML = rows.length ? rows.slice(0, state.shown).map((j) => jobRowHtml(j, { testid: true })).join('') : '<li class="jobs-empty">Nothing matches. Try fewer filters or a different search.</li>';
    $('#jobs-clear').hidden = !(state.company || state.country || state.level || state.quantum || state.q || state.remote);
    more.hidden = rows.length <= state.shown;
    if (!more.hidden) more.textContent = `Show more (${rows.length - state.shown} left)`;
  };

  container.querySelectorAll('.jobs-chip').forEach((b) => b.addEventListener('click', () => {
    state.path = b.dataset.path; state.shown = PAGE; draw();
    logEvent('Jobs filtered', { filter: 'kind', value: state.path });
    history.replaceState(history.state, '', state.path === 'all' ? '#/jobs' : `#/jobs/${state.path}`);
  }));
  // The search box is counted once per visit to the list, and never with what was typed.
  let searched = false;
  $('#jobs-q').addEventListener('input', (e) => {
    state.q = e.target.value; state.shown = PAGE; draw();
    if (!searched && state.q.trim()) { searched = true; logEvent('Jobs filtered', { filter: 'search' }); }
  });
  for (const key of ['company', 'country', 'level', 'quantum']) $(`#jobs-${key}`).addEventListener('change', (e) => {
    state[key] = e.target.value; state.shown = PAGE; draw();
    if (state[key]) logEvent('Jobs filtered', { filter: key, value: key === 'company' ? slugOf(state[key]) : state[key].toLowerCase() });
  });
  $('#jobs-clear').addEventListener('click', () => {
    Object.assign(state, { company: '', country: '', level: '', quantum: '', q: '', remote: false, shown: PAGE });
    for (const id of ['q', 'company', 'country', 'level', 'quantum']) $(`#jobs-${id}`).value = '';
    $('#jobs-remote').checked = false; draw();
  });
  $('#jobs-remote').addEventListener('change', (e) => {
    state.remote = e.target.checked; state.shown = PAGE; draw();
    if (state.remote) logEvent('Jobs filtered', { filter: 'remote' });
  });
  more.addEventListener('click', () => { state.shown += PAGE; draw(); });
  draw();
}

// A click on "Apply" is the one thing the board exists for. The link carries
// short labels only (role id, company, kind, level), nothing about the reader.
// One listener on the document covers the app's page and the static one.
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    // A click from the board into the course: which link, from which page.
    const c = e.target.closest && e.target.closest('a.jobs-course-link');
    if (c) { logEvent('Jobs course link clicked', { to: c.dataset.to, from: c.dataset.from }); return; }
    const a = e.target.closest && e.target.closest('a.job-apply');
    if (!a) return;
    const d = a.dataset;
    logEvent('Job apply clicked', { job: d.job, company: d.company, path: d.path, level: d.level, quantum: d.quantum, ...(d.sponsored ? { sponsored: true } : {}) });
  });
}
