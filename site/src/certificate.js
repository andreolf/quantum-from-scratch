import { feedbackHtml, wireFeedback } from './feedback.js';
import { store } from './store.js';
import { TOTAL_LESSONS, allLessonIds } from './course.js';
import { CORE_STAGES, stageById, stageStatus, leftLabel, timeLabel } from './stages.js';
import { logEvent } from './events.js';

const escapeText = (text) => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

// A stage certificate's code depends only on the name and the stage, so a
// shared link can be checked without any stored data.
export const stageCode = (name, stageId) => generateVerificationCode(name, `stage-${stageId}`, 'qfs');

export async function generateVerificationCode(name, completed, points) {
  const data = `${name}|${completed}|${points}`;
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);
  const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  
  // Convert first 12 hex chars to base32-like code
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    const val = parseInt(hashHex.substr(i * 2, 2), 16);
    code += chars[val % chars.length];
    if ((i + 1) % 4 === 0 && i < 11) code += '-';
  }
  return code;
}

export function canUnlockCertificate() {
  const { completed } = store.getProgress();
  const tests = store.get('phaseTests') || {};
  
  // Count passed tests: only phases 00-15
  const phaseTestsPassed = Object.entries(tests)
    .filter(([id, t]) => id.startsWith('phase-') && t.passed)
    .length;
  
  const totalLessonsRequired = TOTAL_LESSONS;
  
  // Require all lessons + all 16 phase tests (00-15)
  return completed >= totalLessonsRequired && 
         phaseTestsPassed >= 16;
}

export function getCertificate() {
  const certs = store.get('certificates') || [];
  if (certs.length > 0) return certs[0];
  
  if (!canUnlockCertificate()) return null;
  
  // Certificate needs learner name - will be set when generated
  return null;
}

export async function generateCertificate(learnerName) {
  const totalPoints = store.get('totalPoints');
  const { completed } = store.getProgress();
  const tests = store.get('phaseTests') || {};
  const phaseTestsPassed = Object.entries(tests)
    .filter(([id, t]) => id !== 'final-exam' && t.passed)
    .length;
  
  const code = await generateVerificationCode(learnerName, completed, totalPoints);
  const cert = {
    code,
    learnerName,
    courseName: 'Quantum from Scratch - Complete',
    completedAt: Date.now(),
    totalPoints,
    lessonsCompleted: completed,
    phasesPassed: phaseTestsPassed
  };
  
  const certs = store.get('certificates') || [];
  certs.push(cert);
  store.set('certificates', certs);
  
  return cert;
}

export function verifyCertificate(code) {
  const certs = store.get('certificates') || [];
  return certs.find(c => c.code === code);
}

function findNextIncompleteLesson() {
  const completedLessons = store.get('completedLessons') || {};
 for (const id of allLessonIds()) {
    if (!completedLessons[id]) return id;
  }
  
  return 'p00-l01'; // Fallback
}

export async function renderCertificate(container) {
  if (!canUnlockCertificate()) {
    const progress = store.getProgress();
    const tests = store.get('phaseTests') || {};
    const phaseTestsPassed = Object.entries(tests)
      .filter(([id, t]) => id.startsWith('phase-') && t.passed)
      .length;
    const totalLessons = TOTAL_LESSONS;
    const nextLesson = findNextIncompleteLesson();
    
    container.innerHTML = `
      <div class="wrap page-wrap">
        <h1>Certificate Not Yet Available</h1>
        <div class="cert-locked">
          <p>Complete all requirements to unlock your certificate:</p>
          <div class="cert-progress">
            <div>Lessons: ${progress.completed} / ${totalLessons}</div>
            <div>Phase tests (00-15): ${phaseTestsPassed} / 16 (80% required)</div>
          </div>
          <div style="margin-top: 2rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <a href="#/progress" class="btn btn-primary">View Your Progress</a>
            ${nextLesson ? `<a href="#/learn/${nextLesson}" class="btn btn-quiet">Continue Learning</a>` : ''}
          </div>
        </div>
        <h2 class="stage-certs-title">Stage certificates</h2>
        <p>You do not have to wait for the end. Each of the seven stages gives its own certificate.</p>
        ${stageCertListHtml()}
      </div>
    `;
    return;
  }
  
  const cert = getCertificate();
  
  if (!cert) {
    // Show name input form
    container.innerHTML = `
      <div class="wrap page-wrap">
        <div class="cert-form">
          <h1>Generate Your Certificate</h1>
          <p>You've completed all requirements! Enter your name to generate your certificate.</p>
          <form id="cert-name-form">
            <label for="learner-name">Your name (as it should appear on the certificate):</label>
            <input type="text" id="learner-name" required minlength="2" maxlength="100" placeholder="Full Name" autocomplete="name" style="font-size: 16px; min-height: 44px; padding: 0.75rem; border-radius: 0.5rem; border: 1px solid var(--gray-2); background: var(--gray-1); color: var(--white); width: 100%; max-width: 400px; display: block; margin: 1rem 0;" />
            <button type="submit" class="btn btn-primary">Generate Certificate</button>
          </form>
          <p class="cert-storage-note" style="margin-top: 1rem;"><small>Verification works only in this browser. Your certificate and progress are stored locally.</small></p>
        </div>
      </div>
    `;
    
    document.getElementById('cert-name-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('learner-name').value.trim();
      if (name) {
        await generateCertificate(name);
        await renderCertificate(container);
      }
    });
    return;
  }
  
  const date = new Date(cert.completedAt).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  const escapeName = (name) => {
    const div = document.createElement('div');
    div.textContent = name;
    return div.innerHTML;
  };
  
  container.innerHTML = `
    <div class="certificate">
      <div class="cert-border">
        <div class="cert-content">
          <h1>Certificate of Completion</h1>
          <div class="cert-learner">${escapeName(cert.learnerName)}</div>
          <div class="cert-title">Quantum from Scratch</div>
          <div class="cert-subtitle">Complete Course (Phases 0–15)</div>
          <div class="cert-body">
            <p>This certifies that ${escapeName(cert.learnerName)} has successfully completed:</p>
            <ul>
              <li>${cert.lessonsCompleted} lessons across 16 phases</li>
              <li>16 phase tests (passed with ≥80%)</li>
              <li>Earned ${cert.totalPoints} points</li>
            </ul>
            <p class="cert-date">Completed on ${date}</p>
          </div>
          <div class="cert-code">Verification code: <strong>${cert.code}</strong></div>
          <div class="cert-footer">
            <p>Francesco Andreoli</p>
            <p class="cert-link">quantumfromscratch.com</p>
          </div>
        </div>
      </div>
      <div class="cert-storage-info">
        <p><small>Verification works only in this browser. Your certificate and progress are stored locally.</small></p>
      </div>
      <div class="cert-actions">
        <button class="btn btn-primary" id="print-cert">Print Certificate</button>
        <button class="btn btn-quiet" id="copy-code">Copy Verification Code</button>
        <button class="btn btn-quiet" id="share-cert" style="margin-left: 0.5rem;">Share Verification Link</button>
        <span id="copy-feedback" style="margin-left: 1rem; color: var(--highlight); display: none;"></span>
      </div>
      ${feedbackHtml({ title: 'You finished the course. How was it?' })}
    </div>
  `;
  wireFeedback(container, { where: 'certificate' });
  
  document.getElementById('print-cert')?.addEventListener('click', () => window.print());
  
  document.getElementById('copy-code')?.addEventListener('click', async () => {
    const feedback = document.getElementById('copy-feedback');
    try {
      await navigator.clipboard.writeText(cert.code);
      feedback.textContent = 'Copied!';
      feedback.style.display = 'inline';
      feedback.style.color = 'var(--highlight)';
      setTimeout(() => { feedback.style.display = 'none'; }, 2000);
    } catch (e) {
      feedback.textContent = 'Select and copy: ' + cert.code;
      feedback.style.display = 'inline';
      feedback.style.color = 'var(--error)';
    }
  });
  
  document.getElementById('share-cert')?.addEventListener('click', async () => {
    const feedback = document.getElementById('copy-feedback');
    const baseUrl = 'https://quantumfromscratch.com/';
    const shareUrl = `${baseUrl}#/verify?name=${encodeURIComponent(cert.learnerName)}&code=${encodeURIComponent(cert.code)}&completed=${cert.lessonsCompleted}&points=${cert.totalPoints}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      feedback.textContent = 'Share link copied!';
      feedback.style.display = 'inline';
      feedback.style.color = 'var(--highlight)';
      setTimeout(() => { feedback.style.display = 'none'; }, 2000);
    } catch (e) {
      feedback.textContent = 'Failed to copy link';
      feedback.style.display = 'inline';
      feedback.style.color = 'var(--error)';
    }
  });
}

// The seven stage certificates with what each still needs. Shown on the
// progress page and on the locked course certificate page.
export function stageCertListHtml() {
  return `<ol class="stage-certs" data-testid="stage-certs">${CORE_STAGES.map(stage => {
    const st = stageStatus(stage);
    const state = st.complete
      ? `<a class="btn btn-primary btn-small" href="#/certificate/stage/${stage.id}">Get certificate</a>`
      : `<span class="stage-cert-left">${leftLabel(st)} to go, ${timeLabel(st.minutesLeft)}</span>`;
    return `
      <li class="stage-cert${st.complete ? ' earned' : ''}" data-stage="${stage.id}">
        <span class="stage-cert-name"><span class="stage-kicker">Stage ${stage.id}</span> ${escapeText(stage.title)}</span>
        ${state}
      </li>`;
  }).join('')}</ol>`;
}

export async function renderStageCertificate(container, stageId) {
  const stage = stageById(stageId);
  if (!stage) {
    container.innerHTML = `
      <div class="wrap page-wrap">
        <h1>No such certificate</h1>
        <p>The course has seven stages, each with its own certificate.</p>
        <a href="#/progress" class="btn btn-primary">View your progress</a>
      </div>`;
    return;
  }

  const st = stageStatus(stage);
  if (!st.complete) {
    const next = st.nextLesson ? `#/learn/${st.nextLesson}` : `#/test/p${String(st.nextTest).padStart(2, '0')}`;
    container.innerHTML = `
      <div class="wrap page-wrap">
        <h1>Stage ${stage.id} certificate: ${escapeText(stage.title)}</h1>
        <div class="cert-locked" data-testid="stage-cert-locked">
          <p>Not earned yet. You still need ${leftLabel(st)}, ${timeLabel(st.minutesLeft)}.</p>
          <div style="margin-top: 1.5rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <a href="${next}" class="btn btn-primary">${st.nextLesson ? 'Continue learning' : `Take the phase ${st.nextTest} test`}</a>
            <a href="#/progress" class="btn btn-quiet">View your progress</a>
          </div>
        </div>
      </div>`;
    return;
  }

  const certs = store.get('stageCertificates') || {};
  const cert = certs[stage.id];

  if (!cert) {
    const known = store.get('learnerName') || (store.get('certificates') || [])[0]?.learnerName || '';
    container.innerHTML = `
      <div class="wrap page-wrap">
        <div class="cert-form">
          <h1>Your stage ${stage.id} certificate</h1>
          <p>You finished ${escapeText(stage.title)}. Enter your name to make the certificate.</p>
          <form id="cert-name-form">
            <label for="learner-name">Your name (as it should appear on the certificate):</label>
            <input type="text" id="learner-name" class="cert-name-input" required minlength="2" maxlength="100" placeholder="Full Name" autocomplete="name" />
            <button type="submit" class="btn btn-primary">Make certificate</button>
          </form>
          <p class="cert-storage-note" style="margin-top: 1rem;"><small>Your name stays in this browser. It is not sent anywhere.</small></p>
        </div>
      </div>`;
    const input = container.querySelector('#learner-name');
    input.value = known;
    container.querySelector('#cert-name-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = input.value.trim();
      if (name.length < 2) return;
      const all = store.get('stageCertificates') || {};
      all[stage.id] = { code: await stageCode(name, stage.id), learnerName: name, earnedAt: Date.now() };
      store.set('stageCertificates', all);
      store.set('learnerName', name);
      logEvent('Stage certificate made', { stage: String(stage.id) });
      await renderStageCertificate(container, stage.id);
    });
    return;
  }

  const date = new Date(cert.earnedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const name = escapeText(cert.learnerName);
  const phaseLabel = stage.phases.length === 1 ? `Phase ${stage.phases[0]}` : `Phases ${stage.phases[0]} to ${stage.phases[stage.phases.length - 1]}`;
  const later = CORE_STAGES.find(s => s.id > stage.id && !stageStatus(s).complete);
  const laterStatus = later ? stageStatus(later) : null;
  const laterHref = laterStatus ? (laterStatus.nextLesson ? `#/learn/${laterStatus.nextLesson}` : `#/test/p${String(laterStatus.nextTest).padStart(2, '0')}`) : '';

  container.innerHTML = `
    <div class="certificate certificate-stage" data-testid="stage-certificate">
      <div class="cert-border">
        <div class="cert-content">
          <h1>Stage Certificate</h1>
          <div class="cert-learner">${name}</div>
          <div class="cert-title">${escapeText(stage.title)}</div>
          <div class="cert-subtitle">Quantum from Scratch, stage ${stage.id} of ${CORE_STAGES.length} (${phaseLabel})</div>
          <div class="cert-body">
            <p>This certifies that ${name} has completed:</p>
            <ul>
              <li>${st.lessonsTotal} lessons</li>
              <li>${st.testsTotal} phase test${st.testsTotal === 1 ? '' : 's'} (passed with ≥80%)</li>
            </ul>
            <p class="cert-date">Earned on ${date}</p>
          </div>
          <div class="cert-code">Verification code: <strong>${cert.code}</strong></div>
          <div class="cert-footer">
            <p>Francesco Andreoli</p>
            <p class="cert-link">quantumfromscratch.com</p>
          </div>
        </div>
      </div>
      <div class="cert-storage-info">
        <p><small>A free certificate of completion for one stage of the course, not an accredited qualification. It is stored in this browser.</small></p>
      </div>
      <div class="cert-actions">
        <button class="btn btn-primary" id="print-cert">Print certificate</button>
        <button class="btn btn-quiet" id="share-cert">Copy share link</button>
        ${later ? `<a class="btn btn-quiet" href="${laterHref}" data-testid="stage-next">Start stage ${later.id}: ${escapeText(later.title)}</a>` : `<a class="btn btn-quiet" href="#/certificate">Course certificate</a>`}
        <span id="copy-feedback" role="status" style="margin-left: 1rem; color: var(--highlight);"></span>
      </div>
    </div>`;

  container.querySelector('#print-cert').addEventListener('click', () => window.print());
  container.querySelector('#share-cert').addEventListener('click', async () => {
    const feedback = container.querySelector('#copy-feedback');
    const shareUrl = `https://quantumfromscratch.com/#/verify?name=${encodeURIComponent(cert.learnerName)}&code=${encodeURIComponent(cert.code)}&stage=${stage.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      feedback.textContent = 'Share link copied.';
    } catch {
      feedback.textContent = 'Could not copy. The code above also works on the verify page.';
    }
    logEvent('Stage certificate shared', { stage: String(stage.id) });
  });
}
