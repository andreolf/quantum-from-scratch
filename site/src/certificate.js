import { store } from './store.js';

function generateVerificationCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    if (i > 0 && i % 4 === 0) code += '-';
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function canUnlockCertificate() {
  const { completed } = store.getProgress();
  const tests = store.get('phaseTests') || {};
  const passedTests = Object.values(tests).filter(t => t.passed).length;
  
  // Require all lessons + all 16 phase tests (00-15) + final exam
  const totalLessonsRequired = store.data.manifest?.lessons?.length || 0;
  const totalPhaseTestsRequired = 16; // Phases 00-15
  const finalExamPassed = tests['final-exam']?.passed || false;
  
  return completed >= totalLessonsRequired && 
         passedTests >= totalPhaseTestsRequired && 
         finalExamPassed;
}

export function getCertificate() {
  const certs = store.get('certificates') || [];
  if (certs.length > 0) return certs[0];
  
  if (!canUnlockCertificate()) return null;
  
  // Certificate needs learner name - will be set when generated
  return null;
}

export function generateCertificate(learnerName) {
  const code = generateVerificationCode();
  const { completed } = store.getProgress();
  const tests = store.get('phaseTests') || {};
  const passedTests = Object.values(tests).filter(t => t.passed).length;
  
  const cert = {
    code,
    learnerName,
    courseName: 'Quantum from Scratch - Complete',
    completedAt: Date.now(),
    totalPoints: store.get('totalPoints'),
    lessonsCompleted: completed,
    phasesPassed: passedTests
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

export function renderCertificate(container) {
  if (!canUnlockCertificate()) {
    const { completed } = store.getProgress();
    const tests = store.get('phaseTests') || {};
    const passedTests = Object.values(tests).filter(t => t.passed).length;
    const totalLessons = store.data.manifest?.lessons?.length || 0;
    const finalExamPassed = tests['final-exam']?.passed || false;
    
    container.innerHTML = `
      <div class="cert-locked">
        <h2>Certificate Not Yet Available</h2>
        <p>Complete all requirements to unlock your certificate:</p>
        <div class="cert-progress">
          <div>Lessons: ${completed} / ${totalLessons}</div>
          <div>Phase tests (00-15): ${passedTests} / 16 (80% required)</div>
          <div>Final exam: ${finalExamPassed ? '✓ Passed' : '✗ Not passed'}</div>
        </div>
      </div>
    `;
    return;
  }
  
  const cert = getCertificate();
  
  if (!cert) {
    // Show name input form
    container.innerHTML = `
      <div class="cert-form">
        <h2>Generate Your Certificate</h2>
        <p>You've completed all requirements! Enter your name to generate your certificate.</p>
        <form id="cert-name-form">
          <label for="learner-name">Your name (as it should appear on the certificate):</label>
          <input type="text" id="learner-name" required minlength="2" maxlength="100" placeholder="Full Name" />
          <button type="submit" class="btn btn-primary">Generate Certificate</button>
        </form>
        <p class="cert-storage-note"><small>Your certificate is stored locally in your browser. The verification code can be shared.</small></p>
      </div>
    `;
    
    document.getElementById('cert-name-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('learner-name').value.trim();
      if (name) {
        generateCertificate(name);
        renderCertificate(container);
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
        <p><small>This certificate is stored in your browser's local storage. To verify this certificate, visit the verification page and enter the code above.</small></p>
      </div>
      <div class="cert-actions">
        <button class="btn btn-primary" id="print-cert">Print Certificate</button>
        <button class="btn btn-quiet" id="copy-code">Copy Verification Code</button>
      </div>
    </div>
  `;
  
  document.getElementById('print-cert')?.addEventListener('click', () => window.print());
  document.getElementById('copy-code')?.addEventListener('click', () => {
    navigator.clipboard.writeText(cert.code);
    alert('Verification code copied!');
  });
}
