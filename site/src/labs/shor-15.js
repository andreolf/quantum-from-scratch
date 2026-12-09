/**
 * Lab L09: Shor on 15
 * Interactive demonstration of Shor's algorithm factoring N=15.
 * User chooses a, finds the period r, then computes gcd(a^(r/2) ± 1, 15).
 */

export function initShorOn15(container) {
  const N = 15;
  
  const html = `
    <div class="lab-shor15">
      <div class="lab-controls">
        <div class="lab-section">
          <h3>Step 1: Choose a (coprime to 15)</h3>
          <div class="lab-buttons">
            <button class="lab-btn" data-a="2">a = 2</button>
            <button class="lab-btn" data-a="4">a = 4</button>
            <button class="lab-btn" data-a="7">a = 7</button>
            <button class="lab-btn" data-a="8">a = 8</button>
            <button class="lab-btn" data-a="11">a = 11</button>
            <button class="lab-btn" data-a="13">a = 13</button>
          </div>
          <div class="lab-info" id="shor15-chosen"></div>
        </div>

        <div class="lab-section" id="shor15-period-section" style="display: none;">
          <h3>Step 2: Find the period r</h3>
          <p>Compute a<sup>x</sup> mod 15 until you get 1 again:</p>
          <div id="shor15-powers" class="lab-powers"></div>
          <div class="lab-info" id="shor15-period-result"></div>
        </div>

        <div class="lab-section" id="shor15-factor-section" style="display: none;">
          <h3>Step 3: Compute factors</h3>
          <div id="shor15-factor-calc" class="lab-calc"></div>
          <div class="lab-result" id="shor15-factors"></div>
        </div>
      </div>

      <div class="lab-explanation">
        <h3>How it works</h3>
        <p><strong>Classical part:</strong> Choose random a < N, check gcd(a, N). If gcd > 1, done (found factor). Otherwise, find the period r of a<sup>x</sup> mod N.</p>
        <p><strong>Quantum part (simulated here):</strong> Quantum Fourier transform + phase estimation finds r in O(log²N) time. For N=15, we show the classical period-finding by brute force.</p>
        <p><strong>Factor extraction:</strong> If r is even and a<sup>r/2</sup> ≢ -1 (mod N), then gcd(a<sup>r/2</sup> ± 1, N) gives non-trivial factors.</p>
        <p><strong>Try a=7:</strong> Period r=4, so 7²=49≡4 (mod 15). gcd(4-1, 15)=gcd(3,15)=3. gcd(4+1,15)=gcd(5,15)=5. ∴ 15 = 3×5. ✓</p>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  let chosenA = null;
  
  // Step 1: Choose a
  container.querySelectorAll('[data-a]').forEach(btn => {
    btn.addEventListener('click', () => {
      chosenA = parseInt(btn.getAttribute('data-a'));
      
      // Clear previous state
      container.querySelectorAll('.lab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const chosenDiv = container.querySelector('#shor15-chosen');
      chosenDiv.innerHTML = `<strong>Chosen: a = ${chosenA}</strong>`;
      
      // Check gcd(a, N)
      const g = gcd(chosenA, N);
      if (g > 1) {
        chosenDiv.innerHTML += `<br>Lucky! gcd(${chosenA}, ${N}) = ${g}. That's a factor. 15 = ${g} × ${N/g}.`;
        container.querySelector('#shor15-period-section').style.display = 'none';
        container.querySelector('#shor15-factor-section').style.display = 'none';
        return;
      }
      
      // Show period-finding
      findPeriod(chosenA);
    });
  });
  
  function findPeriod(a) {
    const periodSection = container.querySelector('#shor15-period-section');
    periodSection.style.display = 'block';
    
    const powersDiv = container.querySelector('#shor15-powers');
    const resultDiv = container.querySelector('#shor15-period-result');
    
    let powers = [];
    let val = 1;
    for (let x = 0; x < 10; x++) {
      val = (val * a) % N;
      powers.push({ x: x + 1, val });
      if (val === 1 && x > 0) break;
    }
    
    const r = powers.length;
    
    let html = '<table class="lab-table"><tr><th>x</th><th>a<sup>x</sup> mod 15</th></tr>';
    powers.forEach(({ x, val }) => {
      html += `<tr><td>${x}</td><td>${a}<sup>${x}</sup> ≡ ${val} (mod 15)</td></tr>`;
    });
    html += '</table>';
    powersDiv.innerHTML = html;
    
    resultDiv.innerHTML = `<strong>Period: r = ${r}</strong>`;
    
    // Show factor extraction
    extractFactors(a, r);
  }
  
  function extractFactors(a, r) {
    const factorSection = container.querySelector('#shor15-factor-section');
    factorSection.style.display = 'block';
    
    const calcDiv = container.querySelector('#shor15-factor-calc');
    const factorsDiv = container.querySelector('#shor15-factors');
    
    if (r % 2 !== 0) {
      calcDiv.innerHTML = `<p>r = ${r} is odd. Shor's algorithm fails for this a. Try another a.</p>`;
      factorsDiv.innerHTML = '<p class="lab-error">No factors found (r is odd).</p>';
      return;
    }
    
    const halfR = r / 2;
    const aToHalfR = modPow(a, halfR, N);
    
    calcDiv.innerHTML = `
      <p>r = ${r} is even. Compute a<sup>r/2</sup> = ${a}<sup>${halfR}</sup> mod 15:</p>
      <p>${a}<sup>${halfR}</sup> ≡ ${aToHalfR} (mod 15)</p>
    `;
    
    if (aToHalfR === N - 1) {
      calcDiv.innerHTML += `<p>${aToHalfR} ≡ -1 (mod 15). Shor's algorithm fails for this a. Try another a.</p>`;
      factorsDiv.innerHTML = '<p class="lab-error">No factors found (a<sup>r/2</sup> ≡ -1).</p>';
      return;
    }
    
    const factor1 = gcd(aToHalfR - 1, N);
    const factor2 = gcd(aToHalfR + 1, N);
    
    calcDiv.innerHTML += `
      <p>Compute gcd(a<sup>r/2</sup> - 1, 15) and gcd(a<sup>r/2</sup> + 1, 15):</p>
      <ul>
        <li>gcd(${aToHalfR} - 1, 15) = gcd(${aToHalfR - 1}, 15) = <strong>${factor1}</strong></li>
        <li>gcd(${aToHalfR} + 1, 15) = gcd(${aToHalfR + 1}, 15) = <strong>${factor2}</strong></li>
      </ul>
    `;
    
    if (factor1 > 1 && factor1 < N) {
      factorsDiv.innerHTML = `<p class="lab-success">✓ Factors: 15 = ${factor1} × ${N / factor1}</p>`;
    } else if (factor2 > 1 && factor2 < N) {
      factorsDiv.innerHTML = `<p class="lab-success">✓ Factors: 15 = ${factor2} × ${N / factor2}</p>`;
    } else {
      factorsDiv.innerHTML = '<p class="lab-error">No non-trivial factors found. Try another a.</p>';
    }
  }
  
  function gcd(a, b) {
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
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
}
