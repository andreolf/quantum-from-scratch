/**
 * L07: Grover Amplitude Visualizer
 * Interactive demonstration of Grover's algorithm with:
 * - Adjustable N (4, 8, 16, 32, 64)
 * - Adjustable marked item
 * - Step-by-step oracle and diffusion
 * - Optimal iteration counter
 * - Overshoot visualization
 * - 2D rotation view
 * Mobile-first (390px), touch-friendly, Signal brand
 */

export function mountGroverLab(container) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  let N = 8;
  let marked = 5;
  let iteration = 0;
  let amplitudes = [];
  let showRotation = false;
  
  function getOptimalIterations() {
    return Math.round(Math.PI / 4 * Math.sqrt(N));
  }
  
  function reset() {
    amplitudes = new Array(N).fill(1 / Math.sqrt(N));
    iteration = 0;
    render();
  }
  
  function oracleStep() {
    amplitudes[marked] *= -1;
    render();
  }
  
  function diffusionStep() {
    const mean = amplitudes.reduce((a, b) => a + b, 0) / N;
    for (let i = 0; i < N; i++) {
      amplitudes[i] = 2 * mean - amplitudes[i];
    }
    iteration++;
    render();
  }
  
  function fullStep() {
    amplitudes[marked] *= -1;
    const mean = amplitudes.reduce((a, b) => a + b, 0) / N;
    for (let i = 0; i < N; i++) {
      amplitudes[i] = 2 * mean - amplitudes[i];
    }
    iteration++;
    render();
  }
  
  function render() {
    const optimal = getOptimalIterations();
    const probs = amplitudes.map(a => a * a);
    const maxProb = Math.max(...probs);
    
    // Amplitude bars
    const barsHTML = probs.map((p, i) => {
      const height = (p / maxProb) * 100;
      const isMarked = i === marked;
      const amp = amplitudes[i];
      const sign = amp >= 0 ? '+' : '−';
      return `
        <div class="grover-bar ${isMarked ? 'marked' : ''}">
          <div class="grover-bar-fill" style="height:${Math.max(0, height)}%"></div>
          <div class="grover-bar-label">${i}</div>
          <div class="grover-bar-value">${(p * 100).toFixed(1)}%</div>
          <div class="grover-bar-amp">${sign}${Math.abs(amp).toFixed(3)}</div>
        </div>
      `;
    }).join('');
    
    // 2D rotation view
    let rotationHTML = '';
    if (showRotation) {
      const theta = 2 * Math.asin(1 / Math.sqrt(N));
      const angle = (iteration + 0.5) * theta; // Current angle (starts at θ/2)
      const optimalAngle = (optimal + 0.5) * theta;
      
      // Geometry: horizontal is |s'⟩, vertical up is |w⟩
      // State starts at small angle θ/2 above horizontal, rotates toward vertical
      const x = Math.cos(angle) * 80;
      const y = -Math.sin(angle) * 80; // negative because SVG y increases downward
      const targetX = Math.cos(optimalAngle) * 80;
      const targetY = -Math.sin(optimalAngle) * 80;
      
      // Arc from initial position (angle = θ/2) to current
      const angle0 = 0.5 * theta;
      const x0 = Math.cos(angle0) * 80;
      const y0 = -Math.sin(angle0) * 80;
      const largeArc = (angle - angle0) > Math.PI ? 1 : 0;
      
      rotationHTML = `
        <div class="grover-rotation">
          <svg viewBox="-100 -100 200 200" class="grover-rotation-svg">
            <!-- Axes -->
            <line x1="-90" y1="0" x2="90" y2="0" stroke="#333" stroke-width="1" opacity="0.3"/>
            <line x1="0" y1="-90" x2="0" y2="90" stroke="#333" stroke-width="1" opacity="0.3"/>
            
            <!-- |s'⟩ axis (horizontal, unmarked superposition) -->
            <text x="85" y="-5" font-size="10" fill="#666">|s'⟩</text>
            
            <!-- |w⟩ axis (vertical, marked state) -->
            <text x="5" y="-85" font-size="10" fill="#666">|w⟩</text>
            
            <!-- Arc showing rotation from start to current -->
            <path d="M ${x0},${y0} A 80,80 0 ${largeArc},0 ${x},${y}" stroke="#EEFF41" stroke-width="2" fill="none" opacity="0.5"/>
            
            <!-- Target (optimal) marker -->
            <circle cx="${targetX}" cy="${targetY}" r="4" fill="#888" opacity="0.7"/>
            
            <!-- Current state vector -->
            <line x1="0" y1="0" x2="${x}" y2="${y}" stroke="#EEFF41" stroke-width="3"/>
            <circle cx="${x}" cy="${y}" r="5" fill="#EEFF41"/>
            
            <!-- Angle label -->
            <text x="0" y="10" font-size="10" fill="#EEFF41" text-anchor="middle">
              ${(angle * 180 / Math.PI).toFixed(1)}°
            </text>
          </svg>
          <div class="grover-rotation-label">
            2D rotation view: starts at θ/2 ≈ ${(angle0 * 180 / Math.PI).toFixed(1)}° above |s'⟩, rotates by θ ≈ ${(theta * 180 / Math.PI).toFixed(1)}° per iteration
          </div>
        </div>
      `;
    }
    
    container.innerHTML = `
      <div class="lab grover-lab ${presentMode ? 'present-mode' : ''}">
        ${presentMode ? '<div class="present-title">Grover Amplitude Visualizer</div>' : ''}
        
        <div class="grover-controls">
          <div class="grover-control-row">
            <label>
              N = <select id="grover-n">
                <option value="4" ${N === 4 ? 'selected' : ''}>4</option>
                <option value="8" ${N === 8 ? 'selected' : ''}>8</option>
                <option value="16" ${N === 16 ? 'selected' : ''}>16</option>
                <option value="32" ${N === 32 ? 'selected' : ''}>32</option>
                <option value="64" ${N === 64 ? 'selected' : ''}>64</option>
              </select>
            </label>
            <label>
              Marked: <input type="number" id="grover-marked" min="0" max="${N - 1}" value="${marked}" style="width: 60px;">
            </label>
          </div>
          
          <div class="grover-status">
            <div>Iteration: <strong>${iteration}</strong> / ~<strong>${optimal}</strong> optimal</div>
            <div>Marked prob: <strong>${(probs[marked] * 100).toFixed(1)}%</strong></div>
            <div class="${iteration > optimal ? 'grover-warning' : ''}">
              ${iteration > optimal ? '⚠️ Overshooting!' : iteration === optimal ? '✓ Optimal' : ''}
            </div>
          </div>
        </div>
        
        <div class="amplitude-display" id="grover-amps">${barsHTML}</div>
        
        ${rotationHTML}
        
        <div class="grover-buttons">
          <button class="btn btn-primary" id="grover-full-step">Full Step</button>
          <button class="btn btn-quiet" id="grover-oracle">Oracle</button>
          <button class="btn btn-quiet" id="grover-diffusion">Diffusion</button>
          <button class="btn btn-quiet" id="grover-reset">Reset</button>
        </div>
        
        <div class="grover-toggle">
          <label>
            <input type="checkbox" id="grover-show-rotation" ${showRotation ? 'checked' : ''}>
            Show 2D rotation view
          </label>
        </div>
        
        ${!presentMode ? '<button class="btn btn-small btn-quiet" id="grover-present">Present Mode</button>' : ''}
      </div>
    `;
    
    // Event listeners
    container.querySelector('#grover-n').addEventListener('change', (e) => {
      N = parseInt(e.target.value);
      marked = Math.min(marked, N - 1);
      reset();
    });
    
    container.querySelector('#grover-marked').addEventListener('change', (e) => {
      marked = Math.max(0, Math.min(N - 1, parseInt(e.target.value) || 0));
      e.target.value = marked;
      render();
    });
    
    container.querySelector('#grover-full-step').addEventListener('click', fullStep);
    container.querySelector('#grover-oracle').addEventListener('click', oracleStep);
    container.querySelector('#grover-diffusion').addEventListener('click', diffusionStep);
    container.querySelector('#grover-reset').addEventListener('click', reset);
    
    container.querySelector('#grover-show-rotation').addEventListener('change', (e) => {
      showRotation = e.target.checked;
      render();
    });
    
    const presentBtn = container.querySelector('#grover-present');
    if (presentBtn) {
      presentBtn.addEventListener('click', () => {
        window.open(`${location.pathname}?present=1${location.hash}`, '_blank');
      });
    }
  }
  
  reset();
}
