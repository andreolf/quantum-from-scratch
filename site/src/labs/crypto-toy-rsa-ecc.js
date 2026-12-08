/**
 * Lab L15: Toy RSA and ECC
 * Interactive toy RSA with 2-digit primes and toy ECC on a small curve.
 * Mobile-first, tap-based, real maths.
 */

export function mountRSAECCLab(container) {
  const html = `
    <div class="lab-crypto-toy">
      <div class="lab-tabs">
        <button class="lab-tab active" data-tab="rsa">Toy RSA</button>
        <button class="lab-tab" data-tab="ecc">Toy ECC</button>
      </div>

      <div id="rsa-tab" class="lab-tab-content">
        <div class="lab-section">
          <h3>RSA with 2-digit primes</h3>
          <p>Pick two primes p and q (11-97):</p>
          <div class="lab-prime-grid">
            <button class="lab-prime-btn" data-p="61">61</button>
            <button class="lab-prime-btn" data-p="53">53</button>
            <button class="lab-prime-btn" data-p="47">47</button>
            <button class="lab-prime-btn" data-p="43">43</button>
            <button class="lab-prime-btn" data-p="41">41</button>
            <button class="lab-prime-btn" data-p="37">37</button>
            <button class="lab-prime-btn" data-p="31">31</button>
            <button class="lab-prime-btn" data-p="29">29</button>
            <button class="lab-prime-btn" data-p="23">23</button>
            <button class="lab-prime-btn" data-p="19">19</button>
            <button class="lab-prime-btn" data-p="17">17</button>
            <button class="lab-prime-btn" data-p="13">13</button>
            <button class="lab-prime-btn" data-p="11">11</button>
          </div>
          <div class="lab-status" id="rsa-status"></div>
        </div>

        <div class="lab-section" id="rsa-encrypt-section" style="display:none;">
          <h3>Encrypt & Decrypt</h3>
          <div id="rsa-keys"></div>
          <div class="lab-input-row">
            <label>Message m (< N):</label>
            <input type="number" id="rsa-message" min="2" max="1000" value="42">
            <button class="lab-btn" id="rsa-encrypt-btn">Encrypt</button>
          </div>
          <div class="lab-result" id="rsa-result"></div>
          <button class="lab-btn" id="rsa-decrypt-btn" style="display:none;">Decrypt</button>
          <div class="lab-result" id="rsa-decrypt-result"></div>
        </div>

        <div class="lab-section" id="rsa-factor-section" style="display:none;">
          <h3>Brute-force factoring</h3>
          <p>An attacker tries every divisor of N:</p>
          <button class="lab-btn" id="rsa-factor-btn">Factor N</button>
          <div class="lab-result" id="rsa-factor-result"></div>
        </div>
      </div>

      <div id="ecc-tab" class="lab-tab-content" style="display:none;">
        <div class="lab-section">
          <h3>Elliptic curve: y² = x³ + 2x + 3 (mod 97)</h3>
          <p>Tap to add point P to itself (scalar multiplication):</p>
          <div class="lab-status" id="ecc-status">P = (3, 6)</div>
          <div class="lab-buttons">
            <button class="lab-btn" id="ecc-double">2P</button>
            <button class="lab-btn" id="ecc-add3">3P</button>
            <button class="lab-btn" id="ecc-add5">5P</button>
            <button class="lab-btn" id="ecc-add13">13P</button>
            <button class="lab-btn" id="ecc-reset">Reset</button>
          </div>
          <div class="lab-result" id="ecc-result"></div>
        </div>

        <div class="lab-section">
          <h3>Discrete log: find k</h3>
          <p>Given Q = kP, brute-force k by trying k = 1, 2, 3, ...</p>
          <div class="lab-input-row">
            <label>Target Q (x, y):</label>
            <input type="number" id="dlog-x" placeholder="x" value="88" style="width: 60px;">
            <input type="number" id="dlog-y" placeholder="y" value="51" style="width: 60px;">
            <button class="lab-btn" id="dlog-btn">Find k</button>
          </div>
          <div class="lab-result" id="dlog-result"></div>
        </div>

        <div class="lab-section">
          <h3>Key size vs brute-force cost</h3>
          <div id="ecc-chart" class="lab-chart"></div>
          <p class="lab-note">Chart shows how brute-force cost (2^(bits/2) for ECDLP) explodes with key size. Shor's period-finding doesn't care about key size (polynomial time).</p>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  let rsaState = { p: null, q: null, N: null, e: 17, d: null, phi: null, ciphertext: null };
  let eccState = { x: 3, y: 6, k: 1 };
  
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
  
  // RSA: Prime selection
  let primeCount = 0;
  container.querySelectorAll('.lab-prime-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = parseInt(btn.getAttribute('data-p'));
      btn.classList.add('active');
      btn.disabled = true;
      
      if (primeCount === 0) {
        rsaState.p = p;
        primeCount = 1;
        container.querySelector('#rsa-status').innerHTML = `p = ${p}. Pick another prime for q.`;
      } else if (primeCount === 1) {
        rsaState.q = p;
        primeCount = 2;
        setupRSA();
      }
    });
  });
  
  function setupRSA() {
    const { p, q } = rsaState;
    rsaState.N = p * q;
    rsaState.phi = (p - 1) * (q - 1);
    rsaState.d = modInverse(rsaState.e, rsaState.phi);
    
    container.querySelector('#rsa-status').innerHTML = `
      <strong>RSA key generated:</strong><br>
      N = ${p} × ${q} = ${rsaState.N}<br>
      φ(N) = ${p - 1} × ${q - 1} = ${rsaState.phi}<br>
      Public: (N=${rsaState.N}, e=${rsaState.e})<br>
      Private: d = ${rsaState.d}
    `;
    
    container.querySelector('#rsa-encrypt-section').style.display = 'block';
    container.querySelector('#rsa-factor-section').style.display = 'block';
    container.querySelector('#rsa-message').max = rsaState.N - 1;
  }
  
  // RSA: Encrypt
  container.querySelector('#rsa-encrypt-btn').addEventListener('click', () => {
    const m = parseInt(container.querySelector('#rsa-message').value);
    if (m >= rsaState.N) {
      container.querySelector('#rsa-result').innerHTML = '<span class="lab-error">Error: m must be < N</span>';
      return;
    }
    rsaState.ciphertext = modPow(m, rsaState.e, rsaState.N);
    container.querySelector('#rsa-result').innerHTML = `
      Ciphertext: c = ${m}<sup>${rsaState.e}</sup> mod ${rsaState.N} = <strong>${rsaState.ciphertext}</strong>
    `;
    container.querySelector('#rsa-decrypt-btn').style.display = 'inline-block';
  });
  
  // RSA: Decrypt
  container.querySelector('#rsa-decrypt-btn').addEventListener('click', () => {
    const m = modPow(rsaState.ciphertext, rsaState.d, rsaState.N);
    container.querySelector('#rsa-decrypt-result').innerHTML = `
      Decrypted: m = ${rsaState.ciphertext}<sup>${rsaState.d}</sup> mod ${rsaState.N} = <strong>${m}</strong> ✓
    `;
  });
  
  // RSA: Factor
  container.querySelector('#rsa-factor-btn').addEventListener('click', () => {
    const N = rsaState.N;
    let trials = 0;
    let factor = null;
    for (let i = 2; i <= Math.sqrt(N); i++) {
      trials++;
      if (N % i === 0) {
        factor = i;
        break;
      }
    }
    container.querySelector('#rsa-factor-result').innerHTML = `
      Tried ${trials} divisors. Found: N = ${factor} × ${N / factor}<br>
      For 2048-bit N, this would take ~2<sup>112</sup> trials (infeasible).<br>
      Shor's algorithm: ~10<sup>9</sup> quantum gates (achievable with ~1M qubits).
    `;
  });
  
  // ECC: Point operations
  const P = { x: 3, y: 6 };
  container.querySelector('#ecc-double').addEventListener('click', () => multiplyPoint(2));
  container.querySelector('#ecc-add3').addEventListener('click', () => multiplyPoint(3));
  container.querySelector('#ecc-add5').addEventListener('click', () => multiplyPoint(5));
  container.querySelector('#ecc-add13').addEventListener('click', () => multiplyPoint(13));
  container.querySelector('#ecc-reset').addEventListener('click', () => {
    eccState = { x: 3, y: 6, k: 1 };
    container.querySelector('#ecc-status').innerHTML = 'P = (3, 6)';
    container.querySelector('#ecc-result').innerHTML = '';
  });
  
  function multiplyPoint(k) {
    const Q = scalarMult(P, k, 97);
    eccState = { ...Q, k };
    container.querySelector('#ecc-status').innerHTML = `${k}P = (${Q.x}, ${Q.y})`;
    container.querySelector('#ecc-result').innerHTML = `
      Computed by repeated doubling and addition (fast: O(log k) operations).<br>
      For 256-bit curves, this is ~256 point operations.
    `;
  }
  
  // ECC: Discrete log
  container.querySelector('#dlog-btn').addEventListener('click', () => {
    const Qx = parseInt(container.querySelector('#dlog-x').value);
    const Qy = parseInt(container.querySelector('#dlog-y').value);
    
    let found = false;
    let k = 1;
    for (k = 1; k < 100; k++) {
      const R = scalarMult(P, k, 97);
      if (R.x === Qx && R.y === Qy) {
        found = true;
        break;
      }
    }
    
    if (found) {
      container.querySelector('#dlog-result').innerHTML = `
        Found: k = ${k} (tried ${k} values).<br>
        For 256-bit curves, brute force takes ~2<sup>128</sup> operations (infeasible).<br>
        Shor's algorithm: polynomial time (breaks all ECDLP).
      `;
    } else {
      container.querySelector('#dlog-result').innerHTML = '<span class="lab-error">Not found (k > 100 or invalid point)</span>';
    }
  });
  
  // ECC: Chart
  const chartData = [
    { bits: 160, classical: 80, quantum: 10 },
    { bits: 256, classical: 128, quantum: 15 },
    { bits: 384, classical: 192, quantum: 20 }
  ];
  
  let chartHTML = '<table class="lab-table"><tr><th>Key size</th><th>Classical (bits)</th><th>Quantum (Shor)</th></tr>';
  chartData.forEach(d => {
    chartHTML += `<tr><td>${d.bits}-bit</td><td>2<sup>${d.classical}</sup> ops</td><td>Polynomial</td></tr>`;
  });
  chartHTML += '</table>';
  container.querySelector('#ecc-chart').innerHTML = chartHTML;
}

// Utility functions
function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

function modInverse(a, m) {
  let [old_r, r] = [a, m];
  let [old_s, s] = [1, 0];
  
  while (r !== 0) {
    const q = Math.floor(old_r / r);
    [old_r, r] = [r, old_r - q * r];
    [old_s, s] = [s, old_s - q * s];
  }
  
  return old_s < 0 ? old_s + m : old_s;
}

function modPow(base, exp, mod) {
  let result = 1;
  base = base % mod;
  while (exp > 0) {
    if (exp % 2 === 1) result = (result * base) % mod;
    exp = Math.floor(exp / 2);
    base = (base * base) % mod;
  }
  return result;
}

// Elliptic curve: y^2 = x^3 + 2x + 3 (mod 97)
function pointDouble(P, p) {
  const { x, y } = P;
  const a = 2;
  const lambda = (3 * x * x + a) * modInverse(2 * y, p) % p;
  const x3 = (lambda * lambda - 2 * x) % p;
  const y3 = (lambda * (x - x3) - y) % p;
  return { x: (x3 + p) % p, y: (y3 + p) % p };
}

function pointAdd(P, Q, p) {
  if (P.x === Q.x && P.y === Q.y) return pointDouble(P, p);
  const lambda = ((Q.y - P.y) * modInverse((Q.x - P.x + p) % p, p)) % p;
  const x3 = (lambda * lambda - P.x - Q.x) % p;
  const y3 = (lambda * (P.x - x3) - P.y) % p;
  return { x: (x3 + p) % p, y: (y3 + p) % p };
}

function scalarMult(P, k, p) {
  if (k === 0) return null;
  if (k === 1) return P;
  if (k === 2) return pointDouble(P, p);
  
  let R = P;
  let Q = pointDouble(P, p);
  k -= 2;
  
  while (k > 0) {
    if (k % 2 === 1) R = pointAdd(R, P, p);
    if (k > 1) P = pointDouble(P, p);
    k = Math.floor(k / 2);
  }
  
  return pointAdd(R, Q, p);
}
