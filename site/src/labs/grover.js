export function createGroverLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  const numItems = 8;
  const marked = 5; // Index of marked item
  let iteration = 0;
  const maxIterations = Math.floor(Math.PI / 4 * Math.sqrt(numItems));
  
  container.innerHTML = `
    <div class="lab grover-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Grover\'s Algorithm</div>' : ''}
      <div class="grover-explanation">
        <p>Grover's algorithm searches ${numItems} items. The marked item is #${marked}. Watch the amplitude grow!</p>
      </div>
      <div class="amplitude-display" id="grover-amps"></div>
      <div class="lab-controls">
        <button class="btn btn-primary" id="grover-step">Step (iteration ${iteration})</button>
        <button class="btn btn-quiet" id="grover-reset">Reset</button>
        <div class="lab-readout">
          <div>Iteration: <span id="grover-iter">0</span> / ~${maxIterations}</div>
          <div>Marked prob: <span id="grover-prob">12.5%</span></div>
        </div>
      </div>
      ${!presentMode ? '<button class="btn btn-small btn-quiet" id="grover-present">Present Mode</button>' : ''}
    </div>
  `;
  
  let amplitudes = new Array(numItems).fill(1 / Math.sqrt(numItems));
  
  function groverIteration() {
    // Oracle: flip sign of marked item
    amplitudes[marked] *= -1;
    
    // Inversion about mean
    const mean = amplitudes.reduce((a, b) => a + b, 0) / numItems;
    for (let i = 0; i < numItems; i++) {
      amplitudes[i] = 2 * mean - amplitudes[i];
    }
    
    iteration++;
    updateDisplay();
  }
  
  function reset() {
    amplitudes = new Array(numItems).fill(1 / Math.sqrt(numItems));
    iteration = 0;
    updateDisplay();
  }
  
  function updateDisplay() {
    const probs = amplitudes.map(a => a * a);
    const maxProb = Math.max(...probs);
    
    const html = probs.map((p, i) => {
      const height = (p / maxProb) * 100;
      const isMarked = i === marked;
      return `
        <div class="grover-bar ${isMarked ? 'marked' : ''}">
          <div class="grover-bar-fill" style="height:${Math.max(0, height)}%"></div>
          <div class="grover-bar-label">${i}</div>
          <div class="grover-bar-value">${(p * 100).toFixed(1)}%</div>
        </div>
      `;
    }).join('');
    
    container.querySelector('#grover-amps').innerHTML = html;
    container.querySelector('#grover-iter').textContent = iteration;
    container.querySelector('#grover-prob').textContent = `${(probs[marked] * 100).toFixed(1)}%`;
    container.querySelector('#grover-step').textContent = `Step (iteration ${iteration})`;
  }
  
  container.querySelector('#grover-step').addEventListener('click', () => {
    if (iteration < maxIterations + 2) {
      groverIteration();
    }
  });
  
  container.querySelector('#grover-reset').addEventListener('click', reset);
  
  const presentBtn = container.querySelector('#grover-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
  
  updateDisplay();
}
