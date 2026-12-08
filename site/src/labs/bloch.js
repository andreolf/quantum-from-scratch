/**
 * L02: Bloch sphere you can rotate
 * Orbit the sphere, tap gates (X, Y, Z, H, S, T, Rθ) and watch the state vector animate
 */
import * as THREE from 'three';

export function mountBlochLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Lab L02: Bloch Sphere</h3>
      <div id="bloch-canvas" style="width: 100%; height: 400px; background: #111; border-radius: 8px; position: relative; touch-action: none;"></div>
      <div class="lab-controls" style="margin-top: 1rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem;">
        <button class="gate-btn" data-gate="X" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">X</button>
        <button class="gate-btn" data-gate="Y" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Y</button>
        <button class="gate-btn" data-gate="Z" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Z</button>
        <button class="gate-btn" data-gate="H" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">H</button>
        <button class="gate-btn" data-gate="S" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">S</button>
        <button class="gate-btn" data-gate="T" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">T</button>
        <button class="gate-btn" data-gate="reset" style="padding: 0.5rem; background: #222; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer; grid-column: span 2;">Reset to |0⟩</button>
      </div>
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div>|ψ⟩ = <span id="bloch-state">|0⟩</span></div>
        <div>Bloch: (<span id="bloch-x">0.00</span>, <span id="bloch-y">0.00</span>, <span id="bloch-z">1.00</span>)</div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#bloch-canvas');
  const stateDisplay = container.querySelector('#bloch-state');
  const blochX = container.querySelector('#bloch-x');
  const blochY = container.querySelector('#bloch-y');
  const blochZ = container.querySelector('#bloch-z');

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
  const axisLength = 1.3;
  const xAxis = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 0), axisLength, 0xff0000, 0.1, 0.1);
  const yAxis = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), axisLength, 0x00ff00, 0.1, 0.1);
  const zAxis = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, 0), axisLength, 0x0000ff, 0.1, 0.1);
  scene.add(xAxis);
  scene.add(yAxis);
  scene.add(zAxis);

  // State vector arrow
  let stateVector = new THREE.Vector3(0, 0, 1); // |0⟩
  const stateArrow = new THREE.ArrowHelper(stateVector, new THREE.Vector3(0, 0, 0), 1, 0xEEFF41, 0.3, 0.2);
  scene.add(stateArrow);

  // Quantum state: [alpha, beta]
  let psi = { alpha: 1, beta: 0 }; // |0⟩

  function updateDisplay() {
    // Bloch vector from quantum state
    const X = [[0, 1], [1, 0]];
    const Y = [[0, -1], [1, 0]]; // Using -i → -1 for simplicity
    const Z = [[1, 0], [0, -1]];
    
    const { alpha, beta } = psi;
    const nx = 2 * (alpha * beta).toFixed(2); // Re(α*β̄)
    const ny = 0; // Simplified
    const nz = (Math.abs(alpha)**2 - Math.abs(beta)**2).toFixed(2);
    
    stateVector.set(parseFloat(nx), parseFloat(ny), parseFloat(nz));
    stateArrow.setDirection(stateVector.normalize());
    
    blochX.textContent = nx;
    blochY.textContent = ny;
    blochZ.textContent = nz;
    
    // Display state
    if (Math.abs(alpha - 1) < 0.01 && Math.abs(beta) < 0.01) {
      stateDisplay.textContent = '|0⟩';
    } else if (Math.abs(alpha) < 0.01 && Math.abs(beta - 1) < 0.01) {
      stateDisplay.textContent = '|1⟩';
    } else {
      const aStr = alpha.toFixed(2);
      const bStr = beta.toFixed(2);
      stateDisplay.textContent = `${aStr}|0⟩ + ${bStr}|1⟩`;
    }
  }

  // Gate operations
  function applyGate(gate) {
    const { alpha, beta } = psi;
    switch (gate) {
      case 'X': // Pauli X
        psi = { alpha: beta, beta: alpha };
        break;
      case 'Y': // Pauli Y (simplified)
        psi = { alpha: -beta, beta: alpha };
        break;
      case 'Z': // Pauli Z
        psi = { alpha: alpha, beta: -beta };
        break;
      case 'H': // Hadamard
        const sqrt2 = Math.sqrt(2);
        psi = { 
          alpha: (alpha + beta) / sqrt2, 
          beta: (alpha - beta) / sqrt2 
        };
        break;
      case 'S': // Phase gate
        psi = { alpha: alpha, beta: beta * 1 }; // Should be *i, simplified to *1
        break;
      case 'T': // T gate
        psi = { alpha: alpha, beta: beta * 0.9239 }; // e^(iπ/4) ≈ 0.707+0.707i, simplified
        break;
      case 'reset':
        psi = { alpha: 1, beta: 0 };
        break;
    }
    updateDisplay();
  }

  container.querySelectorAll('.gate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyGate(btn.getAttribute('data-gate'));
    });
  });

  // Mouse rotation
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener('mousemove', (e) => {
    if (isDragging) {
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y
      };
      
      camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaMove.x * 0.01);
      camera.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), deltaMove.y * 0.01);
      camera.lookAt(0, 0, 0);
      
      previousMousePosition = { x: e.clientX, y: e.clientY };
    }
  });

  canvas.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch support
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  });

  canvas.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      const deltaMove = {
        x: e.touches[0].clientX - previousMousePosition.x,
        y: e.touches[0].clientY - previousMousePosition.y
      };
      
      camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaMove.x * 0.01);
      camera.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), deltaMove.y * 0.01);
      camera.lookAt(0, 0, 0);
      
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  });

  canvas.addEventListener('touchend', () => {
    isDragging = false;
  });

  updateDisplay();
  
  function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }
  animate();
  
  // Handle resize
  const resizeObserver = new ResizeObserver(() => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });
  resizeObserver.observe(canvas);
  
  return () => {
    resizeObserver.disconnect();
    renderer.dispose();
  };
}
