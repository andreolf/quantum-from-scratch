import * as THREE from 'three';

export function createBlochSphereLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  container.innerHTML = `
    <div class="lab bloch-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">The Bloch Sphere</div>' : ''}
      <div class="lab-canvas-wrap">
        <div id="bloch-canvas"></div>
      </div>
      <div class="lab-controls">
        <div class="gate-buttons">
          <button class="gate-btn" data-gate="X">X</button>
          <button class="gate-btn" data-gate="Y">Y</button>
          <button class="gate-btn" data-gate="Z">Z</button>
          <button class="gate-btn" data-gate="H">H</button>
          <button class="gate-btn" data-gate="S">S</button>
          <button class="gate-btn" data-gate="T">T</button>
        </div>
        <div class="lab-readout">
          <div>State: <span id="bloch-state">|0⟩</span></div>
          <div>θ: <span id="bloch-theta">0.0°</span> φ: <span id="bloch-phi">0.0°</span></div>
        </div>
        <button class="btn btn-small btn-quiet" id="bloch-reset">Reset to |0⟩</button>
        ${!presentMode ? '<button class="btn btn-small btn-quiet" id="bloch-present">Present Mode</button>' : ''}
      </div>
    </div>
  `;
  
  const canvasContainer = container.querySelector('#bloch-canvas');
  const size = presentMode ? 600 : 400;
  
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
  camera.position.set(3, 2, 3);
  camera.lookAt(0, 0, 0);
  
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(size, size);
  renderer.setClearColor(0x000000, 1);
  canvasContainer.appendChild(renderer.domElement);
  
  // Sphere
  const sphereGeom = new THREE.SphereGeometry(1, 32, 32);
  const sphereMat = new THREE.MeshBasicMaterial({ 
    color: 0x2a2a2a, 
    transparent: true, 
    opacity: 0.3,
    wireframe: true 
  });
  const sphere = new THREE.Mesh(sphereGeom, sphereMat);
  scene.add(sphere);
  
  // Axes
  const axes = new THREE.Group();
  
  const xAxis = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 0), 1.2, 0xEEFF41, 0.1, 0.1);
  const yAxis = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), 1.2, 0xEEFF41, 0.1, 0.1);
  const zAxis = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, 0), 1.2, 0xEEFF41, 0.1, 0.1);
  axes.add(xAxis, yAxis, zAxis);
  scene.add(axes);
  
  // State vector
  const stateVec = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, 0), 1, 0xEEFF41, 0.2, 0.15);
  stateVec.setLength(1, 0.2, 0.15);
  scene.add(stateVec);
  
  // State
  let theta = 0;
  let phi = 0;
  
  function updateState() {
    const x = Math.sin(theta) * Math.cos(phi);
    const y = Math.sin(theta) * Math.sin(phi);
    const z = Math.cos(theta);
    
    stateVec.setDirection(new THREE.Vector3(x, y, z));
    
    const thetaDeg = (theta * 180 / Math.PI).toFixed(1);
    const phiDeg = (phi * 180 / Math.PI).toFixed(1);
    
    container.querySelector('#bloch-theta').textContent = `${thetaDeg}°`;
    container.querySelector('#bloch-phi').textContent = `${phiDeg}°`;
    
    // State label
    let label = '';
    if (Math.abs(theta) < 0.1) label = '|0⟩';
    else if (Math.abs(theta - Math.PI) < 0.1) label = '|1⟩';
    else if (Math.abs(theta - Math.PI/2) < 0.1 && Math.abs(phi) < 0.1) label = '|+⟩';
    else if (Math.abs(theta - Math.PI/2) < 0.1 && Math.abs(phi - Math.PI) < 0.1) label = '|-⟩';
    else label = `|ψ⟩`;
    
    container.querySelector('#bloch-state').textContent = label;
  }
  
  function applyGate(gate) {
    switch(gate) {
      case 'X':
        theta = Math.PI - theta;
        phi = phi + Math.PI;
        break;
      case 'Y':
        theta = Math.PI - theta;
        break;
      case 'Z':
        phi = phi + Math.PI;
        break;
      case 'H':
        if (Math.abs(theta) < 0.1) {
          theta = Math.PI / 2;
          phi = 0;
        } else if (Math.abs(theta - Math.PI) < 0.1) {
          theta = Math.PI / 2;
          phi = Math.PI;
        } else {
          theta = Math.PI - theta;
        }
        break;
      case 'S':
        phi = phi + Math.PI / 2;
        break;
      case 'T':
        phi = phi + Math.PI / 4;
        break;
    }
    
    while (phi > 2 * Math.PI) phi -= 2 * Math.PI;
    while (phi < 0) phi += 2 * Math.PI;
    
    updateState();
  }
  
  container.querySelectorAll('.gate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyGate(btn.getAttribute('data-gate'));
    });
  });
  
  container.querySelector('#bloch-reset')?.addEventListener('click', () => {
    theta = 0;
    phi = 0;
    updateState();
  });
  
  const presentBtn = container.querySelector('#bloch-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
  
  // Mouse rotation
  let isDragging = false;
  let lastX = 0, lastY = 0;
  
  renderer.domElement.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    
    camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.01);
    camera.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), dy * 0.01);
    camera.lookAt(0, 0, 0);
    
    lastX = e.clientX;
    lastY = e.clientY;
  });
  
  window.addEventListener('mouseup', () => {
    isDragging = false;
  });
  
  // Touch rotation
  renderer.domElement.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    }
  });
  
  renderer.domElement.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    e.preventDefault();
    
    const dx = e.touches[0].clientX - lastX;
    const dy = e.touches[0].clientY - lastY;
    
    camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.01);
    camera.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), dy * 0.01);
    camera.lookAt(0, 0, 0);
    
    lastX = e.touches[0].clientX;
    lastY = e.touches[0].clientY;
  });
  
  renderer.domElement.addEventListener('touchend', () => {
    isDragging = false;
  });
  
  function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }
  
  animate();
  updateState();
}
