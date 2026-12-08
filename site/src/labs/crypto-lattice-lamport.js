/**
 * Lab L16: Lattice and Lamport toys
 * 2D lattice with noise (LWE intuition) and Lamport one-time signature.
 * Mobile-first, tap-based, real SHA-256 via WebCrypto. Styled to match R1 labs.
 */

export function mountLatticeLamportLab(container) {
  const html = `
    <div class="lab crypto-lab">
      <div class="crypto-tabs">
        <button class="crypto-tab active" data-tab="lattice">2D Lattice & LWE</button>
        <button class="crypto-tab" data-tab="lamport">Lamport Signature</button>
      </div>

      <div id="lattice-tab" class="crypto-tab-content">
        <div class="crypto-section">
          <h3>2D Lattice with noise</h3>
          <p>Secret: s = (2, 3). Samples: b = ⟨a, s⟩ + e (mod q=13), where e is small noise.</p>
          <canvas id="lattice-canvas" width="300" height="300" class="crypto-canvas"></canvas>
          <div class="crypto-buttons">
            <button class="crypto-btn" id="lattice-sample">Add sample</button>
            <button class="crypto-btn" id="lattice-solve">Try to solve</button>
            <button class="crypto-btn" id="lattice-reset">Reset</button>
          </div>
          <div class="crypto-status" id="lattice-status">Tap "Add sample" to generate noisy equations.</div>
          <div class="crypto-result" id="lattice-result"></div>
        </div>

        <div class="crypto-section">
          <h3>Why LWE is hard</h3>
          <p><strong>Without noise:</strong> b = ⟨a, s⟩ is a linear equation. Solve with Gaussian elimination (easy).</p>
          <p><strong>With noise:</strong> b ≈ ⟨a, s⟩ (off by small e). The noise masks the secret. Best attack: solve CVP on a lattice (exponential time).</p>
          <p><strong>Quantum resistance:</strong> No known quantum algorithm solves LWE faster than classical (beyond Grover's quadratic speedup).</p>
        </div>
      </div>

      <div id="lamport-tab" class="crypto-tab-content" style="display:none;">
        <div class="crypto-section">
          <h3>Lamport one-time signature</h3>
          <p>Sign one message with real SHA-256. Reusing the key leaks secrets.</p>
          
          <div class="crypto-status" id="lamport-status">Generating key...</div>
          
          <div id="lamport-sign-section" style="display:none;">
            <div class="crypto-input-row">
              <label>Message:</label>
              <input type="text" id="lamport-message" value="Hello, PQC!" maxlength="50">
              <button class="crypto-btn" id="lamport-sign-btn">Sign</button>
            </div>
            <div class="crypto-result" id="lamport-sign-result"></div>
          </div>

          <div id="lamport-verify-section" style="display:none;">
            <h4>Verify signature</h4>
            <p>Hash the message, check that each revealed secret matches the public key.</p>
            <button class="crypto-btn" id="lamport-verify-btn">Verify</button>
            <div class="crypto-result" id="lamport-verify-result"></div>
          </div>

          <div id="lamport-reuse-section" style="display:none;">
            <h4>Try signing a second message</h4>
            <div class="crypto-input-row">
              <input type="text" id="lamport-message2" value="Another message" maxlength="50">
              <button class="crypto-btn" id="lamport-sign2-btn">Sign again</button>
            </div>
            <div class="crypto-result crypto-error" id="lamport-reuse-result"></div>
          </div>

          <button class="crypto-btn" id="lamport-reset-btn" style="display:none;">Reset (new key)</button>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  // Tab switching
  container.querySelectorAll('.crypto-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      container.querySelectorAll('.crypto-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      container.querySelectorAll('.crypto-tab-content').forEach(c => c.style.display = 'none');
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
      container.querySelector('#lattice-result').innerHTML = '<span class="crypto-error">Need at least 2 samples</span>';
      return;
    }
    
    container.querySelector('#lattice-result').innerHTML = `
      <strong>Brute-force search:</strong> Try all (x, y) in [0, ${q})...<br>
      Secret is (${secret.x}, ${secret.y}), but noise makes it hard to find!<br>
      <span class="crypto-error">With noise, need exponential-time lattice reduction (CVP/SVP).</span>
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
  let lamportMessage = null;
  
  async function generateLamportKey() {
    const privateKey = [];
    const publicKey = [];
    
    for (let i = 0; i < 8; i++) {
      const secrets0 = new Uint8Array(16);
      const secrets1 = new Uint8Array(16);
      crypto.getRandomValues(secrets0);
      crypto.getRandomValues(secrets1);
      
      privateKey.push([secrets0, secrets1]);
      
      const hash0 = await sha256(secrets0);
      const hash1 = await sha256(secrets1);
      publicKey.push([hash0, hash1]);
    }
    
    return { privateKey, publicKey };
  }
  
  async function sha256(data) {
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return new Uint8Array(hashBuffer);
  }
  
  function arrayToHex(arr) {
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  
  async function hashMessage(msg) {
    const encoder = new TextEncoder();
    const data = encoder.encode(msg);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = new Uint8Array(hashBuffer);
    const bits = [];
    for (let i = 0; i < 8; i++) {
      bits.push((hashArray[0] >> (7 - i)) & 1);
    }
    return bits;
  }
  
  async function signLamport(msg, key) {
    const msgBits = await hashMessage(msg);
    const signature = [];
    
    for (let i = 0; i < 8; i++) {
      const bit = msgBits[i];
      signature.push(key.privateKey[i][bit]);
    }
    
    return { signature, msgBits };
  }
  
  async function verifyLamport(msg, sig, pubKey) {
    const msgBits = await hashMessage(msg);
    
    for (let i = 0; i < 8; i++) {
      const bit = msgBits[i];
      const sigHash = await sha256(sig.signature[i]);
      const expectedHash = pubKey[i][bit];
      
      if (arrayToHex(sigHash) !== arrayToHex(expectedHash)) {
        return false;
      }
    }
    
    return true;
  }
  
  // Initialize Lamport
  (async () => {
    lamportKey = await generateLamportKey();
    container.querySelector('#lamport-status').innerHTML = `
      <strong>Key generated!</strong><br>
      Private key: 8 × 2 × 16 bytes = 256 bytes<br>
      Public key: 8 × 2 × 32 bytes = 512 bytes (SHA-256 hashes)
    `;
    container.querySelector('#lamport-sign-section').style.display = 'block';
  })();
  
  container.querySelector('#lamport-sign-btn').addEventListener('click', async () => {
    const msg = container.querySelector('#lamport-message').value;
    lamportMessage = msg;
    lamportSig = await signLamport(msg, lamportKey);
    
    const sigHex = lamportSig.signature.map(s => arrayToHex(s).substring(0, 8) + '...').join('<br>');
    container.querySelector('#lamport-sign-result').innerHTML = `
      <strong>Signed!</strong><br>
      Message hash (first 8 bits): ${lamportSig.msgBits.join('')}<br>
      Signature (8 secrets, truncated):<br>${sigHex}
    `;
    
    container.querySelector('#lamport-verify-section').style.display = 'block';
    container.querySelector('#lamport-reuse-section').style.display = 'block';
    container.querySelector('#lamport-reset-btn').style.display = 'inline-block';
  });
  
  container.querySelector('#lamport-verify-btn').addEventListener('click', async () => {
    const valid = await verifyLamport(lamportMessage, lamportSig, lamportKey.publicKey);
    
    if (valid) {
      container.querySelector('#lamport-verify-result').innerHTML = `
        <strong style="color: #EEFF41;">✓ Signature valid!</strong><br>
        Each revealed secret hashes to the expected public key value.
      `;
    } else {
      container.querySelector('#lamport-verify-result').innerHTML = `
        <span class="crypto-error">✗ Signature invalid</span>
      `;
    }
  });
  
  container.querySelector('#lamport-sign2-btn').addEventListener('click', () => {
    container.querySelector('#lamport-reuse-result').innerHTML = `
      <strong>⚠ Warning: Key reuse!</strong><br>
      Signing two messages with the same Lamport key leaks secrets.<br>
      An attacker can combine the revealed secrets and forge signatures for new messages.<br>
      <span class="crypto-error">This is why Lamport signatures are one-time only.</span>
    `;
  });
  
  container.querySelector('#lamport-reset-btn').addEventListener('click', async () => {
    lamportKey = await generateLamportKey();
    lamportSig = null;
    lamportMessage = null;
    
    container.querySelector('#lamport-status').innerHTML = `
      <strong>New key generated!</strong><br>
      Private key: 8 × 2 × 16 bytes = 256 bytes<br>
      Public key: 8 × 2 × 32 bytes = 512 bytes (SHA-256 hashes)
    `;
    
    container.querySelector('#lamport-sign-result').innerHTML = '';
    container.querySelector('#lamport-verify-result').innerHTML = '';
    container.querySelector('#lamport-reuse-result').innerHTML = '';
    container.querySelector('#lamport-verify-section').style.display = 'none';
    container.querySelector('#lamport-reuse-section').style.display = 'none';
    container.querySelector('#lamport-reset-btn').style.display = 'none';
  });
  
  return () => {};
}
