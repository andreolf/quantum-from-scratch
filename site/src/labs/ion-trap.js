/**
 * L13: Ion chain and atom tweezers (3D)
 * Visualize trapped ions in a linear chain and optical tweezers for neutral atoms
 */
import * as THREE from 'three';

export function mountIonTrapLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 100%; margin: 0 auto; padding: 1rem;">
      <h3 style="margin-bottom: 1rem;">Lab L13: Ion Chain & Atom Tweezers</h3>
      
      <div id="ion-canvas" class="ion-stage" role="img" aria-label="3D view of a trapped ion chain or an array of neutral atoms in optical tweezers. Drag to rotate."></div>
      
      <div class="lab-controls seg-toggle" role="group" aria-label="Choose a platform">
        <button type="button" id="show-ions" class="seg-btn" aria-pressed="true">Ion Chain</button>
        <button type="button" id="show-tweezers" class="seg-btn" aria-pressed="false">Atom Tweezers</button>
      </div>
      
      <div class="lab-output" style="font-family: 'Courier New', monospace; font-size: 0.85rem;">
        <div id="mode-info" style="margin-bottom: 0.5rem;">
          <strong>Mode:</strong> <span id="mode-name">Ion Chain (Linear RF Trap)</span><br>
          <strong>Qubits:</strong> <span id="qubit-count">5 ions (¹⁷¹Yb⁺)</span><br>
          <strong>Spacing:</strong> <span id="spacing-info">~5 μm (Coulomb repulsion)</span>
        </div>
        <div style="color: #aaa; font-size: 0.8rem; line-height: 1.4;">
          <span id="mode-desc">Ions are trapped in a linear RF Paul trap. Coulomb repulsion keeps them evenly spaced (~5 μm). All-to-all connectivity via shared motional modes.</span>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#ion-canvas');
  const ionsBtn = container.querySelector('#show-ions');
  const tweezersBtn = container.querySelector('#show-tweezers');
  const modeName = container.querySelector('#mode-name');
  const qubitCount = container.querySelector('#qubit-count');
  const spacingInfo = container.querySelector('#spacing-info');
  const modeDesc = container.querySelector('#mode-desc');

  let mode = 'ions'; // 'ions' or 'tweezers'

  // Three.js setup
  const scene = new THREE.Scene();
  // Orthographic camera: no perspective stretch, so the ions stay round at any aspect ratio
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  let viewW = Math.max(canvas.clientWidth, 1);
  let viewH = Math.max(canvas.clientHeight, 1);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(viewW, viewH);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.display = 'block';
  canvas.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  // Ion chain: 5 ions in a line
  const ions = [];
  const ionSpacing = 1.5;
  for (let i = 0; i < 5; i++) {
    const geometry = new THREE.SphereGeometry(0.3, 32, 32);
    const material = new THREE.MeshPhongMaterial({ 
      color: 0xEEFF41, 
      emissive: 0xEEFF41, 
      emissiveIntensity: 0.3 
    });
    const ion = new THREE.Mesh(geometry, material);
    ion.position.x = (i - 2) * ionSpacing;
    ion.userData = { ionIdx: i };
    scene.add(ion);
    ions.push(ion);
  }

  // Linear Paul trap: four RF rods around the chain axis, plus a DC end cap at each end
  const trap = new THREE.Group();
  const rodMaterial = new THREE.MeshPhongMaterial({ color: 0x9a9a9a, specular: 0x666666, shininess: 60 });
  const rodGeometry = new THREE.CylinderGeometry(0.14, 0.14, 7.6, 24);
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([y, z]) => {
    const rod = new THREE.Mesh(rodGeometry, rodMaterial);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0, y * 0.95, z * 0.95);
    trap.add(rod);
  });
  const capMaterial = new THREE.MeshPhongMaterial({ color: 0x6a6a6a, specular: 0x444444, shininess: 40 });
  const capGeometry = new THREE.TorusGeometry(0.55, 0.12, 12, 32);
  [-4.1, 4.1].forEach(x => {
    const cap = new THREE.Mesh(capGeometry, capMaterial);
    cap.rotation.y = Math.PI / 2;
    cap.position.x = x;
    trap.add(cap);
  });
  scene.add(trap);

  // Atom tweezers: 2D array (3x3)
  const tweezers = [];
  const tweezerSpacing = 1.2;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      // Atom
      const atomGeometry = new THREE.SphereGeometry(0.25, 32, 32);
      const atomMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xFFFFFF, 
        emissive: 0xFFFFFF, 
        emissiveIntensity: 0.3 
      });
      const atom = new THREE.Mesh(atomGeometry, atomMaterial);
      atom.position.x = (i - 1) * tweezerSpacing;
      atom.position.z = (j - 1) * tweezerSpacing;
      atom.visible = false;
      scene.add(atom);

      // Laser beam, focused down onto the atom
      const beamGeometry = new THREE.CylinderGeometry(0.2, 0.04, 2.6, 16);
      const beamMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xEEFF41, 
        transparent: true, 
        opacity: 0.22 
      });
      const beam = new THREE.Mesh(beamGeometry, beamMaterial);
      beam.position.x = atom.position.x;
      beam.position.z = atom.position.z;
      beam.position.y = 1.55;
      beam.visible = false;
      scene.add(beam);

      tweezers.push({ atom, beam });
    }
  }

  // Orbit controls
  let isDragging = false;
  let lastX = 0, lastY = 0;
  let rotationY = 0.35, rotationX = 1.15;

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
      rotationX = Math.max(0.1, Math.min(Math.PI / 2, rotationX));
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
      rotationX = Math.max(0.1, Math.min(Math.PI / 2, rotationX));
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    }
  });

  canvas.addEventListener('touchend', () => isDragging = false);

  ionsBtn.addEventListener('click', () => {
    mode = 'ions';
    ionsBtn.setAttribute('aria-pressed', 'true');
    tweezersBtn.setAttribute('aria-pressed', 'false');
    
    ions.forEach(ion => ion.visible = true);
    trap.visible = true;
    tweezers.forEach(t => {
      t.atom.visible = false;
      t.beam.visible = false;
    });

    modeName.textContent = 'Ion Chain (Linear RF Trap)';
    qubitCount.textContent = '5 ions (¹⁷¹Yb⁺)';
    spacingInfo.textContent = '~5 μm (Coulomb repulsion)';
    modeDesc.textContent = 'Ions are trapped in a linear RF Paul trap. Coulomb repulsion keeps them evenly spaced (~5 μm). All-to-all connectivity via shared motional modes.';
  });

  tweezersBtn.addEventListener('click', () => {
    mode = 'tweezers';
    ionsBtn.setAttribute('aria-pressed', 'false');
    tweezersBtn.setAttribute('aria-pressed', 'true');
    
    ions.forEach(ion => ion.visible = false);
    trap.visible = false;
    tweezers.forEach(t => {
      t.atom.visible = true;
      t.beam.visible = true;
    });

    modeName.textContent = 'Atom Tweezers (Optical Dipole Trap)';
    qubitCount.textContent = '9 atoms (⁸⁷Rb)';
    spacingInfo.textContent = '~3 μm (laser focus limit)';
    modeDesc.textContent = 'Neutral atoms (Rb, Cs) trapped in focused laser beams. Arbitrary 2D/3D arrays. Rydberg blockade for entanglement. Used by QuEra, Pasqal.';
  });

  // Animation loop
  let rafId = null;
  
  function animate() {
    rafId = requestAnimationFrame(animate);

    // Gentle oscillation for ions
    if (mode === 'ions') {
      const time = Date.now() * 0.001;
      ions.forEach((ion, idx) => {
        ion.position.y = Math.sin(time + idx * 0.5) * 0.1;
      });
    }

    // Fit the scene both ways: whichever of width or height is tighter decides the zoom
    const halfW = mode === 'ions' ? 4.75 : tweezerSpacing + 0.25 + 0.75;
    const halfH = mode === 'ions' ? 1.9 : 2.6;
    const targetY = mode === 'ions' ? 0 : 1.35;
    const aspect = viewW / viewH;
    const hh = Math.max(halfH, halfW / aspect);
    const hw = hh * aspect;
    if (camera.top !== hh || camera.right !== hw) {
      camera.left = -hw;
      camera.right = hw;
      camera.top = hh;
      camera.bottom = -hh;
      camera.updateProjectionMatrix();
    }
    const radius = 20;
    camera.position.x = radius * Math.sin(rotationX) * Math.sin(rotationY);
    camera.position.y = targetY + radius * Math.cos(rotationX);
    camera.position.z = radius * Math.sin(rotationX) * Math.cos(rotationY);
    camera.lookAt(0, targetY, 0);

    renderer.render(scene, camera);
  }

  // Handle resize
  const resizeObserver = new ResizeObserver(() => {
    viewW = Math.max(canvas.clientWidth, 1);
    viewH = Math.max(canvas.clientHeight, 1);
    renderer.setSize(viewW, viewH);
  });
  resizeObserver.observe(canvas);

  animate();
  
  // Return cleanup function to stop animation loop
  return () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    resizeObserver.disconnect();
    renderer.dispose();
  };
}
