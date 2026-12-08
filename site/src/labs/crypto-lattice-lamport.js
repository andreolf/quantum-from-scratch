/**
 * Lab L16: Lattice and Lamport toys
 * 2D lattice with noise (LWE intuition) and Lamport one-time signature.
 * Mobile-first, tap-based, real SHA-256 via WebCrypto.
 */

export function mountLatticeLamportLab(container) {
  const html = `
    <div class="lab-lattice-lamport">
      <div class="lab-tabs">
        <button class="lab-tab active" data-tab="lattice">2D Lattice & LWE</button>
        <button class="lab-tab" data-tab="lamport">Lamport Signature</button>
      </div>

      <div id="lattice-tab" class="lab-tab-content">
        <div class="lab-section">
          <h3>2D Lattice with noise</h3>
          <p>Secret: s = (2, 3). Samples: b = ⟨a, s⟩ + e (mod q=13), where e is small noise.</p>
          <canvas id="lattice-canvas" width="300" height="300" style="border: 1px solid #666; touch-action: none;"></canvas>
          <div class="lab-controls">
            <button class="lab-btn" id="lattice-sample">Add sample</button>
            <button class="lab-btn" id="lattice-solve">Try to solve</button>
            <button class="lab-btn" id="lattice-reset">Reset</button>
          </div>
          <div class="lab-status" id="lattice-status">Tap "Add sample" to generate noisy equations.</div>
          <div class="lab-result" id="lattice-result"></div>
        </div>

        <div class="lab-section">
          <h3>Why LWE is hard</h3>
          <p><strong>Without noise:</strong> b = ⟨a, s⟩ is a linear equation. Solve with Gaussian elimination (easy).</p>
          <p><strong>With noise:</strong> b ≈ ⟨a, s⟩ (off by small e). The noise masks the secret. Best attack: solve CVP on a lattice (exponential time).</p>
          <p><strong>Quantum resistance:</strong> No known quantum algorithm solves LWE faster than classical (beyond Grover's quadratic speedup).</p>
        </div>
      </div>

      <div id="lamport-tab" class="lab-tab-content" style="display:none;">
        <div class="lab-section">
          <h3>Lamport one-time signature</h3>
          <p>Sign one message with real SHA-256. Reusing the key leaks secrets.</p>
          
          <div class="lab-status" id="lamport-status">Generating key...</div>
          
          <div id="lamport-sign-section" style="display:none;">
            <div class="lab-input-row">
              <label>Message:</label>
              <input type="text" id="lamport-message" value="Hello, PQC!" maxlength="50">
              <button class="lab-btn" id="lamport-sign-btn">Sign</button>
            </div>
            <div class="lab-result" id="lamport-sign-result"></div>
          </div>

          <div id="lamport-verify-section" style="display:none;">
            <h4>Verify signature</h4>
            <p>Hash the message, check that each revealed secret matches the public key.</p>
            <button class="lab-btn" id="lamport-verify-btn">Verify</button>
            <div class="lab-result" id="lamport-verify-result"></div>
          </div>

          <div id="lamport-reuse-section" style="display:none;">
            <h4>Try signing a second message</h4>
            <div class="lab-input-row">
              <input type="text" id="lamport-message2" value="Another message" maxlength="50">
              <button class="lab-btn" id="lamport-sign2-btn">Sign again</button>
            </div>
            <div class="lab-result lab-error" id="lamport-reuse-result"></div>
          </div>

          <button class="lab-btn" id="lamport-reset-btn" style="display:none;">Reset (new key)</button>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  // Tab switching
  container.querySelectorAll('.lab-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      container.querySelectorAll('.lab-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      container.querySelectorAll('.lab-tab-content').forEach(c => c.style.display = 'none');
      container.querySelector(`#${target}-tab`).style.display = 'block';
    });
  });
  
  // ========== Lattice tab ==========
  const canvas = container.querySelector('#lattice-canvas');
  const ctx = canvas.getContext('2d');
  const q = 13;
  const secret = { x: 2, y: 3 };
  let samples = [];
  
  function drawLattice() {
    ctx.clearRect(0, 0, 300, 300);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 0.5;
    
    // Grid
    for (let i = 0; i <= q; i++) {
      const pos = i * (300 / q);
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, 300);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(300, pos);
      ctx.stroke();
    }
    
    // Secret point (red)
    ctx.fillStyle = '#FF6B81';
    ctx.beginPath();
    ctx.arc(secret.x * (300 / q), 300 - secret.y * (300 / q), 5, 0, 2 * Math.PI);
    ctx.fill();
    
    // Samples (yellow)
    ctx.fillStyle = '#EEFF41';
    samples.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.ax * (300 / q), 300 - s.ay * (300 / q), 3, 0, 2 * Math.PI);
      ctx.fill();
    });
  }
  
  drawLattice();
  
  container.querySelector('#lattice-sample').addEventListener('click', () => {
    const a = { x: Math.floor(Math.random() * q), y: Math.floor(Math.random() * q) };
    const dotProduct = (a.x * secret.x + a.y * secret.y) % q;
    const noise = Math.random() < 0.5 ? -1 : 1;
    const b = (dotProduct + noise + q) % q;
    
    samples.push({ ax: a.x, ay: a.y, b });
    
    drawLattice();
    
    let statusHTML = `Samples: ${samples.length}<br>`;
    samples.slice(-3).forEach((s, i) => {
      statusHTML += `b = ⟨(${s.ax}, ${s.ay}), s⟩ + e ≡ ${s.b} (mod ${q})<br>`;
    });
    container.querySelector('#lattice-status').innerHTML = statusHTML;
  });
  
  container.querySelector('#lattice-solve').addEventListener('click', () => {
    if (samples.length < 2) {
      container.querySelector('#lattice-result').innerHTML = '<span class="lab-error">Need at least 2 samples</span>';
      return;
    }
    
    container.querySelector('#lattice-result').innerHTML = `
      With ${samples.length} noisy samples, an attacker would need to solve CVP (closest vector problem) on a ${samples.length}D lattice.<br>
      <strong>Classical:</strong> Exponential time (best: LLL, BKZ). For high dimensions (n≥100), infeasible.<br>
      <strong>Quantum:</strong> No known speedup beyond Grover (quadratic). LWE remains hard.
    `;
  });
  
  container.querySelector('#lattice-reset').addEventListener('click', () => {
    samples = [];
    drawLattice();
    container.querySelector('#lattice-status').innerHTML = 'Tap "Add sample" to generate noisy equations.';
    container.querySelector('#lattice-result').innerHTML = '';
  });
  
  // ========== Lamport tab ==========
  let lamportKey = null;
  let lamportSig = null;
  let messageHash = null;
  
  async function generateLamportKey() {
    const privateKey = [];
    const publicKey = [];
    
    for (let i = 0; i < 8; i++) {  // 8 bits (toy version; real Lamport uses 256 bits)
      const pair = [];
      for (let b = 0; b < 2; b++) {
        const secret = crypto.getRandomValues(new Uint8Array(16));
        const hash = await sha256(secret);
        pair.push({ secret, hash });
      }
      privateKey.push(pair);
      publicKey.push([pair[0].hash, pair[1].hash]);
    }
    
    lamportKey = { privateKey, publicKey };
    
    container.querySelector('#lamport-status').innerHTML = 'Key generated (8 bits, 16 strings).';
    container.querySelector('#lamport-sign-section').style.display = 'block';
  }
  
  generateLamportKey();
  
  container.querySelector('#lamport-sign-btn').addEventListener('click', async () => {
    const message = container.querySelector('#lamport-message').value;
    const hash = await sha256(new TextEncoder().encode(message));
    messageHash = hash;
    
    const bits = hash.slice(0, 1)[0].toString(2).padStart(8, '0');  // First byte, 8 bits
    
    const signature = [];
    for (let i = 0; i < 8; i++) {
      const bit = parseInt(bits[i]);
      signature.push(lamportKey.privateKey[i][bit].secret);
    }
    
    lamportSig = { message, signature, bits };
    
    container.querySelector('#lamport-sign-result').innerHTML = `
      <strong>Signature generated:</strong><br>
      Message hash (first 8 bits): ${bits}<br>
      Revealed 8 secrets (one per bit).<br>
      Signature size: 8 × 16 bytes = 128 bytes (toy). Real Lamport: 256 × 32 bytes = 8 KB.
    `;
    
    container.querySelector('#lamport-verify-section').style.display = 'block';
    container.querySelector('#lamport-reuse-section').style.display = 'block';
    container.querySelector('#lamport-reset-btn').style.display = 'inline-block';
  });
  
  container.querySelector('#lamport-verify-btn').addEventListener('click', async () => {
    const bits = lamportSig.bits;
    let valid = true;
    
    for (let i = 0; i < 8; i++) {
      const bit = parseInt(bits[i]);
      const revealedSecret = lamportSig.signature[i];
      const expectedHash = lamportKey.publicKey[i][bit];
      const actualHash = await sha256(revealedSecret);
      
      if (!arraysEqual(actualHash, expectedHash)) {
        valid = false;
        break;
      }
    }
    
    if (valid) {
      container.querySelector('#lamport-verify-result').innerHTML = '<span style="color: #EEFF41;">✓ Signature valid!</span>';
    } else {
      container.querySelector('#lamport-verify-result').innerHTML = '<span class="lab-error">✗ Signature invalid</span>';
    }
  });
  
  container.querySelector('#lamport-sign2-btn').addEventListener('click', () => {
    container.querySelector('#lamport-reuse-result').innerHTML = `
      <strong>⚠ WARNING: Key reuse detected!</strong><br>
      Lamport keys can only sign ONE message. Signing two messages reveals more secrets, allowing forgery.<br>
      This is why Merkle trees (or SPHINCS+/SLH-DSA) are needed for multiple signatures.
    `;
  });
  
  container.querySelector('#lamport-reset-btn').addEventListener('click', () => {
    lamportKey = null;
    lamportSig = null;
    messageHash = null;
    container.querySelector('#lamport-sign-section').style.display = 'none';
    container.querySelector('#lamport-verify-section').style.display = 'none';
    container.querySelector('#lamport-reuse-section').style.display = 'none';
    container.querySelector('#lamport-reset-btn').style.display = 'none';
    container.querySelector('#lamport-sign-result').innerHTML = '';
    container.querySelector('#lamport-verify-result').innerHTML = '';
    container.querySelector('#lamport-reuse-result').innerHTML = '';
    container.querySelector('#lamport-status').innerHTML = 'Generating key...';
    generateLamportKey();
  });
  
  // Utility: SHA-256
  async function sha256(data) {
    const buffer = await crypto.subtle.digest('SHA-256', data);
    return new Uint8Array(buffer);
  }
  
  function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }
}
