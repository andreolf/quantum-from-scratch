export function createQFTClocksLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  container.innerHTML = `
    <div class="lab qft-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">QFT: Clock Wheels</div>' : ''}
      <div class="qft-explanation">
        <p>Each qubit is a clock hand. Qubit 0 turns fastest, qubit 2 slowest. The QFT reads the period.</p>
      </div>
      <div class="lab-canvas-wrap">
        <canvas id="qft-canvas"></canvas>
      </div>
      <div class="lab-controls">
        <div class="control-row">
          <label>Time step: <span id="qft-time">0</span></label>
          <input type="range" id="qft-time-slider" min="0" max="8" step="0.1" value="0" />
        </div>
        <button class="btn btn-quiet" id="qft-animate">Animate</button>
        ${!presentMode ? '<button class="btn btn-small btn-quiet" id="qft-present">Present Mode</button>' : ''}
      </div>
    </div>
  `;
  
  const canvas = container.querySelector('#qft-canvas');
  const ctx = canvas.getContext('2d');
  
  const dpr = window.devicePixelRatio || 1;
  const width = presentMode ? 600 : 500;
  const height = presentMode ? 300 : 250;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.scale(dpr, dpr);
  
  let time = 0;
  let animating = false;
  
  function drawClock(cx, cy, radius, angle, label) {
    ctx.strokeStyle = '#3a3a3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.strokeStyle = '#EEFF41';
    ctx.fillStyle = '#EEFF41';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const ex = cx + Math.cos(angle) * radius * 0.8;
    const ey = cy + Math.sin(angle) * radius * 0.8;
    ctx.lineTo(ex, ey);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(ex, ey, 4, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#fff';
    ctx.font = '14px Archivo';
    ctx.textAlign = 'center';
    ctx.fillText(label, cx, cy + radius + 20);
  }
  
  function draw() {
    ctx.clearRect(0, 0, width, height);
    
    const numQubits = 3;
    const spacing = width / (numQubits + 1);
    const radius = 50;
    const cy = height / 2;
    
    for (let q = 0; q < numQubits; q++) {
      const cx = spacing * (q + 1);
      const freq = Math.pow(2, q);
      const angle = -Math.PI / 2 + (time * freq * Math.PI / 4);
      drawClock(cx, cy, radius, angle, `q${q} (×${freq})`);
    }
  }
  
  function update() {
    const slider = container.querySelector('#qft-time-slider');
    time = parseFloat(slider.value);
    container.querySelector('#qft-time').textContent = time.toFixed(1);
    draw();
  }
  
  function animate() {
    if (!animating) {
      animating = true;
      const slider = container.querySelector('#qft-time-slider');
      let t = 0;
      const interval = setInterval(() => {
        t += 0.1;
        if (t > 8) {
          clearInterval(interval);
          animating = false;
          container.querySelector('#qft-animate').textContent = 'Animate';
          return;
        }
        slider.value = t;
        update();
      }, 50);
      container.querySelector('#qft-animate').textContent = 'Stop';
    } else {
      animating = false;
      container.querySelector('#qft-animate').textContent = 'Animate';
    }
  }
  
  container.querySelector('#qft-time-slider').addEventListener('input', update);
  container.querySelector('#qft-animate').addEventListener('click', animate);
  
  const presentBtn = container.querySelector('#qft-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
  
  draw();
}
