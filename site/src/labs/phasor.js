export function createPhasorLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  container.innerHTML = `
    <div class="lab phasor-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Complex Numbers as Rotating Phasors</div>' : ''}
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
          <div>Cartesian: <span id="phasor-cart">1.00 + 0.00i</span></div>
          <div>Polar: <span id="phasor-polar">1.00 ∠ 0.0°</span></div>
        </div>
        ${!presentMode ? '<button class="btn btn-small btn-quiet" id="phasor-present">Present Mode</button>' : ''}
      </div>
    </div>
  `;
  
  const canvas = container.querySelector('#phasor-canvas');
  const ctx = canvas.getContext('2d');
  
  const dpr = window.devicePixelRatio || 1;
  const size = presentMode ? 600 : 400;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  ctx.scale(dpr, dpr);
  
  let mag = 1;
  let phase = 0;
  
  function draw() {
    ctx.clearRect(0, 0, size, size);
    
    const cx = size / 2;
    const cy = size / 2;
    const scale = size * 0.35;
    
    // Grid
    ctx.strokeStyle = '#2a2a2a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(size, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, size);
    ctx.stroke();
    
    // Unit circle
    ctx.strokeStyle = '#3a3a3a';
    ctx.beginPath();
    ctx.arc(cx, cy, scale, 0, Math.PI * 2);
    ctx.stroke();
    
    // Phasor
    const angleRad = (phase * Math.PI) / 180;
    const x = mag * Math.cos(angleRad);
    const y = mag * Math.sin(angleRad);
    
    ctx.strokeStyle = '#EEFF41';
    ctx.fillStyle = '#EEFF41';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + x * scale, cy - y * scale);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(cx + x * scale, cy - y * scale, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Axes labels
    ctx.fillStyle = '#fff';
    ctx.font = '14px Archivo';
    ctx.fillText('Re', size - 30, cy - 10);
    ctx.fillText('Im', cx + 10, 20);
  }
  
  function update() {
    const magSlider = container.querySelector('#phasor-mag-slider');
    const phaseSlider = container.querySelector('#phasor-phase-slider');
    
    mag = parseFloat(magSlider.value);
    phase = parseFloat(phaseSlider.value);
    
    const angleRad = (phase * Math.PI) / 180;
    const re = mag * Math.cos(angleRad);
    const im = mag * Math.sin(angleRad);
    
    container.querySelector('#phasor-mag').textContent = mag.toFixed(2);
    container.querySelector('#phasor-phase').textContent = phase.toFixed(0);
    container.querySelector('#phasor-cart').textContent = 
      `${re.toFixed(2)} ${im >= 0 ? '+' : ''} ${im.toFixed(2)}i`;
    container.querySelector('#phasor-polar').textContent = 
      `${mag.toFixed(2)} ∠ ${phase.toFixed(1)}°`;
    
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
