/**
 * L02: Bloch sphere you can rotate
 * Orbit the sphere, tap gates (X, Y, Z, H, S, T, Rθ) and watch the state vector animate
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Export the physics-to-three.js coordinate mapping.
 * Physics convention: (x, y, z) where +z is |0⟩ (top), +y toward viewer, +x right.
 * Three.js: (x, y, z) where +y is up, +z toward viewer, +x right.
 * Mapping: physics (nx, ny, nz) → three.js (nx, nz, -ny)
 * Exported for e2e testing - DO NOT REMOVE
 */
export function physicsToThreeCoords(nx, ny, nz) {
  return { x: nx, y: nz, z: -ny };
}

// Ensure function is not tree-shaken by marking it as a used export
if (typeof window !== 'undefined') {
  window.__physicsToThreeCoords = physicsToThreeCoords;
}

export function mountBlochHero(container) {
  // Clean hero version: just the rotating sphere, no controls
  container.innerHTML = `
    <div style="width: 100%; height: 100%; background: #000; border-radius: 8px; position: relative;"></div>
  `;

  const canvas = container.firstElementChild;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  // Start camera on -z side for consistency with lab
  camera.position.set(2.2, 2.2, -3.8);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setClearColor(0x000000);
  canvas.appendChild(renderer.domElement);

  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
  resizeObserver.observe(container);

  // Sphere
  const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
  const sphereMaterial = new THREE.MeshBasicMaterial({ 
    color: 0x222222, 
    wireframe: true, 
    transparent: true, 
    opacity: 0.3 
  });
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  scene.add(sphere);

  // Axes (gray reference axes showing three.js basis that maps to physics)
  const axisLength = 1.3;
  const xAxis = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 0), axisLength, 0x666666, 0.1, 0.1);
  const yAxis = new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, 0), axisLength, 0x666666, 0.1, 0.1);
  const zAxis = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), axisLength, 0x666666, 0.1, 0.1);
  scene.add(xAxis, yAxis, zAxis);

  // State arrow (start at |+⟩ for visual interest)
  const stateArrow = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0).normalize(), 
    new THREE.Vector3(0, 0, 0), 
    1, 
    0xEEFF41, 
    0.3, 
    0.2
  );
  scene.add(stateArrow);

  // Slow auto-rotation (orbit in x-z plane, centered on -z side, close to fill 75% of canvas)
  let time = Math.PI; // Start at -z side
  let rafId = null;
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // Render one static frame
    renderer.render(scene, camera);
  } else {
    function animate() {
      rafId = requestAnimationFrame(animate);
      time += 0.003;
      // Orbit radius ~2.5 centered around (0, 2.2, -3.8) for sphere to fill ~75% of view
      camera.position.x = 1.8 * Math.cos(time);
      camera.position.z = -3.8 + 1.5 * Math.sin(time);
      camera.position.y = 2.2;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    animate();
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    renderer.dispose();
  };
}

export function mountBlochLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Interactive Bloch Sphere</h3>
      <p style="font-size: 0.9rem; opacity: 0.8; margin: 0.5rem 0;">Drag sideways to rotate · Tap a gate to apply it</p>
      <div id="bloch-canvas" style="width: 100%; aspect-ratio: 1; background: #111; border-radius: 8px; position: relative; touch-action: pan-y pinch-zoom; max-height: min(400px, 45vh);"></div>
      <div class="lab-controls" style="margin-top: 1rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem;">
        <button class="gate-btn" data-gate="X" style="min-height: 44px; padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-size: 1rem;">X</button>
        <button class="gate-btn" data-gate="Y" style="min-height: 44px; padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-size: 1rem;">Y</button>
        <button class="gate-btn" data-gate="Z" style="min-height: 44px; padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-size: 1rem;">Z</button>
        <button class="gate-btn" data-gate="H" style="min-height: 44px; padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-size: 1rem;">H</button>
        <button class="gate-btn" data-gate="S" style="min-height: 44px; padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-size: 1rem;">S</button>
        <button class="gate-btn" data-gate="T" style="min-height: 44px; padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-size: 1rem;">T</button>
        <button class="gate-btn" data-gate="reset" style="min-height: 44px; padding: 0.5rem; background: #222; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer; grid-column: span 2; font-size: 1rem;">Reset to |0⟩</button>
      </div>
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.9rem; word-break: break-all;">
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
  // Camera on -z side (looking down +z axis), so physics +y maps to three.js -z (toward camera)
  camera.position.set(3, 3, -5);
  camera.lookAt(0, 0, 0);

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
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
  resizeObserver.observe(canvas);

  // Bloch sphere
  const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
  const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x222222, wireframe: true, transparent: true, opacity: 0.3 });
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  scene.add(sphere);

  // Axes in three.js coords using physics-to-three mapping
  const axisLength = 1.3;
  const physXDir = physicsToThreeCoords(1, 0, 0);
  const physYDir = physicsToThreeCoords(0, 1, 0);
  const physZDir = physicsToThreeCoords(0, 0, 1);
  const xAxis = new THREE.ArrowHelper(new THREE.Vector3(physXDir.x, physXDir.y, physXDir.z), new THREE.Vector3(0, 0, 0), axisLength, 0x666666, 0.1, 0.1);
  const yAxis = new THREE.ArrowHelper(new THREE.Vector3(physYDir.x, physYDir.y, physYDir.z), new THREE.Vector3(0, 0, 0), axisLength, 0x666666, 0.1, 0.1);
  const zAxis = new THREE.ArrowHelper(new THREE.Vector3(physZDir.x, physZDir.y, physZDir.z), new THREE.Vector3(0, 0, 0), axisLength, 0x666666, 0.1, 0.1);
  scene.add(xAxis);
  scene.add(yAxis);
  scene.add(zAxis);
  
  // Labels for |0⟩ and |1⟩ using CSS2DRenderer would be ideal, but for simplicity use sprites
  // Create text sprites for |0⟩ at z=1.5 and |1⟩ at z=-1.5
  const createTextSprite = (text, position) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 128;
    canvas.height = 64;
    ctx.fillStyle = '#EEFF41';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 64, 32);
    
    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({ map: texture });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.position.copy(position);
    sprite.scale.set(0.5, 0.25, 1);
    return sprite;
  };
  
  // Label all 6 basis states using physics-to-three mapping
  const labelDist = 1.5;
  const pos0 = physicsToThreeCoords(0, 0, 1);    // |0⟩ at physics +z (top)
  const pos1 = physicsToThreeCoords(0, 0, -1);   // |1⟩ at physics -z (bottom)
  const posPlus = physicsToThreeCoords(1, 0, 0); // |+⟩ at physics +x (right)
  const posMinus = physicsToThreeCoords(-1, 0, 0); // |-⟩ at physics -x (left)
  const posPlusI = physicsToThreeCoords(0, 1, 0); // |+i⟩ at physics +y (toward camera)
  const posMinusI = physicsToThreeCoords(0, -1, 0); // |-i⟩ at physics -y (away from camera)
  scene.add(createTextSprite('|0⟩', new THREE.Vector3(pos0.x * labelDist, pos0.y * labelDist, pos0.z * labelDist)));
  scene.add(createTextSprite('|1⟩', new THREE.Vector3(pos1.x * labelDist, pos1.y * labelDist, pos1.z * labelDist)));
  scene.add(createTextSprite('|+⟩', new THREE.Vector3(posPlus.x * labelDist, posPlus.y * labelDist, posPlus.z * labelDist)));
  scene.add(createTextSprite('|-⟩', new THREE.Vector3(posMinus.x * labelDist, posMinus.y * labelDist, posMinus.z * labelDist)));
  scene.add(createTextSprite('|+i⟩', new THREE.Vector3(posPlusI.x * labelDist, posPlusI.y * labelDist, posPlusI.z * labelDist)));
  scene.add(createTextSprite('|-i⟩', new THREE.Vector3(posMinusI.x * labelDist, posMinusI.y * labelDist, posMinusI.z * labelDist)));

  // State vector arrow (physics +z maps to three.js +y)
  let stateVector = new THREE.Vector3(0, 1, 0); // |0⟩ in three.js coords
  const stateArrow = new THREE.ArrowHelper(stateVector, new THREE.Vector3(0, 0, 0), 1, 0xEEFF41, 0.3, 0.2);
  scene.add(stateArrow);

  // Quantum state: complex amplitudes [alpha, beta] where alpha, beta are {re, im}
  let psi = [{ re: 1, im: 0 }, { re: 0, im: 0 }]; // |0⟩

  // Complex number helpers
  const cmul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
  const cadd = (a, b) => ({ re: a.re + b.re, im: a.im + b.im });
  const cconj = (a) => ({ re: a.re, im: -a.im });
  const cabs = (a) => Math.sqrt(a.re * a.re + a.im * a.im);
  const cnorm = (a) => a.re * a.re + a.im * a.im;

  function updateDisplay() {
    const [alpha, beta] = psi;
    
    // Bloch vector from ⟨X⟩, ⟨Y⟩, ⟨Z⟩
    // ⟨X⟩ = 2 Re(α* β)
    const alphaStar = cconj(alpha);
    const alphaStarBeta = cmul(alphaStar, beta);
    const nx = 2 * alphaStarBeta.re;
    
    // ⟨Y⟩ = 2 Im(α* β)
    const ny = 2 * alphaStarBeta.im;
    
    // ⟨Z⟩ = |α|² - |β|²
    const nz = cnorm(alpha) - cnorm(beta);
    
    // Map physics (nx, ny, nz) to three.js using physicsToThreeCoords
    const threeCoords = physicsToThreeCoords(nx, ny, nz);
    stateVector.set(threeCoords.x, threeCoords.y, threeCoords.z);
    const len = Math.sqrt(nx*nx + ny*ny + nz*nz);
    if (len > 0.01) {
      stateArrow.setDirection(stateVector.clone().normalize());
      stateArrow.setLength(len);
    }
    
    blochX.textContent = nx.toFixed(2);
    blochY.textContent = ny.toFixed(2);
    blochZ.textContent = nz.toFixed(2);
    
    // Display state
    const alphaMag = cabs(alpha);
    const betaMag = cabs(beta);
    
    if (alphaMag > 0.99 && betaMag < 0.01) {
      stateDisplay.textContent = '|0⟩';
    } else if (alphaMag < 0.01 && betaMag > 0.99) {
      stateDisplay.textContent = '|1⟩';
    } else {
      const formatC = (c) => {
        if (Math.abs(c.im) < 0.01) return c.re.toFixed(2);
        if (Math.abs(c.re) < 0.01) return `${c.im.toFixed(2)}i`;
        const sign = c.im >= 0 ? '+' : '';
        return `${c.re.toFixed(2)}${sign}${c.im.toFixed(2)}i`;
      };
      stateDisplay.textContent = `${formatC(alpha)}|0⟩ + ${formatC(beta)}|1⟩`;
    }
  }

  // Gate operations (exact complex matrices)
  function applyGate(gate) {
    const [alpha, beta] = psi;
    const sqrt2 = 1 / Math.sqrt(2);
    
    switch (gate) {
      case 'X': // Pauli X: [[0, 1], [1, 0]]
        psi = [beta, alpha];
        break;
        
      case 'Y': // Pauli Y: [[0, -i], [i, 0]]
        psi = [
          { re: beta.im, im: -beta.re }, // -i * beta
          { re: -alpha.im, im: alpha.re }  // i * alpha
        ];
        break;
        
      case 'Z': // Pauli Z: [[1, 0], [0, -1]]
        psi = [alpha, { re: -beta.re, im: -beta.im }];
        break;
        
      case 'H': // Hadamard: 1/√2 [[1, 1], [1, -1]]
        psi = [
          { re: sqrt2 * (alpha.re + beta.re), im: sqrt2 * (alpha.im + beta.im) },
          { re: sqrt2 * (alpha.re - beta.re), im: sqrt2 * (alpha.im - beta.im) }
        ];
        break;
        
      case 'S': // S gate: [[1, 0], [0, i]]
        psi = [
          alpha,
          { re: -beta.im, im: beta.re } // i * beta
        ];
        break;
        
      case 'T': // T gate: [[1, 0], [0, e^(iπ/4)]]
        const t = Math.sqrt(0.5); // cos(π/4) = sin(π/4) = 1/√2
        psi = [
          alpha,
          { re: t * (beta.re - beta.im), im: t * (beta.re + beta.im) }
        ];
        break;
        
      case 'reset':
        psi = [{ re: 1, im: 0 }, { re: 0, im: 0 }];
        break;
    }
    
    // Renormalize (handle numerical errors)
    const norm = Math.sqrt(cnorm(psi[0]) + cnorm(psi[1]));
    psi[0] = { re: psi[0].re / norm, im: psi[0].im / norm };
    psi[1] = { re: psi[1].re / norm, im: psi[1].im / norm };
    
    updateDisplay();
  }

  const abortController = new AbortController();
  
  container.querySelectorAll('.gate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyGate(btn.getAttribute('data-gate'));
    }, { signal: abortController.signal });
  });

  // Mouse rotation
  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
  }, { signal: abortController.signal });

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
  }, { signal: abortController.signal });

  canvas.addEventListener('mouseup', () => {
    isDragging = false;
  }, { signal: abortController.signal });

  // Touch support - only rotate on horizontal drags, allow vertical scrolling
  let touchStartPos = { x: 0, y: 0 };
  
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
      // Two-finger touch can rotate in both directions
      isDragging = true;
      previousMousePosition = { 
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2
      };
    }
  }, { signal: abortController.signal });

  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) {
      const dx = e.touches[0].clientX - touchStartPos.x;
      const dy = e.touches[0].clientY - touchStartPos.y;
      
      // Only start dragging if horizontal movement is dominant
      if (!isDragging && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 5) {
        isDragging = true;
        e.preventDefault();
      }
      
      if (isDragging) {
        const deltaMove = {
          x: e.touches[0].clientX - previousMousePosition.x,
          y: 0 // No vertical rotation on single touch
        };
        
        camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaMove.x * 0.01);
        camera.lookAt(0, 0, 0);
        
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        e.preventDefault();
      }
    } else if (e.touches.length === 2 && isDragging) {
      const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      
      const deltaMove = {
        x: centerX - previousMousePosition.x,
        y: centerY - previousMousePosition.y
      };
      
      camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaMove.x * 0.01);
      camera.position.applyAxisAngle(new THREE.Vector3(1, 0, 0), deltaMove.y * 0.01);
      camera.lookAt(0, 0, 0);
      
      previousMousePosition = { x: centerX, y: centerY };
      e.preventDefault();
    }
  }, { signal: abortController.signal });

  canvas.addEventListener('touchend', () => {
    isDragging = false;
  }, { signal: abortController.signal });

  updateDisplay();
  
  let animationId = null;
  function animate() {
    animationId = requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }
  animate();
  
  // Expose state for testing
  container._blochLabState = {
    getPhysicsVector: () => {
      const [alpha, beta] = psi;
      const alphaStar = cconj(alpha);
      const alphaStarBeta = cmul(alphaStar, beta);
      return {
        x: 2 * alphaStarBeta.re,
        y: 2 * alphaStarBeta.im,
        z: cnorm(alpha) - cnorm(beta)
      };
    },
    getScreenDirection: () => {
      // Project arrow origin and tip to screen space
      const origin = new THREE.Vector3(0, 0, 0);
      // Use stateVector (normalized three.js coordinates) for the tip
      const tip = stateVector.clone();
      
      origin.project(camera);
      tip.project(camera);
      
      // Map physics basis vectors through physics-to-three mapping: (x,y,z) → (x, z, -y)
      const physXMapped = new THREE.Vector3(1, 0, 0);   // physics (1,0,0) → three (1,0,0)
      const physYMapped = new THREE.Vector3(0, 0, -1);  // physics (0,1,0) → three (0,0,-1)
      const physZMapped = new THREE.Vector3(0, 1, 0);   // physics (0,0,1) → three (0,1,0)
      
      // Get world-space positions for determinant calculation
      const worldX = { x: physXMapped.x, y: physXMapped.y, z: physXMapped.z };
      const worldY = { x: physYMapped.x, y: physYMapped.y, z: physYMapped.z };
      const worldZ = { x: physZMapped.x, y: physZMapped.y, z: physZMapped.z };
      
      // Get view-space z before projection (distance from camera)
      const originViewZ = origin.clone().applyMatrix4(camera.matrixWorldInverse).z;
      const yTipViewZ = physYMapped.clone().applyMatrix4(camera.matrixWorldInverse).z;
      
      // Project to screen
      physXMapped.project(camera);
      physYMapped.project(camera);
      physZMapped.project(camera);
      
      return {
        originZ: origin.z,
        tipZ: tip.z,
        worldBasis: { x: worldX, y: worldY, z: worldZ },
        viewZOrigin: originViewZ,
        viewZYTip: yTipViewZ,
        screenX: { x: physXMapped.x, y: physXMapped.y },
        screenY: { x: physYMapped.x, y: physYMapped.y },
        screenZ: { x: physZMapped.x, y: physZMapped.y }
      };
    },
    applyGate: (gate) => applyGate(gate)
  };
  
  return () => {
    if (animationId) cancelAnimationFrame(animationId);
    abortController.abort();
    resizeObserver.disconnect();
    
    // Dispose THREE.js resources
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
    
    // Force WebGL context loss to free GPU memory
    const gl = renderer.getContext();
    if (gl) {
      const loseContext = gl.getExtension('WEBGL_lose_context');
      if (loseContext) loseContext.loseContext();
    }
    renderer.dispose();
    
    // Clear the container
    if (container) container.innerHTML = '';
  };
}
