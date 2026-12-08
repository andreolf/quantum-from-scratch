/**
 * L08: QFT clock wheels
 * Each qubit is a clock hand turning at a different speed
 * Shows how the QFT encodes frequency information as phases
 */
import * as THREE from 'three';

export function mountQFTClockLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Lab L08: QFT Clock Wheels</h3>
      <p style="font-size: 0.9rem; color: #ccc; margin-bottom: 1rem;">
        Each qubit is a clock hand. After QFT, they spin at different frequencies based on the input state.
      </p>
      
      <div class="lab-controls" style="margin-bottom: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">Number of qubits:
          <select id="qft-n-qubits" style="margin-left: 0.5rem; padding: 0.5rem; min-height: 44px; background: #222; color: #EEFF41; border: 1px solid #444; border-radius: 4px; font-size: 1rem; max-width: 100%;">
            <option value="1">1 qubit (N=2)</option>
            <option value="2" selected>2 qubits (N=4)</option>
            <option value="3">3 qubits (N=8)</option>
            <option value="4">4 qubits (N=16)</option>
          </select>
        </label>
        
        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">Input basis state |j⟩:
          <select id="qft-input-state" style="margin-left: 0.5rem; padding: 0.5rem; min-height: 44px; background: #222; color: #EEFF41; border: 1px solid #444; border-radius: 4px; font-size: 1rem; max-width: 100%;">
            <option value="0">|00⟩ (j=0)</option>
            <option value="1">|01⟩ (j=1)</option>
            <option value="2" selected>|10⟩ (j=2)</option>
            <option value="3">|11⟩ (j=3)</option>
          </select>
        </label>
        
        <div style="margin-top: 1rem;">
          <button id="qft-play-pause" style="min-height: 44px; padding: 0.5rem 1rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 1rem; margin-right: 0.5rem;">▶ Play</button>
          <button id="qft-reset" style="min-height: 44px; padding: 0.5rem 1rem; background: #333; color: #EEFF41; border: 1px solid #666; border-radius: 4px; cursor: pointer; font-size: 1rem;">Reset</button>
        </div>
      </div>
      
      <div id="qft-canvas" style="width: 100%; aspect-ratio: 3/2; max-height: 400px; background: #111; border-radius: 8px; position: relative;"></div>
      
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div>Input: |j⟩ = <span id="qft-input-display">|10⟩ (j=2)</span></div>
        <div>After QFT: each qubit k gets phase <span style="color: #EEFF41;">2π·j·2^k/N</span></div>
        <div id="qft-phases" style="margin-top: 0.5rem; color: #aaa;">Computing phases...</div>
      </div>
      
      <div style="margin-top: 1rem; padding: 1rem; background: #1a1a1a; border-left: 3px solid #EEFF41; border-radius: 4px;">
        <strong style="color: #EEFF41;">How to use:</strong>
        <ul style="margin: 0.5rem 0 0 1.5rem; color: #ccc; font-size: 0.9rem;">
          <li>Each circle is one qubit after QFT</li>
          <li>The arrow shows the phase: 2π·j·2^k/N reduced mod 2π</li>
          <li>Different inputs → different rotation patterns</li>
          <li>Try j=0 (all stationary) vs j=2 (alternating phases)</li>
        </ul>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#qft-canvas');
  const nQubitsSelect = container.querySelector('#qft-n-qubits');
  const inputStateSelect = container.querySelector('#qft-input-state');
  const playPauseBtn = container.querySelector('#qft-play-pause');
  const resetBtn = container.querySelector('#qft-reset');
  const inputDisplay = container.querySelector('#qft-input-display');
  const phasesDisplay = container.querySelector('#qft-phases');

  let n = 2; // Number of qubits
  let N = 4; // 2^n
  let j = 2; // Input state
  let time = 0;
  let isPlaying = false;

  // Three.js setup
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3, 3, 2, -2, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x111111);
  canvas.appendChild(renderer.domElement);
  
  // Handle resize
  const resizeObserver = new ResizeObserver(() => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const aspect = width / height;
    // Keep vertical bounds fixed, adjust horizontal for aspect ratio
    const verticalSize = 2;
    camera.left = -verticalSize * aspect;
    camera.right = verticalSize * aspect;
    camera.top = verticalSize;
    camera.bottom = -verticalSize;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
  resizeObserver.observe(canvas);

  const clocks = [];

  function updateStateOptions() {
    n = parseInt(nQubitsSelect.value);
    N = Math.pow(2, n);
    
    // Rebuild input state dropdown
    inputStateSelect.innerHTML = '';
    for (let i = 0; i < N; i++) {
      const binary = i.toString(2).padStart(n, '0');
      const option = document.createElement('option');
      option.value = i;
      option.textContent = `|${binary}⟩ (j=${i})`;
      inputStateSelect.appendChild(option);
    }
    
    // Reset to 0 or keep current if valid
    if (j >= N) j = 0;
    inputStateSelect.value = j;
  }

  function createClocks() {
    // Clear existing clocks
    clocks.forEach(clock => scene.remove(clock.group));
    clocks.length = 0;

    const spacing = n <= 2 ? 2.5 : (n === 3 ? 2.0 : 1.6);
    const startX = -((n - 1) * spacing) / 2;

    for (let k = 0; k < n; k++) {
      const group = new THREE.Group();
      const x = startX + k * spacing;
      group.position.set(x, 0, 0);

      // Circle (clock face) - truly circular by using equal x/y scale in world space
      const circleRadius = 0.8;
      const circleGeom = new THREE.CircleGeometry(circleRadius, 32);
      const circleMat = new THREE.MeshBasicMaterial({ color: 0x222222, side: THREE.DoubleSide });
      const circle = new THREE.Mesh(circleGeom, circleMat);
      group.add(circle);

      // Circle outline
      const outlineGeom = new THREE.RingGeometry(0.75 * circleRadius, circleRadius, 32);
      const outlineMat = new THREE.MeshBasicMaterial({ color: 0x444444, side: THREE.DoubleSide });
      const outline = new THREE.Mesh(outlineGeom, outlineMat);
      group.add(outline);

      // Clock hand (arrow)
      const arrowGeom = new THREE.BufferGeometry();
      const arrowVerts = new Float32Array([
        0, 0, 0,
        0, 0.6, 0,
      ]);
      arrowGeom.setAttribute('position', new THREE.BufferAttribute(arrowVerts, 3));
      const arrowMat = new THREE.LineBasicMaterial({ color: 0xEEFF41, linewidth: 3 });
      const arrow = new THREE.Line(arrowGeom, arrowMat);
      group.add(arrow);

      // Arrowhead (position will be updated in animate loop)
      const headGeom = new THREE.ConeGeometry(0.1, 0.2, 8);
      const headMat = new THREE.MeshBasicMaterial({ color: 0xEEFF41 });
      const head = new THREE.Mesh(headGeom, headMat);
      head.position.y = 0.6; // Initial position
      head.rotation.z = Math.PI; // Initial rotation
      group.add(head);

      // Label
      const textCanvas = document.createElement('canvas');
      textCanvas.width = 128;
      textCanvas.height = 64;
      const ctx = textCanvas.getContext('2d');
      ctx.fillStyle = '#EEFF41';
      ctx.font = 'bold 32px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`q${k}`, 64, 45);
      
      const textTexture = new THREE.CanvasTexture(textCanvas);
      const textMat = new THREE.SpriteMaterial({ map: textTexture });
      const textSprite = new THREE.Sprite(textMat);
      textSprite.position.y = -1.1;
      textSprite.scale.set(0.6, 0.3, 1);
      group.add(textSprite);

      scene.add(group);
      clocks.push({ group, arrow, head });
    }
  }

  function updateDisplay() {
    j = parseInt(inputStateSelect.value);
    const binary = j.toString(2).padStart(n, '0');
    inputDisplay.textContent = `|${binary}⟩ (j=${j})`;

    // Show phases for each qubit (standard QFT convention: 2π·j·2^k/N)
    let phasesText = '';
    for (let k = 0; k < n; k++) {
      let phase = (2 * Math.PI * j * Math.pow(2, k)) / N;
      // Reduce mod 2π
      phase = phase % (2 * Math.PI);
      // Format as π fraction
      const piMultiple = phase / Math.PI;
      let phaseStr;
      if (Math.abs(piMultiple) < 0.01) phaseStr = '0';
      else if (Math.abs(piMultiple - 1) < 0.01) phaseStr = 'π';
      else if (Math.abs(piMultiple - 0.5) < 0.01) phaseStr = 'π/2';
      else if (Math.abs(piMultiple - 1.5) < 0.01) phaseStr = '3π/2';
      else phaseStr = piMultiple.toFixed(2) + 'π';
      phasesText += `q${k}: e^(i·${phaseStr}) `;
    }
    phasesDisplay.textContent = phasesText;
  }

  function updateClocks() {
    const speed = 0.5; // Rotation speed factor

    for (let k = 0; k < n; k++) {
      // Phase for qubit k: 2π·j·2^k/N (standard QFT convention)
      const basePhase = (2 * Math.PI * j * Math.pow(2, k)) / N;
      
      // Add time evolution to show rotation (optional visualization)
      const phase = basePhase + time * speed * Math.pow(2, k);
      
      const clock = clocks[k];
      clock.arrow.rotation.z = -phase; // Rotate arrow
      
      // Position arrowhead at the rotated arrow tip
      const arrowLength = 0.6;
      clock.head.position.x = arrowLength * Math.sin(phase);
      clock.head.position.y = arrowLength * Math.cos(phase);
      clock.head.rotation.z = -phase; // Point outward along the hand
    }
  }

  const abortController = new AbortController();
  let rafId = null;

  nQubitsSelect.addEventListener('change', () => {
    updateStateOptions();
    createClocks();
    updateDisplay();
    time = 0;
  }, { signal: abortController.signal });

  inputStateSelect.addEventListener('change', () => {
    updateDisplay();
    time = 0;
  }, { signal: abortController.signal });

  playPauseBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playPauseBtn.innerHTML = isPlaying ? '⏸ Pause' : '▶ Play';
    playPauseBtn.style.background = isPlaying ? '#EEFF41' : '#666';
  }, { signal: abortController.signal });

  resetBtn.addEventListener('click', () => {
    time = 0;
    isPlaying = false;
    playPauseBtn.innerHTML = '▶ Play';
    playPauseBtn.style.background = '#EEFF41';
  }, { signal: abortController.signal });

  updateStateOptions();
  createClocks();
  updateDisplay();

  function animate() {
    rafId = requestAnimationFrame(animate);
    
    if (isPlaying) {
      time += 0.02;
    }
    
    updateClocks();
    renderer.render(scene, camera);
  }
  animate();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    abortController.abort();
    resizeObserver.disconnect();
    
    // Dispose geometries and materials
    scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach(mat => mat.dispose());
        } else {
          object.material.dispose();
        }
      }
    });
    
    renderer.dispose();
  };
}
