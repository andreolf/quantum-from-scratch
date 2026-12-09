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
          <canvas id="lattice-canvas" width="600" height="600" class="crypto-canvas lattice-canvas" role="img" aria-label="Lattice of points mod 13 with the secret s and your noisy samples"></canvas>
          <div class="lattice-legend"><span><i class="lg-secret"></i>Secret s</span><span><i class="lg-sample"></i>Sample vectors a</span></div>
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
          <p><strong>Quantum resistance:</strong> No known quantum algorithm breaks LWE. Quantum sieving only trims the best lattice attack from about 2<sup>0.292d</sup> to about 2<sup>0.257d</sup> steps in dimension d (<a href="https://arxiv.org/abs/2105.05608" target="_blank" rel="noopener">Chailloux and Loyer, 2021</a>), a modest saving that real parameter choices take into account.</p>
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
  const MAX_SAMPLES = 6;
  
  // Draw on a 2x backing store so the grid stays crisp; CSS scales it to the column width
  const S = 600;
  const PAD = 44;
  const cell = (S - PAD * 1.5) / (q - 1);
  const px = x => PAD + x * cell;
  const py = y => S - PAD - y * cell;

  function drawLattice() {
    ctx.clearRect(0, 0, S, S);

    // Lattice points (every integer pair mod q)
    ctx.fillStyle = '#3a3a3a';
    for (let i = 0; i < q; i++) {
      for (let j = 0; j < q; j++) {
        ctx.beginPath();
        ctx.arc(px(i), py(j), 2.5, 0, 2 * Math.PI);
        ctx.fill();
      }
    }

    // Axes and tick labels
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px(0), py(0));
    ctx.lineTo(px(q - 1), py(0));
    ctx.moveTo(px(0), py(0));
    ctx.lineTo(px(0), py(q - 1));
    ctx.stroke();
    ctx.fillStyle = '#8a8a8a';
    ctx.font = '20px Archivo, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let i = 0; i < q; i += 3) ctx.fillText(String(i), px(i), py(0) + 10);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let j = 0; j < q; j += 3) ctx.fillText(String(j), px(0) - 12, py(j));

    // Samples a, drawn as yellow vectors from the origin, numbered to match the equations
    samples.forEach((sm, idx) => {
      ctx.strokeStyle = 'rgba(238, 255, 65, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px(0), py(0));
      ctx.lineTo(px(sm.ax), py(sm.ay));
      ctx.stroke();
      ctx.fillStyle = '#EEFF41';
      ctx.beginPath();
      ctx.arc(px(sm.ax), py(sm.ay), 7, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = '#EEFF41';
      ctx.font = '600 18px Archivo, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1), px(sm.ax) + 11, py(sm.ay) - 11);
    });

    // Secret point: white with a yellow ring, so it stands out from the yellow samples
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#EEFF41';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(px(secret.x), py(secret.y), 10, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 22px Archivo, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('s', px(secret.x) + 14, py(secret.y) - 6);
  }

  drawLattice();
  
  container.querySelector('#lattice-sample').addEventListener('click', () => {
    if (samples.length >= MAX_SAMPLES) {
      container.querySelector('#lattice-result').innerHTML = `That's ${MAX_SAMPLES} samples, enough to see the pattern. Tap Reset to start again.`;
      return;
    }
    // Pick a fresh vector a: never (0, 0), never one we already have, so every sample is visible on the plot
    let a;
    do {
      a = { x: Math.floor(Math.random() * q), y: Math.floor(Math.random() * q) };
    } while ((a.x === 0 && a.y === 0) || samples.some(sm => sm.ax === a.x && sm.ay === a.y));
    const dotProduct = (a.x * secret.x + a.y * secret.y) % q;
    const noise = Math.random() < 0.5 ? -1 : 1;
    const b = (dotProduct + noise + q) % q;
    
    samples.push({ ax: a.x, ay: a.y, b });
    
    drawLattice();
    
    let statusHTML = `Samples: ${samples.length} of ${MAX_SAMPLES}<br>`;
    samples.forEach((s, i) => {
      statusHTML += `${i + 1}. ⟨(${s.ax}, ${s.ay}), s⟩ + e ≡ ${s.b} (mod ${q})<br>`;
    });
    container.querySelector('#lattice-status').innerHTML = statusHTML;
    container.querySelector('#lattice-result').innerHTML = '';
  });
  
  container.querySelector('#lattice-solve').addEventListener('click', () => {
    if (samples.length < 2) {
      container.querySelector('#lattice-result').innerHTML = '<span class="crypto-error">Need at least 2 samples</span>';
      return;
    }
    
    // Honest brute force: which (x, y) fit every sample if the noise is ±1?
    const fits = [];
    for (let x = 0; x < q; x++) {
      for (let y = 0; y < q; y++) {
        const ok = samples.every(sm => {
          const r = ((sm.ax * x + sm.ay * y - sm.b) % q + q) % q;
          return r === 1 || r === q - 1;
        });
        if (ok) fits.push(`(${x}, ${y})`);
      }
    }
    const shown = fits.slice(0, 6).join(', ') + (fits.length > 6 ? ', …' : '');
    container.querySelector('#lattice-result').innerHTML = `
      <strong>Brute force:</strong> I tried all ${q * q} candidates. ${fits.length} of them fit every sample with noise ±1: ${shown}.<br>
      At this toy size, brute force wins. Real LWE uses hundreds of dimensions and a much larger q, so there are far too many candidates to try, and the best known attacks (lattice reduction) still take exponential time, even on a quantum computer.
    `;
  });
  
  container.querySelector('#lattice-reset').addEventListener('click', () => {
    samples = [];
    drawLattice();
    container.querySelector('#lattice-status').innerHTML = 'Tap "Add sample" to generate noisy equations.';
    container.querySelector('#lattice-result').innerHTML = '';
  });
  
  // Start with a few samples so the plot has something to read on first view
  for (let k = 0; k < 3; k++) container.querySelector('#lattice-sample').click();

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
