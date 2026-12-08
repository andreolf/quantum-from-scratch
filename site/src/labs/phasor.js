export function createPhasorLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  container.innerHTML = `
    <div class="lab phasor-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Complex Number Phasor</div>' : ''}
      <div class="lab-canvas-wrap">
        <canvas id="phasor-canvas"></canvas>
      </div>
      <div class="lab-controls">
        <div class="control-row">
          <label>Magnitude: <span id="phasor-mag">1.00</span></label>
          <input type="range" id="phasor-mag-slider" min="0" max="2" step="0.01" value="1" />
        </div>
        <div class="control-row">
          <label>Phase (°): <span id="phasor-phase">0</span></label>
          <input type="range" id="phasor-phase-slider" min="0" max="360" step="1" value="0" />
        </div>
        <div class="lab-readout">
          <div>Cartesian: <span id="phasor-cart">1 + 0i</span></div>
          <div>Polar: <span id="phasor-polar">1∠0°</span></div>
        </div>
        ${!presentMode ? '<button class="btn btn-small btn-quiet" id="phasor-present">Present Mode</button>' : ''}
      </div>
    </div>
  `;
  
  const canvas = container.querySelector('#phasor-canvas');
  const ctx = canvas.getContext('2d');
  
  const dpr = window.devicePixelRatio || 1;
  const width = presentMode ? 500 : 400;
  const height = presentMode ? 500 : 400;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.scale(dpr, dpr);
  
  let magnitude = 1.0;
  let phase = 0;
  
  function draw() {
    ctx.clearRect(0, 0, width, height);
    
    const cx = width / 2;
    const cy = height / 2;
    const scale = 100;
    
    // Axes
    ctx.strokeStyle = '#3a3a3a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, height);
    ctx.stroke();
    
    // Unit circle
    ctx.strokeStyle = '#3a3a3a';
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.arc(cx, cy, scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Phasor
    const angleRad = (phase * Math.PI) / 180;
    const ex = cx + magnitude * scale * Math.cos(angleRad);
    const ey = cy - magnitude * scale * Math.sin(angleRad);
    
    ctx.strokeStyle = '#EEFF41';
    ctx.fillStyle = '#EEFF41';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(ex, ey, 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Components
    ctx.strokeStyle = '#FF6B81';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 3]);
    // Real component
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ex, cy);
    ctx.stroke();
    // Imaginary component
    ctx.beginPath();
    ctx.moveTo(ex, cy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Labels
    ctx.fillStyle = '#fff';
    ctx.font = '14px Archivo';
    ctx.textAlign = 'center';
    ctx.fillText('Re', width - 20, cy - 10);
    ctx.fillText('Im', cx + 10, 20);
  }
  
  function update() {
    const magSlider = container.querySelector('#phasor-mag-slider');
    const phaseSlider = container.querySelector('#phasor-phase-slider');
    
    magnitude = parseFloat(magSlider.value);
    phase = parseFloat(phaseSlider.value);
    
    const angleRad = (phase * Math.PI) / 180;
    const real = magnitude * Math.cos(angleRad);
    const imag = magnitude * Math.sin(angleRad);
    
    container.querySelector('#phasor-mag').textContent = magnitude.toFixed(2);
    container.querySelector('#phasor-phase').textContent = phase.toFixed(0);
    container.querySelector('#phasor-cart').textContent = 
      `${real.toFixed(2)} ${imag >= 0 ? '+' : ''} ${imag.toFixed(2)}i`;
    container.querySelector('#phasor-polar').textContent = 
      `${magnitude.toFixed(2)}∠${phase.toFixed(0)}°`;
    
    draw();
  }
  
  container.querySelector('#phasor-mag-slider').addEventListener('input', update);
  container.querySelector('#phasor-phase-slider').addEventListener('input', update);
  
  const presentBtn = container.querySelector('#phasor-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
  
  draw();
}
