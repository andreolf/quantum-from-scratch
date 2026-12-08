import { verifyCertificate } from '../certificate.js';

export function renderVerify(container) {
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Verify a Certificate</h1>
      <p>Enter a certificate code to verify its authenticity.</p>
      <div class="verify-form">
        <input type="text" id="cert-code" placeholder="XXXX-XXXX-XXXX" maxlength="14" />
        <button class="btn btn-primary" id="verify-btn">Verify</button>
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
      result.innerHTML = `
        <div class="verify-success">
          <h3>✓ Valid Certificate</h3>
          <p><strong>${cert.name}</strong></p>
          <p>Completed: ${date}</p>
          <p>${cert.lessonsCompleted} lessons • ${cert.phasesPassed} phase tests passed • ${cert.totalPoints} points</p>
        </div>
      `;
    } else {
      result.innerHTML = '<div class="verify-error">✗ Invalid code. This certificate could not be verified.</div>';
    }
  });
}
