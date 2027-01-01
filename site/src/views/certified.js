// The public page a shared certificate link opens: /certified/stage-1/?name=…&code=…
// It checks the code against the name, shows the certificate, and invites the
// visitor to start the course. Without a name it describes the certificate.
import { stageCode, generateVerificationCode } from '../certificate.js';
import { CORE_STAGES, stageById, stageStatus, timeLabel } from '../stages.js';
import { TOTAL_LESSONS, PHASE_LESSON_COUNTS, LEGACY_MAX_LESSONS } from '../course.js';
import { logEvent } from '../events.js';

const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');

function params() {
  // On a static page the query sits before the hash; inside the app it may follow the route.
  const fromHash = location.hash.includes('?') ? new URLSearchParams(location.hash.slice(location.hash.indexOf('?') + 1)) : new URLSearchParams();
  const fromSearch = new URLSearchParams(location.search);
  return (key) => fromHash.get(key) ?? fromSearch.get(key);
}

export async function renderCertified(container, slug) {
  const clean = String(slug || '').split('?')[0];
  const stage = /^stage-\d$/.test(clean) ? stageById(clean.slice(6)) : null;
  const course = clean === 'course';
  if (!stage && !course) {
    container.innerHTML = `
      <div class="wrap page-wrap">
        <h1>No such certificate</h1>
        <p>The course has seven stages, each with its own certificate, and one for the whole course.</p>
        <a href="#/course" class="btn btn-primary">See the course</a>
      </div>`;
    return;
  }

  const get = params();
  const name = (get('name') || '').trim();
  const code = get('code') || '';
  let valid = false;
  if (name && code && name.length <= 100) {
    if (stage) {
      valid = (await stageCode(name, stage.id)) === code;
    } else {
      const completed = get('completed') || '';
      const points = get('points') || '';
      valid = /^\d+$/.test(completed) && /^\d+$/.test(points)
        && Number(completed) >= TOTAL_LESSONS && Number(completed) <= LEGACY_MAX_LESSONS
        && (await generateVerificationCode(name, completed, points)) === code;
    }
  }

  const st = stage ? stageStatus(stage, {}) : null;
  const what = stage ? stage.title : 'Quantum from Scratch';
  const sub = stage
    ? `Quantum from Scratch, stage ${stage.id} of ${CORE_STAGES.length}`
    : `Complete course (phases 0 to ${PHASE_LESSON_COUNTS.length - 1})`;
  const facts = stage
    ? `<li>${st.lessonsTotal} lessons</li><li>${st.testsTotal} phase test${st.testsTotal === 1 ? '' : 's'} (passed with ≥80%)</li>`
    : `<li>${TOTAL_LESSONS} lessons across ${PHASE_LESSON_COUNTS.length} phases</li><li>${PHASE_LESSON_COUNTS.length} phase tests (passed with ≥80%)</li>`;
  const first = stageStatus(CORE_STAGES[0], {});
  const tried = !!(name || code);

  const card = valid ? `
      <div class="certificate certificate-shared" data-testid="certified-card">
        <div class="cert-border"><div class="cert-content">
          <h1>${stage ? 'Stage Certificate' : 'Certificate of Completion'}</h1>
          <div class="cert-learner">${esc(name)}</div>
          <div class="cert-title">${esc(what)}</div>
          <div class="cert-subtitle">${esc(sub)}</div>
          <div class="cert-body"><p>This certifies that ${esc(name)} has completed:</p><ul>${facts}</ul></div>
          <div class="cert-code">Verification code: <strong>${esc(code)}</strong></div>
          <div class="cert-footer"><p>Francesco Andreoli</p><p class="cert-link">quantumfromscratch.com</p></div>
        </div></div>
        <div class="cert-storage-info"><p><small>The code matches the name in this link, so the link was not edited. It is a free certificate of completion, not an accredited qualification, and it does not prove who did the work.</small></p></div>
      </div>` : `
      <div class="wrap page-wrap certified-plain">
        <h1>${stage ? `Stage ${stage.id} certificate: ${esc(stage.title)}` : 'Quantum from Scratch course certificate'}</h1>
        ${tried ? '<p class="verify-error" data-testid="certified-bad">This link does not check out: the code does not match the name. It may have been edited.</p>' : ''}
        <p>${stage ? esc(stage.promise) : 'For finishing every lesson and every phase test of the course.'}</p>
        <ul>${facts}</ul>
      </div>`;

  container.innerHTML = `
    ${card}
    <div class="wrap certified-cta" data-testid="certified-cta">
      <h2>${valid ? 'Want one too?' : 'Earn it yourself'}</h2>
      <p>Quantum from Scratch is a free quantum computing course with no signup. There are seven stages, each with its own certificate, and the first takes ${timeLabel(first.minutes)}.</p>
      <p><a href="#/learn/p00-l01" class="btn btn-primary" data-testid="certified-start">Start lesson 1</a> <a href="#/course" class="btn btn-quiet">See the course</a></p>
    </div>`;

  logEvent('Shared certificate viewed', { certificate: stage ? `stage ${stage.id}` : 'course', valid });
  container.querySelector('[data-testid="certified-start"]').addEventListener('click', () => {
    logEvent('Shared certificate start clicked', { certificate: stage ? `stage ${stage.id}` : 'course' });
  });
}
