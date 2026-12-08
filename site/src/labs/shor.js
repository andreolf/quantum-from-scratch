export function createShorLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  const N = 15; // Number to factor
  const validAs = [2, 4, 7, 8, 11, 13]; // Coprime to 15
  
  container.innerHTML = `
    <div class="lab shor-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Shor\'s Algorithm: Factor 15</div>' : ''}
      <div class="shor-explanation">
        <p>Shor's algorithm factors N=${N}. Choose a coprime to 15, find its period, then get the factors.</p>
      </div>
      <div class="shor-steps">
        <div class="shor-step">
          <h4>Step 1: Choose a</h4>
          <select id="shor-a">
            ${validAs.map(a => `<option value="${a}">${a}</option>`).join('')}
          </select>
        </div>
        <div class="shor-step">
          <h4>Step 2: Find period r</h4>
          <button class="btn btn-primary" id="shor-find-period">Run quantum period finding</button>
          <div id="shor-period-result"></div>
        </div>
        <div class="shor-step">
          <h4>Step 3: Compute factors</h4>
          <div id="shor-factors"></div>
        </div>
      </div>
      ${!presentMode ? '<button class="btn btn-small btn-quiet" id="shor-present">Present Mode</button>' : ''}
    </div>
  `;
  
  function findPeriod(a) {
    // Classical simulation of period finding
    let x = 1;
    for (let r = 1; r <= N; r++) {
      x = (x * a) % N;
      if (x === 1) return r;
    }
    return -1;
  }
  
  function gcd(a, b) {
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  }
  
  container.querySelector('#shor-find-period').addEventListener('click', () => {
    const a = parseInt(container.querySelector('#shor-a').value);
    const r = findPeriod(a);
    
    const periodResult = container.querySelector('#shor-period-result');
    periodResult.innerHTML = `
      <div class="result-box">
        Period r = ${r}
        <div class="result-detail">
          ${a}<sup>0</sup> mod 15 = 1<br/>
          ${a}<sup>1</sup> mod 15 = ${(a ** 1) % N}<br/>
          ${a}<sup>2</sup> mod 15 = ${(a ** 2) % N}<br/>
          ${a}<sup>3</sup> mod 15 = ${(a ** 3) % N}<br/>
          ${a}<sup>4</sup> mod 15 = ${(a ** 4) % N}
        </div>
      </div>
    `;
    
    const factorsDiv = container.querySelector('#shor-factors');
    
    if (r % 2 !== 0) {
      factorsDiv.innerHTML = '<div class="result-box error">r is odd. Try another a.</div>';
      return;
    }
    
    const halfPower = Math.pow(a, r / 2);
    const factor1 = gcd(halfPower - 1, N);
    const factor2 = gcd(halfPower + 1, N);
    
    if (factor1 === 1 || factor1 === N || factor2 === 1 || factor2 === N) {
      factorsDiv.innerHTML = '<div class="result-box error">Trivial factors. Try another a.</div>';
      return;
    }
    
    factorsDiv.innerHTML = `
      <div class="result-box success">
        <div class="success-title">✓ Found factors!</div>
        <div class="factor-calc">
          a<sup>r/2</sup> = ${a}<sup>${r/2}</sup> = ${halfPower}<br/>
          gcd(${halfPower} - 1, 15) = gcd(${halfPower - 1}, 15) = ${factor1}<br/>
          gcd(${halfPower} + 1, 15) = gcd(${halfPower + 1}, 15) = ${factor2}<br/>
          <strong>15 = ${factor1} × ${factor2}</strong>
        </div>
      </div>
    `;
  });
  
  const presentBtn = container.querySelector('#shor-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
}
