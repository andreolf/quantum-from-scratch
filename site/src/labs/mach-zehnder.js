export function mountMachZehnderLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  container.innerHTML = `
    <div class="lab mz-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Mach-Zehnder Interferometer</div>' : ''}
      <div class="lab-canvas-wrap">
        <canvas id="mz-canvas"></canvas>
      </div>
      <div class="lab-controls">
        <div class="control-row">
          <label>Phase shift (°): <span id="mz-phase">0</span></label>
          <input type="range" id="mz-phase-slider" min="0" max="360" step="1" value="0" />
        </div>
        <div class="lab-readout">
          <div>Detector 0: <span id="mz-d0">100%</span></div>
          <div>Detector 1: <span id="mz-d1">0%</span></div>
        </div>
        ${!presentMode ? '<button class="btn btn-small btn-quiet" id="mz-present">Present Mode</button>' : ''}
      </div>
    </div>
  `;
  
  const canvas = container.querySelector('#mz-canvas');
  const ctx = canvas.getContext('2d');
  
  let width, height;
  
  function resizeCanvas() {
    const containerWidth = canvas.parentElement.clientWidth;
    width = Math.min(containerWidth, presentMode ? 600 : 500);
    height = width * (presentMode ? 2/3 : 3/5);
    
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    
    draw();
  }
  
  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas.parentElement);
  
  let phase = 0;
  
  function draw() {
    ctx.clearRect(0, 0, width, height);
    
    // Beam splitters and mirrors
    ctx.strokeStyle = '#EEFF41';
    ctx.fillStyle = '#EEFF41';
    ctx.lineWidth = 3;
    
    const bs1x = 100, bs1y = height/2;
    const bs2x = width - 100, bs2y = height/2;
    const m1y = 100, m2y = height - 100;
    
    // First beam splitter
    ctx.save();
    ctx.translate(bs1x, bs1y);
    ctx.rotate(Math.PI/4);
    ctx.strokeRect(-15, -15, 30, 30);
    ctx.restore();
    
    // Mirrors
    ctx.save();
    ctx.translate(bs2x, m1y);
    ctx.rotate(-Math.PI/4);
    ctx.strokeRect(-15, -3, 30, 6);
    ctx.restore();
    
    ctx.save();
    ctx.translate(bs2x, m2y);
    ctx.rotate(Math.PI/4);
    ctx.strokeRect(-15, -3, 30, 6);
    ctx.restore();
    
    // Second beam splitter
    ctx.save();
    ctx.translate(bs2x, bs2y);
    ctx.rotate(Math.PI/4);
    ctx.strokeRect(-15, -15, 30, 30);
    ctx.restore();
    
    // Paths
    ctx.strokeStyle = '#3a3a3a';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    
    // Upper path
    ctx.beginPath();
    ctx.moveTo(bs1x, bs1y);
    ctx.lineTo(bs1x, m1y);
    ctx.lineTo(bs2x, m1y);
    ctx.lineTo(bs2x, bs2y);
    ctx.stroke();
    
    // Lower path
    ctx.beginPath();
    ctx.moveTo(bs1x, bs1y);
    ctx.lineTo(bs1x, m2y);
    ctx.lineTo(bs2x, m2y);
    ctx.lineTo(bs2x, bs2y);
    ctx.stroke();
    
    ctx.setLineDash([]);
    
    // Phase shifter on lower path
    ctx.fillStyle = phase > 0 ? '#EEFF41' : '#3a3a3a';
    ctx.fillRect(bs1x - 20, m2y - 40, 40, 20);
    ctx.fillStyle = '#000';
    ctx.font = '12px Archivo';
    ctx.textAlign = 'center';
    ctx.fillText('φ', bs1x, m2y - 26);
    
    // Detectors
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'left';
    ctx.font = '14px Archivo';
    
    const angleRad = (phase * Math.PI) / 180;
    const p0 = Math.pow(Math.cos(angleRad / 2), 2);
    const p1 = Math.pow(Math.sin(angleRad / 2), 2);
    
    ctx.fillText(`D0: ${(p0 * 100).toFixed(1)}%`, bs2x + 30, bs2y - 30);
    ctx.fillText(`D1: ${(p1 * 100).toFixed(1)}%`, bs2x + 30, bs2y + 50);
    
    // Detector indicators
    ctx.fillStyle = `rgba(238, 255, 65, ${p0})`;
    ctx.fillRect(bs2x + 20, bs2y - 40, 10, 10);
    ctx.fillStyle = `rgba(238, 255, 65, ${p1})`;
    ctx.fillRect(bs2x + 20, bs2y + 40, 10, 10);
  }
  
  function update() {
    const slider = container.querySelector('#mz-phase-slider');
    phase = parseFloat(slider.value);
    
    const angleRad = (phase * Math.PI) / 180;
    const p0 = Math.pow(Math.cos(angleRad / 2), 2);
    const p1 = Math.pow(Math.sin(angleRad / 2), 2);
    
    container.querySelector('#mz-phase').textContent = phase.toFixed(0);
    container.querySelector('#mz-d0').textContent = `${(p0 * 100).toFixed(1)}%`;
    container.querySelector('#mz-d1').textContent = `${(p1 * 100).toFixed(1)}%`;
    
    draw();
  }
  
  container.querySelector('#mz-phase-slider').addEventListener('input', update);
  
  const presentBtn = container.querySelector('#mz-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
  
  draw();
}
