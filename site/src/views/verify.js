import { verifyCertificate, stageCode } from '../certificate.js';
import { stageById, stageStatus } from '../stages.js';
import { store } from '../store.js';
import { PHASE_LESSON_COUNTS, LEGACY_MAX_LESSONS, LEGACY_TEST_OUT_POINTS } from '../course.js';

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
  
  const urlStage = params.get('stage');
  if (urlName && urlCode && urlStage) {
    const stage = /^\d$/.test(urlStage) ? stageById(urlStage) : null;
    const ok = stage && urlName.length <= 100 && (await stageCode(urlName, stage.id)) === urlCode;
    if (ok) {
      const st = stageStatus(stage, {});
      container.innerHTML = `
        <div class="wrap page-wrap">
          <h1>Link Checksum Matches</h1>
          <div class="verify-success" data-testid="verify-stage">
            <p><strong>${escapeHtml(urlName)}</strong></p>
            <p>Stage ${stage.id} certificate: ${escapeHtml(stage.title)}</p>
            <p>${st.lessonsTotal} lessons • ${st.testsTotal} phase test${st.testsTotal === 1 ? '' : 's'}</p>
            <p class="cert-note"><small>The checksum shows this link wasn't edited by accident. It does not prove who completed the work or prevent copying. Anyone with this link can share it.</small></p>
          </div>
          <div style="margin-top: 2rem;">
            <a href="#/verify" class="btn btn-quiet">Verify Another Certificate</a>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="wrap page-wrap">
          <h1>✗ Checksum Mismatch</h1>
          <div class="verify-error">
            <p>The checksum does not match the provided data. This link may have been edited.</p>
          </div>
          <div style="margin-top: 2rem;">
            <a href="#/verify" class="btn btn-quiet">Verify Another Certificate</a>
          </div>
        </div>
      `;
    }
    return;
  }

  if (urlName && urlCode && urlCompleted && urlPoints) {
    // Strictly parse integers - reject strings like '1700abc' or 'abc'
    if (!/^\d+$/.test(urlCompleted) || !/^\d+$/.test(urlPoints)) {
      container.innerHTML = `
        <div class="wrap page-wrap">
          <h1>✗ Invalid Data</h1>
          <div class="verify-error">
            <p>The completion data contains invalid values.</p>
          </div>
          <div style="margin-top: 2rem;">
            <a href="#/verify" class="btn btn-quiet">Verify Another Certificate</a>
          </div>
        </div>
      `;
      return;
    }
    
    const completed = parseInt(urlCompleted, 10);
    const points = parseInt(urlPoints, 10);
    
    // Links made before the self-checks became optional test-outs counted
    // 195 lessons; they must keep verifying, so the ceiling is the legacy one.
    const COURSE_MAX_LESSONS = LEGACY_MAX_LESSONS;
    const NUM_PHASES = PHASE_LESSON_COUNTS.length;
    const MAX_POINTS_PER_LESSON = 10;
    const PHASE_TEST_POINTS = 50;
    const MAX_PHASE_TEST_POINTS = NUM_PHASES * PHASE_TEST_POINTS;
    const COURSE_MAX_POINTS = COURSE_MAX_LESSONS * MAX_POINTS_PER_LESSON + MAX_PHASE_TEST_POINTS;
    // Old self-check passes may have added up to 20 points on top of the lessons
    
    // Reject impossible values and inconsistent counts
    if (completed < 0 || completed > COURSE_MAX_LESSONS || 
        points < 0 || points > COURSE_MAX_POINTS ||
        urlName.length === 0 || urlName.length > 100 ||
        points > (completed * MAX_POINTS_PER_LESSON + MAX_PHASE_TEST_POINTS + LEGACY_TEST_OUT_POINTS)) {
      container.innerHTML = `
        <div class="wrap page-wrap">
          <h1>✗ Invalid Data</h1>
          <div class="verify-error">
            <p>The completion data contains impossible or inconsistent values.</p>
          </div>
          <div style="margin-top: 2rem;">
            <a href="#/verify" class="btn btn-quiet">Verify Another Certificate</a>
          </div>
        </div>
      `;
      return;
    }
    
    // Verify shareable link
    const computedCode = await generateCodeFromData(urlName, urlCompleted, urlPoints);
    const safeName = escapeHtml(urlName);
    
    if (computedCode === urlCode) {
      container.innerHTML = `
        <div class="wrap page-wrap">
          <h1>Link Checksum Matches</h1>
          <div class="verify-success">
            <p><strong>${safeName}</strong></p>
            <p>${urlCompleted} lessons completed • ${urlPoints} points</p>
            <p class="cert-note"><small>The checksum shows this link wasn't edited by accident. It does not prove who completed the work or prevent copying. Anyone with this link can share it.</small></p>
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
          <h1>✗ Checksum Mismatch</h1>
          <div class="verify-error">
            <p>The checksum does not match the provided data. This link may have been edited.</p>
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
    
    const stageHit = Object.entries(store.get('stageCertificates') || {}).find(([, c]) => c.code === code);
    if (stageHit) {
      const stage = stageById(stageHit[0]);
      result.innerHTML = `
        <div class="verify-success">
          <h3>✓ Certificate Found</h3>
          <p><strong>${escapeHtml(stageHit[1].learnerName || 'Unknown')}</strong></p>
          <p>Stage ${stage.id} certificate: ${escapeHtml(stage.title)}</p>
          <p class="cert-note"><small>This certificate was issued on this device.</small></p>
        </div>
      `;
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
