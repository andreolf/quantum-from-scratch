// Quantum jobs board. The list comes from public/jobs.json, which
// scripts/build-jobs.mjs refreshes from each company's own careers feed.
export const JOB_PATHS = [
  ['software', 'Software'],
  ['hardware', 'Hardware'],
  ['research', 'Research'],
  ['security', 'Security'],
  ['business', 'Everything else'],
];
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

function fmtDate(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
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
  const state = { path: PATH_LABEL[initialPath] ? initialPath : 'all', company: '', q: '', remote: false, shown: PAGE };
  const countOf = (p) => data.jobs.filter((j) => j.path === p).length;

  container.innerHTML = `
    <div class="wrap page-wrap jobs-page">
      <h1>Quantum jobs</h1>
      <p class="lede course-intro">${data.jobs.length} open roles at ${data.companies.length} quantum computing companies, taken from each company's own careers page. Last updated ${fmtDate(data.updated)}.</p>

      <div class="jobs-filters">
        <div class="jobs-chips" role="group" aria-label="Kind of role">
          <button type="button" class="jobs-chip" data-path="all">All <span>${data.jobs.length}</span></button>
          ${JOB_PATHS.map(([id, label]) => `<button type="button" class="jobs-chip" data-path="${id}">${label} <span>${countOf(id)}</span></button>`).join('')}
        </div>
        <div class="jobs-controls">
          <label class="jobs-field"><span>Search</span><input type="search" id="jobs-q" placeholder="Title or place" autocomplete="off"></label>
          <label class="jobs-field"><span>Company</span>
            <select id="jobs-company">
              <option value="">All companies</option>
              ${data.companies.map((c) => `<option value="${esc(c.name)}">${esc(c.name)} (${c.count})</option>`).join('')}
            </select>
          </label>
          <label class="jobs-check"><input type="checkbox" id="jobs-remote"> Remote only</label>
        </div>
      </div>

      <p class="jobs-count" id="jobs-count" role="status" aria-live="polite"></p>
      <ul class="jobs-list" id="jobs-list" data-testid="jobs-list"></ul>
      <button type="button" class="btn btn-small jobs-more" id="jobs-more" hidden>Show more</button>

      <section class="jobs-about" aria-labelledby="jobs-about-h">
        <h2 id="jobs-about-h">About this list</h2>
        <ul>
          <li>Every link goes to the company's own application page. We are not connected to these companies and take no part in hiring.</li>
          <li>Roles are sorted into kinds by their title alone, so some will be in the wrong group.</li>
          <li>It covers companies that publish their openings in a form we can read. Large employers such as IBM, Google and Quantinuum run their own careers sites and are not included, and most post-quantum security jobs are at banks, cloud providers and security firms, not at the companies here.</li>
          <li>Not sure which kind fits you? <a href="#/engineer">Become a quantum engineer</a> explains each one and the lessons that prepare for it.</li>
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
      && (!state.remote || j.remote)
      && (!q || `${j.title} ${j.location} ${j.company}`.toLowerCase().includes(q)));
  };

  const draw = () => {
    const rows = matches();
    container.querySelectorAll('.jobs-chip').forEach((b) => {
      const on = b.dataset.path === state.path;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    count.textContent = rows.length === 1 ? '1 role' : `${rows.length} roles`;
    list.innerHTML = rows.length ? rows.slice(0, state.shown).map((j) => `
      <li class="jobs-row" data-testid="job-row">
        <a class="jobs-title" href="${esc(j.url)}" target="_blank" rel="noopener">${esc(j.title)}</a>
        <span class="jobs-meta"><strong>${esc(j.company)}</strong> · ${esc(j.location)}${j.remote && !/remote/i.test(j.location) ? ' · Remote' : ''}</span>
        <span class="jobs-side"><span class="jobs-tag">${PATH_LABEL[j.path]}</span>${j.date ? `<time datetime="${j.date}">${fmtDate(j.date)}</time>` : ''}</span>
      </li>`).join('') : '<li class="jobs-empty">Nothing matches. Try a different search or kind of role.</li>';
    more.hidden = rows.length <= state.shown;
    if (!more.hidden) more.textContent = `Show more (${rows.length - state.shown} left)`;
  };

  container.querySelectorAll('.jobs-chip').forEach((b) => b.addEventListener('click', () => {
    state.path = b.dataset.path; state.shown = PAGE; draw();
    history.replaceState(history.state, '', state.path === 'all' ? '#/jobs' : `#/jobs/${state.path}`);
  }));
  $('#jobs-q').addEventListener('input', (e) => { state.q = e.target.value; state.shown = PAGE; draw(); });
  $('#jobs-company').addEventListener('change', (e) => { state.company = e.target.value; state.shown = PAGE; draw(); });
  $('#jobs-remote').addEventListener('change', (e) => { state.remote = e.target.checked; state.shown = PAGE; draw(); });
  more.addEventListener('click', () => { state.shown += PAGE; draw(); });
  draw();
}
