import { verifyCertificate } from '../certificate.js';

function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function renderVerify(container) {
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Verify a Certificate</h1>
      <p>Look up a certificate code stored on this device.</p>
      <div class="verify-form">
        <input type="text" id="cert-code" placeholder="XXXX-XXXX-XXXX" maxlength="14" />
        <button class="btn btn-primary" id="verify-btn">Look Up</button>
      </div>
      <div id="verify-result"></div>
    </div>
  `;
  
  const input = document.getElementById('cert-code');
  const btn = document.getElementById('verify-btn');
  const result = document.getElementById('verify-result');
  
  btn.addEventListener('click', () => {
    const code = input.value.trim().toUpperCase();
    if (!code) {
      result.innerHTML = '<div class="verify-error">Please enter a code.</div>';
      return;
    }
    
    const cert = verifyCertificate(code);
    if (cert) {
      const date = new Date(cert.completedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      const safeName = escapeHtml(cert.learnerName || 'Unknown');
      result.innerHTML = `
        <div class="verify-success">
          <h3>✓ Certificate Found</h3>
          <p><strong>${safeName}</strong></p>
          <p>Completed: ${date}</p>
          <p>${cert.lessonsCompleted} lessons • ${cert.phasesPassed} phase tests passed • ${cert.totalPoints} points</p>
          <p class="cert-note"><small>This certificate was issued on this device.</small></p>
        </div>
      `;
    } else {
      result.innerHTML = '<div class="verify-error">✗ Code not found on this device.</div>';
    }
  });
}
