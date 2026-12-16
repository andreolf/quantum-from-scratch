// "Become a quantum engineer": the roles that exist, what each one asks for,
// and which phases of the course prepare for it. The claims about what
// employers ask for follow lesson p15-l05 and are deliberately modest.
import { store } from '../store.js';
import { phaseLessonIds, firstLessonOf, PHASE_NAMES } from '../course.js';
import { loadJobs } from './jobs.js';
import { CORE_PHASES, ROLES, ENGINEER_TEXT as T, roleJobs, openRolesText } from '../data/engineer.js';

function progressOf(phases) {
  const done = store.get('completedLessons') || {};
  const ids = phases.flatMap((p) => phaseLessonIds(p));
  return { total: ids.length, done: ids.filter((id) => done[id]).length };
}

function meter(phases, label) {
  const { total, done } = progressOf(phases);
  const pct = total ? Math.round((done / total) * 100) : 0;
  return `
    <div class="eng-meter" data-testid="eng-meter">
      <div class="eng-meter-row"><span>${label}</span><span>${done} of ${total} lessons</span></div>
      <div class="eng-meter-track" role="img" aria-label="${done} of ${total} lessons done"><div class="eng-meter-fill" style="width:${pct}%"></div></div>
    </div>`;
}

const phaseLink = (p) => `<li><a href="#/learn/${firstLessonOf(p)}">Phase ${p}: ${PHASE_NAMES[p]}</a>${p === 16 ? ' <span class="eng-optional">optional</span>' : ''}</li>`;

export function renderEngineer(container) {
  container.innerHTML = `
    <div class="wrap page-wrap engineer-page">
      <h1>${T.title}</h1>
      <p class="lede course-intro">${T.lede}</p>

      <section class="eng-core" aria-labelledby="eng-core-h">
        <h2 id="eng-core-h">${T.coreTitle}</h2>
        <p>${T.core}</p>
        ${meter(CORE_PHASES, 'Your progress on the core')}
        <a href="#/course" class="btn btn-small">See all phases</a>
      </section>

      <div class="eng-roles">
        ${ROLES.map((r) => `
          <section class="eng-role" id="role-${r.id}" data-testid="eng-role" aria-labelledby="role-${r.id}-h">
            <h2 id="role-${r.id}-h">${r.title}</h2>
            <h3>${T.does}</h3>
            <p>${r.does}</p>
            <h3>${T.asks}</h3>
            <p>${r.asks}</p>
            <h3>${T.reach}</h3>
            <p>${r.reach}</p>
            <h3>${T.phases}</h3>
            <ul class="eng-phases">${r.phases.map(phaseLink).join('')}</ul>
            <p class="eng-lessons">Start with: ${r.lessons.map(([id, t]) => `<a href="#/learn/${id}">${t}</a>`).join(', ')}</p>
            ${meter(r.phases, 'Your progress on these phases')}
            <p class="eng-jobs-row">${roleJobs(r).map(([p, word]) => `<a href="#/jobs/${p}" class="btn btn-small eng-jobs" data-jobs-path="${p}" data-jobs-word="${word}">${openRolesText(null, word)}</a>`).join(' ')}</p>
          </section>`).join('')}
      </div>

      <section class="eng-show" aria-labelledby="eng-show-h">
        <h2 id="eng-show-h">${T.showTitle}</h2>
        <ul>
          ${T.show.map((li) => `<li>${li}</li>`).join('\n          ')}
        </ul>
      </section>

      <p class="eng-note">${T.note}</p>
    </div>
  `;
  // Fill in how many openings each path has right now; the links work without it.
  loadJobs().then((data) => {
    container.querySelectorAll('[data-jobs-path]').forEach((a) => {
      const n = data.jobs.filter((j) => j.path === a.dataset.jobsPath).length;
      a.textContent = openRolesText(n, a.dataset.jobsWord);
    });
  }).catch(() => {});
}
