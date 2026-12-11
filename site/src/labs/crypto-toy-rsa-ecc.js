/**
 * Lab L15: Toy RSA and ECC
 * Interactive toy RSA with 2-digit primes and toy ECC on a small curve.
 * Mobile-first, tap-based, real maths. Styled to match R1 labs.
 */

export function mountRSAECCLab(container) {
  const html = `
    <div class="lab crypto-lab">
      <div class="crypto-tabs">
        <button class="crypto-tab active" data-tab="rsa">Toy RSA</button>
        <button class="crypto-tab" data-tab="ecc">Toy ECC</button>
      </div>

      <div id="rsa-tab" class="crypto-tab-content">
        <div class="crypto-section">
          <h3>RSA with 2-digit primes</h3>
          <p>Pick two primes p and q (11-97):</p>
          <div class="crypto-prime-grid">
            <button class="crypto-btn prime-btn" data-p="61">61</button>
            <button class="crypto-btn prime-btn" data-p="53">53</button>
            <button class="crypto-btn prime-btn" data-p="47">47</button>
            <button class="crypto-btn prime-btn" data-p="43">43</button>
            <button class="crypto-btn prime-btn" data-p="41">41</button>
            <button class="crypto-btn prime-btn" data-p="37">37</button>
            <button class="crypto-btn prime-btn" data-p="31">31</button>
            <button class="crypto-btn prime-btn" data-p="29">29</button>
            <button class="crypto-btn prime-btn" data-p="23">23</button>
            <button class="crypto-btn prime-btn" data-p="19">19</button>
            <button class="crypto-btn prime-btn" data-p="17">17</button>
            <button class="crypto-btn prime-btn" data-p="13">13</button>
            <button class="crypto-btn prime-btn" data-p="11">11</button>
          </div>
          <div class="crypto-status" id="rsa-status">Tap a prime for p, then another for q.</div>
        </div>

        <div class="crypto-section" id="rsa-encrypt-section" style="display:none;">
          <h3>Encrypt & Decrypt</h3>
          <div id="rsa-keys" class="crypto-keys"></div>
          <div class="crypto-input-row">
            <label>Message m (< N):</label>
            <input type="number" id="rsa-message" min="2" max="1000" value="42">
            <button class="crypto-btn" id="rsa-encrypt-btn">Encrypt</button>
          </div>
          <div class="crypto-result" id="rsa-result"></div>
          <button class="crypto-btn" id="rsa-decrypt-btn" style="display:none;">Decrypt</button>
          <div class="crypto-result" id="rsa-decrypt-result"></div>
        </div>

        <div class="crypto-section" id="rsa-factor-section" style="display:none;">
          <h3>Brute-force factoring</h3>
          <p>An attacker tries every divisor of N:</p>
          <button class="crypto-btn" id="rsa-factor-btn">Factor N</button>
          <div class="crypto-result" id="rsa-factor-result"></div>
        </div>
      </div>

      <div id="ecc-tab" class="crypto-tab-content" style="display:none;">
        <div class="crypto-section">
          <h3>Elliptic curve: y² = x³ + x + 6 (mod 97)</h3>
          <p>Tap to add point P to itself (scalar multiplication):</p>
          <div class="crypto-status" id="ecc-status">P = (3, 6)</div>
          <div class="crypto-buttons">
            <button class="crypto-btn" id="ecc-double">2P</button>
            <button class="crypto-btn" id="ecc-add3">3P</button>
            <button class="crypto-btn" id="ecc-add5">5P</button>
            <button class="crypto-btn" id="ecc-add13">13P</button>
            <button class="crypto-btn" id="ecc-reset">Reset</button>
          </div>
          <div class="crypto-result" id="ecc-result"></div>
        </div>

        <div class="crypto-section">
          <h3>Discrete log: find k</h3>
          <p>Given Q = kP, brute-force k by trying k = 1, 2, 3, ...</p>
          <div class="crypto-input-row">
            <label>Target Q (x, y):</label>
            <input type="number" id="dlog-x" placeholder="x" value="1">
            <input type="number" id="dlog-y" placeholder="y" value="43">
            <button class="crypto-btn" id="dlog-btn">Find k</button>
          </div>
          <div class="crypto-result" id="dlog-result"></div>
        </div>

        <div class="crypto-section">
          <h3>Key size vs brute-force cost</h3>
          <div id="ecc-chart" class="crypto-chart"></div>
          <p class="crypto-note">Chart shows how brute-force cost (2^(bits/2) for ECDLP) explodes with key size. Shor's period-finding doesn't care about key size (polynomial time).</p>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  let rsaState = { p: null, q: null, N: null, e: 17, d: null, phi: null, ciphertext: null };
  let eccState = { x: 3, y: 6, k: 1 };
  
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
  
  // RSA: Prime selection
  let primeCount = 0;
  container.querySelectorAll('.prime-btn').forEach(btn => {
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
    if (m >= rsaState.N || m < 2) {
      container.querySelector('#rsa-result').innerHTML = `<span class="crypto-error">Message must be in [2, ${rsaState.N - 1}]</span>`;
      return;
    }
    rsaState.ciphertext = modExp(m, rsaState.e, rsaState.N);
    container.querySelector('#rsa-result').innerHTML = `
      <strong>Encrypted:</strong> c = ${m}^${rsaState.e} mod ${rsaState.N} = ${rsaState.ciphertext}
    `;
    container.querySelector('#rsa-decrypt-btn').style.display = 'inline-block';
  });
  
  // RSA: Decrypt
  container.querySelector('#rsa-decrypt-btn').addEventListener('click', () => {
    const decrypted = modExp(rsaState.ciphertext, rsaState.d, rsaState.N);
    container.querySelector('#rsa-decrypt-result').innerHTML = `
      <strong>Decrypted:</strong> m' = ${rsaState.ciphertext}^${rsaState.d} mod ${rsaState.N} = ${decrypted}
    `;
  });
  
  // RSA: Factor
  container.querySelector('#rsa-factor-btn').addEventListener('click', () => {
    const N = rsaState.N;
    const startTime = performance.now();
    let steps = 0;
    for (let i = 2; i <= Math.sqrt(N); i++) {
      steps++;
      if (N % i === 0) {
        const endTime = performance.now();
        container.querySelector('#rsa-factor-result').innerHTML = `
          <strong>Factored!</strong> ${N} = ${i} × ${N / i}<br>
          Tried ${steps} divisors in ${(endTime - startTime).toFixed(1)} ms<br>
          <span class="crypto-error">Your private key d = ${rsaState.d} is now compromised!</span>
        `;
        return;
      }
    }
  });
  
  // ECC: Point addition
  const a = 1, b = 6, p = 97; // same toy curve as lessons 14.4 and 14.5
  
  function eccAdd(P, Q) {
    if (!P) return Q;
    if (!Q) return P;
    if (P.x === Q.x && P.y === Q.y) {
      const s = ((3 * P.x * P.x + a) * modInverse(2 * P.y, p)) % p;
      const x3 = (s * s - 2 * P.x) % p;
      const y3 = (s * (P.x - x3) - P.y) % p;
      return { x: (x3 + p) % p, y: (y3 + p) % p };
    } else if (P.x === Q.x) {
      return null;
    } else {
      const s = ((Q.y - P.y) * modInverse((Q.x - P.x + p) % p, p)) % p;
      const x3 = (s * s - P.x - Q.x) % p;
      const y3 = (s * (P.x - x3) - P.y) % p;
      return { x: (x3 + p) % p, y: (y3 + p) % p };
    }
  }
  
  function eccMul(P, k) {
    if (k === 0) return null;
    let R = null;
    for (let i = 0; i < k; i++) {
      R = eccAdd(R, P);
      // If we hit point at infinity before completing k additions
      if (R === null && i < k - 1) {
        return null;
      }
    }
    return R;
  }
  
  const basePoint = { x: 3, y: 6 }; // Generator point with prime order 29
  
  container.querySelector('#ecc-double').addEventListener('click', () => {
    eccState.k = 2;
    const Q = eccMul(basePoint, 2);
    if (Q) {
      eccState.x = Q.x;
      eccState.y = Q.y;
      container.querySelector('#ecc-status').textContent = `2P = (${Q.x}, ${Q.y})`;
      container.querySelector('#ecc-result').innerHTML = '';
    } else {
      container.querySelector('#ecc-status').textContent = `2P = O (point at infinity)`;
      container.querySelector('#ecc-result').innerHTML = '<span class="crypto-error">Hit point at infinity</span>';
    }
  });
  
  container.querySelector('#ecc-add3').addEventListener('click', () => {
    eccState.k = 3;
    const Q = eccMul(basePoint, 3);
    if (Q) {
      eccState.x = Q.x;
      eccState.y = Q.y;
      container.querySelector('#ecc-status').textContent = `3P = (${Q.x}, ${Q.y})`;
      container.querySelector('#ecc-result').innerHTML = '';
    } else {
      container.querySelector('#ecc-status').textContent = `3P = O (point at infinity)`;
      container.querySelector('#ecc-result').innerHTML = '<span class="crypto-error">Hit point at infinity</span>';
    }
  });
  
  container.querySelector('#ecc-add5').addEventListener('click', () => {
    eccState.k = 5;
    const Q = eccMul(basePoint, 5);
    if (Q) {
      eccState.x = Q.x;
      eccState.y = Q.y;
      container.querySelector('#ecc-status').textContent = `5P = (${Q.x}, ${Q.y})`;
      container.querySelector('#ecc-result').innerHTML = '';
    } else {
      container.querySelector('#ecc-status').textContent = `5P = O (point at infinity)`;
      container.querySelector('#ecc-result').innerHTML = '<span class="crypto-error">Hit point at infinity</span>';
    }
  });
  
  container.querySelector('#ecc-add13').addEventListener('click', () => {
    eccState.k = 13;
    const Q = eccMul(basePoint, 13);
    if (Q) {
      eccState.x = Q.x;
      eccState.y = Q.y;
      container.querySelector('#ecc-status').textContent = `13P = (${Q.x}, ${Q.y})`;
      container.querySelector('#ecc-result').innerHTML = '';
    } else {
      container.querySelector('#ecc-status').textContent = `13P = O (point at infinity)`;
      container.querySelector('#ecc-result').innerHTML = '<span class="crypto-error">Hit point at infinity</span>';
    }
  });
  
  container.querySelector('#ecc-reset').addEventListener('click', () => {
    eccState.k = 1;
    eccState.x = 17;
    eccState.y = 10;
    container.querySelector('#ecc-status').textContent = `P = (3, 6)`;
    container.querySelector('#ecc-result').innerHTML = '';
  });
  
  // Discrete log
  container.querySelector('#dlog-btn').addEventListener('click', () => {
    const targetX = parseInt(container.querySelector('#dlog-x').value, 10);
    const targetY = parseInt(container.querySelector('#dlog-y').value, 10);
    
    for (let k = 1; k <= 100; k++) {
      const Q = eccMul(basePoint, k);
      if (Q && Q.x === targetX && Q.y === targetY) {
        container.querySelector('#dlog-result').innerHTML = `
          Found k = ${k}<br>
          Verification: ${k}P = (${Q.x}, ${Q.y})<br>
          <span style="color: #EEFF41;">Brute-force took ${k} additions</span>
        `;
        return;
      }
      // If we hit infinity, the point can't be found beyond this
      if (Q === null) {
        container.querySelector('#dlog-result').innerHTML = `<span class="crypto-error">Generator has order ${k}, target not reachable</span>`;
        return;
      }
    }
    
    container.querySelector('#dlog-result').innerHTML = `<span class="crypto-error">Not found in first 100 multiples</span>`;
  });
  
  // Render chart
  const chartData = [
    { bits: 112, classical: 56, quantum: 56 },
    { bits: 128, classical: 64, quantum: 64 },
    { bits: 192, classical: 96, quantum: 96 },
    { bits: 256, classical: 128, quantum: 128 }
  ];
  
  const chartHTML = chartData.map(d => `
    <div class="crypto-chart-row">
      <div class="crypto-chart-label">${d.bits}-bit key</div>
      <div class="crypto-chart-bar">
        <div class="crypto-chart-fill" style="width: ${d.classical / 128 * 100}%"></div>
      </div>
      <div class="crypto-chart-value">2^${d.classical} ops</div>
    </div>
  `).join('');
  
  container.querySelector('#ecc-chart').innerHTML = chartHTML + `
    <p class="crypto-note" style="margin-top: 1rem;">Shor's algorithm: polynomial time (not exponential), so key size doesn't help.</p>
  `;
  
  // Math helpers
  function modExp(base, exp, mod) {
    let result = 1;
    base = base % mod;
    while (exp > 0) {
      if (exp % 2 === 1) result = (result * base) % mod;
      exp = Math.floor(exp / 2);
      base = (base * base) % mod;
    }
    return result;
  }
  
  function modInverse(a, m) {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
      if ((a * x) % m === 1) return x;
    }
    return 1;
  }
  
  return () => {};
}
