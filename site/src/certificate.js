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
  return completed >= 120 && passedTests >= 10;
}

export function getCertificate() {
  const certs = store.get('certificates') || [];
  if (certs.length > 0) return certs[0];
  
  if (!canUnlockCertificate()) return null;
  
  const code = generateVerificationCode();
  const cert = {
    code,
    name: 'Quantum from Scratch - Part 1',
    completedAt: Date.now(),
    totalPoints: store.get('totalPoints'),
    lessonsCompleted: 120,
    phasesPassed: 10
  };
  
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
    container.innerHTML = `
      <div class="cert-locked">
        <h2>Certificate Locked</h2>
        <p>Complete all 120 lessons and pass all 10 phase tests to unlock your certificate.</p>
        <div class="cert-progress">
          <div>Lessons: ${store.getProgress().completed} / 120</div>
          <div>Phase tests passed: ${Object.values(store.get('phaseTests') || {}).filter(t => t.passed).length} / 10</div>
        </div>
      </div>
    `;
    return;
  }
  
  const cert = getCertificate();
  const date = new Date(cert.completedAt).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  container.innerHTML = `
    <div class="certificate">
      <div class="cert-border">
        <div class="cert-content">
          <h1>Certificate of Completion</h1>
          <div class="cert-title">Quantum from Scratch</div>
          <div class="cert-subtitle">Part 1: Phases 0–9</div>
          <div class="cert-body">
            <p>This certifies that the holder has successfully completed:</p>
            <ul>
              <li>120 lessons across 10 phases</li>
              <li>10 phase tests (passed with ≥70%)</li>
              <li>Earned ${cert.totalPoints} points</li>
            </ul>
            <p class="cert-date">Completed on ${date}</p>
          </div>
          <div class="cert-code">Verification code: <strong>${cert.code}</strong></div>
          <div class="cert-footer">
            <p>Francesco Andreoli</p>
            <p class="cert-link">quantum-from-scratch.com/verify</p>
          </div>
        </div>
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
