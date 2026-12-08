import { verifyCertificate } from '../certificate.js';

function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Generate verification code from name and completion data
async function generateCodeFromData(name, completed, points) {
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

export async function renderVerify(container) {
  // Check for URL parameters (shareable verify link) - params are in the hash after ?
  const hash = location.hash;
  const queryStart = hash.indexOf('?');
  const params = queryStart >= 0 ? new URLSearchParams(hash.slice(queryStart + 1)) : new URLSearchParams();
  const urlName = params.get('name');
  const urlCode = params.get('code');
  const urlCompleted = params.get('completed');
  const urlPoints = params.get('points');
  
  if (urlName && urlCode && urlCompleted && urlPoints) {
    // Verify shareable link
    const computedCode = await generateCodeFromData(urlName, urlCompleted, urlPoints);
    const safeName = escapeHtml(urlName);
    
    if (computedCode === urlCode) {
      container.innerHTML = `
        <div class="wrap page-wrap">
          <h1>✓ Verification Link Valid</h1>
          <div class="verify-success">
            <p><strong>${safeName}</strong></p>
            <p>${urlCompleted} lessons completed • ${urlPoints} points earned</p>
            <p class="cert-note"><small>This link shows the name and completion data the learner earned on their device. The code is a checksum of that data, verifying the link matches what was shared. It does not prove identity or prevent copying.</small></p>
          </div>
          <div style="margin-top: 2rem;">
            <a href="#/verify" class="btn btn-quiet">Verify Another Certificate</a>
          </div>
        </div>
      `;
      return;
    } else {
      container.innerHTML = `
        <div class="wrap page-wrap">
          <h1>✗ Verification Failed</h1>
          <div class="verify-error">
            <p>The code does not match the provided completion data. This link may have been tampered with.</p>
          </div>
          <div style="margin-top: 2rem;">
            <a href="#/verify" class="btn btn-quiet">Verify Another Certificate</a>
          </div>
        </div>
      `;
      return;
    }
  }
  
  container.innerHTML = `
    <div class="wrap page-wrap">
      <h1>Verify a Certificate</h1>
      <p>Look up a certificate code stored on this device, or use a shareable verification link.</p>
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
