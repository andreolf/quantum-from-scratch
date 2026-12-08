import { store } from './store.js';

async function generateVerificationCode(name, completed, points) {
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
  
  // Count passed tests: phases 00-15 + final exam
  const phaseTestsPassed = Object.entries(tests)
    .filter(([id, t]) => id !== 'final-exam' && t.passed)
    .length;
  const finalExamPassed = tests['final-exam']?.passed || false;
  
  const totalLessonsRequired = store.data.manifest?.lessons?.length || 195;
  
  // Require all lessons + all 16 phase tests (00-15) + final exam
  return completed >= totalLessonsRequired && 
         phaseTestsPassed >= 16 && 
         finalExamPassed;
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
  const manifest = store.data.manifest;
  
  if (manifest?.lessons) {
    for (const lesson of manifest.lessons) {
      if (!completedLessons[lesson.id]) {
        return lesson.id;
      }
    }
  }
  
  return 'p00-l01'; // Fallback
}

export async function renderCertificate(container) {
  if (!canUnlockCertificate()) {
    const progress = store.getProgress();
    const tests = store.get('phaseTests') || {};
    const phaseTestsPassed = Object.entries(tests)
      .filter(([id, t]) => id !== 'final-exam' && t.passed)
      .length;
    const finalExamPassed = tests['final-exam']?.passed || false;
    const totalLessons = store.data.manifest?.lessons?.length || 195;
    const nextLesson = findNextIncompleteLesson();
    
    container.innerHTML = `
      <div class="wrap page-wrap">
        <h1>Certificate Not Yet Available</h1>
        <div class="cert-locked">
          <p>Complete all requirements to unlock your certificate:</p>
          <div class="cert-progress">
            <div>Lessons: ${progress.completed} / ${totalLessons}</div>
            <div>Phase tests (00-15): ${phaseTestsPassed} / 16 (80% required)</div>
            <div>Final exam: ${finalExamPassed ? '✓ Passed' : '✗ Not passed'}</div>
          </div>
          <div style="margin-top: 2rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <a href="#/progress" class="btn btn-primary">View Your Progress</a>
            ${nextLesson ? `<a href="#/learn/${nextLesson}" class="btn btn-quiet">Continue Learning</a>` : ''}
          </div>
        </div>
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
              <li>16 phase tests + final exam (passed with ≥80%)</li>
              <li>Earned ${cert.totalPoints} points</li>
            </ul>
            <p class="cert-date">Completed on ${date}</p>
          </div>
          <div class="cert-code">Verification code: <strong>${cert.code}</strong></div>
          <div class="cert-footer">
            <p>Francesco Andreoli</p>
            <p class="cert-link">andreolf.github.io/quantum-from-scratch/</p>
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
    </div>
  `;
  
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
    const baseUrl = window.location.origin + window.location.pathname;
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
