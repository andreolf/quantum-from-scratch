/**
 * L10: Decoherence on the Bloch sphere
 * T1/T2 sliders, amplitude- and phase-damping, enforce T2 <= 2T1
 */
import * as THREE from 'three';

export function mountDecoherenceLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 700px; margin: 2rem auto;">
      <h3>Lab L10: Decoherence on the Bloch Sphere</h3>
      <div id="decohere-canvas" style="width: 100%; height: 400px; background: #111; border-radius: 8px; position: relative; touch-action: none;"></div>
      
      <div class="lab-controls" style="margin-top: 1rem;">
        <div style="margin-bottom: 1rem;">
          <label style="display: block; margin-bottom: 0.5rem;">T₁ (amplitude damping): <span id="t1-value">100</span> μs</label>
          <input type="range" id="t1-slider" min="10" max="200" value="100" step="10" style="width: 100%; accent-color: #FF6B81;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="display: block; margin-bottom: 0.5rem;">T₂ (phase damping): <span id="t2-value">70</span> μs <span id="t2-warning" style="color: #FF6B81; display: none;">⚠ T₂ > 2T₁</span></label>
          <input type="range" id="t2-slider" min="10" max="200" value="70" step="10" style="width: 100%; accent-color: #FF6B81;">
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
          <button id="init-plus" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">|+⟩</button>
          <button id="init-iy" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">|iY⟩</button>
          <button id="init-zero" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">|0⟩</button>
        </div>
        
        <button id="start-decay" style="width: 100%; padding: 0.75rem; background: #FF6B81; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">Start Decoherence</button>
        <button id="reset-decay" style="width: 100%; padding: 0.5rem; margin-top: 0.5rem; background: #222; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Reset</button>
      </div>
      
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div>Time: <span id="decay-time">0</span> μs</div>
        <div>|ψ⟩ = <span id="state-display">|0⟩</span></div>
        <div>Bloch: (<span id="b-x">0.00</span>, <span id="b-y">0.00</span>, <span id="b-z">1.00</span>)</div>
        <div style="margin-top: 0.5rem; color: #aaa; font-size: 0.85rem;">
          Amplitude damping: |1⟩ → |0⟩ (T₁)<br>
          Phase damping: loses coherence (T₂)
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#decohere-canvas');
  const t1Slider = container.querySelector('#t1-slider');
  const t2Slider = container.querySelector('#t2-slider');
  const t1Value = container.querySelector('#t1-value');
  const t2Value = container.querySelector('#t2-value');
  const t2Warning = container.querySelector('#t2-warning');
  const decayTimeDisplay = container.querySelector('#decay-time');
  const stateDisplay = container.querySelector('#state-display');
  const bxDisplay = container.querySelector('#b-x');
  const byDisplay = container.querySelector('#b-y');
  const bzDisplay = container.querySelector('#b-z');

  // State
  let alpha = 1, beta = 0; // |ψ⟩ = alpha|0⟩ + beta|1⟩
  let T1 = 100, T2 = 70;
  let time = 0;
  let decaying = false;

  // Three.js setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(3, 3, 3);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x111111);
  canvas.appendChild(renderer.domElement);

  // Bloch sphere
  const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
  const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x222222, wireframe: true, transparent: true, opacity: 0.3 });
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  scene.add(sphere);

  // Axes
  const axesHelper = new THREE.AxesHelper(1.2);
  scene.add(axesHelper);

  // State vector arrow
  const arrowHelper = new THREE.ArrowHelper(
    new THREE.Vector3(0, 0, 1), // direction
    new THREE.Vector3(0, 0, 0), // origin
    1, // length
    0xEEFF41 // color
  );
  scene.add(arrowHelper);

  // Orbit with mouse/touch
  let isDragging = false;
  let lastX = 0, lastY = 0;
  let rotationX = 0.5, rotationY = 0.5;

  canvas.addEventListener('mousedown', e => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  canvas.addEventListener('mousemove', e => {
    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      rotationY += dx * 0.01;
      rotationX += dy * 0.01;
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });

  canvas.addEventListener('mouseup', () => isDragging = false);
  canvas.addEventListener('touchstart', e => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    }
  });

  canvas.addEventListener('touchmove', e => {
    if (isDragging && e.touches.length === 1) {
      const dx = e.touches[0].clientX - lastX;
      const dy = e.touches[0].clientY - lastY;
      rotationY += dx * 0.01;
      rotationX += dy * 0.01;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    }
  });

  canvas.addEventListener('touchend', () => isDragging = false);

  function updateSliders() {
    T1 = parseFloat(t1Slider.value);
    T2 = parseFloat(t2Slider.value);
    t1Value.textContent = T1;
    t2Value.textContent = T2;
    
    // Enforce T2 <= 2T1
    if (T2 > 2 * T1) {
      t2Warning.style.display = 'inline';
      T2 = 2 * T1;
      t2Slider.value = T2;
      t2Value.textContent = T2;
    } else {
      t2Warning.style.display = 'none';
    }
  }

  t1Slider.addEventListener('input', updateSliders);
  t2Slider.addEventListener('input', updateSliders);

  // Initialize states
  container.querySelector('#init-plus').addEventListener('click', () => {
    alpha = 1 / Math.sqrt(2);
    beta = 1 / Math.sqrt(2);
    time = 0;
    decaying = false;
    updateDisplay();
  });

  container.querySelector('#init-iy').addEventListener('click', () => {
    alpha = 1 / Math.sqrt(2);
    beta = new Complex(0, 1 / Math.sqrt(2));
    time = 0;
    decaying = false;
    updateDisplay();
  });

  container.querySelector('#init-zero').addEventListener('click', () => {
    alpha = 1;
    beta = 0;
    time = 0;
    decaying = false;
    updateDisplay();
  });

  container.querySelector('#start-decay').addEventListener('click', () => {
    decaying = !decaying;
    container.querySelector('#start-decay').textContent = decaying ? 'Pause' : 'Start Decoherence';
  });

  container.querySelector('#reset-decay').addEventListener('click', () => {
    alpha = 1;
    beta = 0;
    time = 0;
    decaying = false;
    container.querySelector('#start-decay').textContent = 'Start Decoherence';
    updateDisplay();
  });

  function applyDecoherence(dt) {
    // Amplitude damping: |1⟩ → |0⟩ with rate 1/T1
    const pDecay = 1 - Math.exp(-dt / T1);
    const betaMag = typeof beta === 'number' ? Math.abs(beta) : Math.sqrt(beta.re * beta.re + beta.im * beta.im);
    const decayAmount = betaMag * Math.sqrt(pDecay);
    
    if (typeof beta === 'number') {
      beta = beta * Math.sqrt(1 - pDecay);
      alpha = Math.sqrt(alpha * alpha + decayAmount * decayAmount);
    } else {
      const betaPhase = Math.atan2(beta.im, beta.re);
      const newBetaMag = betaMag * Math.sqrt(1 - pDecay);
      beta = new Complex(newBetaMag * Math.cos(betaPhase), newBetaMag * Math.sin(betaPhase));
      alpha = Math.sqrt(alpha * alpha + decayAmount * decayAmount);
    }
    
    // Phase damping: dephasing with rate 1/T2 - 1/(2T1)
    const phaseDampRate = 1 / T2 - 1 / (2 * T1);
    if (phaseDampRate > 0 && typeof beta !== 'number' && beta.im !== 0) {
      const phaseDamp = Math.exp(-dt * phaseDampRate);
      beta = new Complex(beta.re * phaseDamp, beta.im * phaseDamp);
    }
    
    // Renormalize
    const norm = Math.sqrt(alpha * alpha + (typeof beta === 'number' ? beta * beta : beta.re * beta.re + beta.im * beta.im));
    alpha /= norm;
    if (typeof beta !== 'number') {
      beta = new Complex(beta.re / norm, beta.im / norm);
    } else {
      beta /= norm;
    }
  }

  function updateDisplay() {
    // Compute Bloch vector
    const betaMag = typeof beta === 'number' ? Math.abs(beta) : Math.sqrt(beta.re * beta.re + beta.im * beta.im);
    const betaPhase = typeof beta === 'number' ? 0 : Math.atan2(beta.im, beta.re);
    const theta = 2 * Math.asin(Math.min(1, betaMag));
    const phi = betaPhase;
    
    const bx = Math.sin(theta) * Math.cos(phi);
    const by = Math.sin(theta) * Math.sin(phi);
    const bz = Math.cos(theta);
    
    // Update arrow
    arrowHelper.setDirection(new THREE.Vector3(bx, by, bz).normalize());
    arrowHelper.setLength(Math.sqrt(bx * bx + by * by + bz * bz));
    
    // Update displays
    bxDisplay.textContent = bx.toFixed(2);
    byDisplay.textContent = by.toFixed(2);
    bzDisplay.textContent = bz.toFixed(2);
    decayTimeDisplay.textContent = time.toFixed(0);
    
    // Format state
    const alphaStr = alpha.toFixed(3);
    const betaStr = typeof beta === 'number' ? beta.toFixed(3) : `${beta.re.toFixed(3)}${beta.im >= 0 ? '+' : ''}${beta.im.toFixed(3)}i`;
    stateDisplay.textContent = `${alphaStr}|0⟩ + ${betaStr}|1⟩`;
  }

  let rafId = null;
  
  function animate() {
    rafId = requestAnimationFrame(animate);
    
    if (decaying) {
      const dt = 2; // μs per frame
      time += dt;
      applyDecoherence(dt);
      updateDisplay();
    }
    
    // Update camera orbit
    const radius = 5;
    camera.position.x = radius * Math.sin(rotationX) * Math.cos(rotationY);
    camera.position.y = radius * Math.sin(rotationX) * Math.sin(rotationY);
    camera.position.z = radius * Math.cos(rotationX);
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
  }

  updateDisplay();
  animate();
  
  // Return cleanup function to stop animation loop
  return () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    renderer.dispose();
  };
}

// Simple complex number helper
class Complex {
  constructor(re, im) {
    this.re = re;
    this.im = im;
  }
}
