/**
 * L13: Ion chain and atom tweezers (3D)
 * Visualize trapped ions in a linear chain and optical tweezers for neutral atoms
 */
import * as THREE from 'three';

export function mountIonTrapLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 100%; margin: 0 auto; padding: 1rem;">
      <h3 style="margin-bottom: 1rem;">Lab L13: Ion Chain & Atom Tweezers</h3>
      
      <div id="ion-canvas" style="width: 100%; height: min(400px, 75vw); background: #000; border-radius: 4px; position: relative; touch-action: none; margin-bottom: 1rem;"></div>
      
      <div class="lab-controls" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
        <button id="show-ions" style="min-height: 44px; padding: 0.75rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; font-family: Archivo, sans-serif;">Ion Chain</button>
        <button id="show-tweezers" style="min-height: 44px; padding: 0.75rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-family: Archivo, sans-serif;">Atom Tweezers</button>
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
  const aspect = canvas.clientWidth / canvas.clientHeight;
  const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
  camera.position.set(0, 3, 8);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x000000);
  canvas.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0xffffff, 0.8);
  pointLight.position.set(5, 5, 5);
  scene.add(pointLight);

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

  // Trap electrodes (simple representation)
  const trapGeometry = new THREE.CylinderGeometry(0.1, 0.1, 8, 16);
  const trapMaterial = new THREE.MeshPhongMaterial({ color: 0x444444 });
  const topElectrode = new THREE.Mesh(trapGeometry, trapMaterial);
  topElectrode.rotation.z = Math.PI / 2;
  topElectrode.position.y = 1.5;
  scene.add(topElectrode);
  const bottomElectrode = new THREE.Mesh(trapGeometry, trapMaterial);
  bottomElectrode.rotation.z = Math.PI / 2;
  bottomElectrode.position.y = -1.5;
  scene.add(bottomElectrode);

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

      // Laser beam (cone from above)
      const beamGeometry = new THREE.CylinderGeometry(0.1, 0.05, 2, 16);
      const beamMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xEEFF41, 
        transparent: true, 
        opacity: 0.22 
      });
      const beam = new THREE.Mesh(beamGeometry, beamMaterial);
      beam.position.x = atom.position.x;
      beam.position.z = atom.position.z;
      beam.position.y = 2;
      beam.visible = false;
      scene.add(beam);

      tweezers.push({ atom, beam });
    }
  }

  // Orbit controls
  let isDragging = false;
  let lastX = 0, lastY = 0;
  let rotationY = 0, rotationX = 0.3;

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
      rotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotationX));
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
      rotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotationX));
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    }
  });

  canvas.addEventListener('touchend', () => isDragging = false);

  ionsBtn.addEventListener('click', () => {
    mode = 'ions';
    ionsBtn.style.background = '#EEFF41';
    ionsBtn.style.color = '#000';
    tweezersBtn.style.background = '#333';
    tweezersBtn.style.color = '#EEFF41';
    
    ions.forEach(ion => ion.visible = true);
    topElectrode.visible = true;
    bottomElectrode.visible = true;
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
    ionsBtn.style.background = '#333';
    ionsBtn.style.color = '#EEFF41';
    tweezersBtn.style.background = '#EEFF41';
    tweezersBtn.style.color = '#000';
    
    ions.forEach(ion => ion.visible = false);
    topElectrode.visible = false;
    bottomElectrode.visible = false;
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

    // Fit the camera to what's on screen, so all 5 ions (or all 9 atoms) show on a narrow phone too
    const halfW = mode === 'ions' ? 2 * ionSpacing + 0.3 + 0.6 : tweezerSpacing + 0.25 + 0.8;
    const halfH = mode === 'ions' ? 1.5 + 0.4 : tweezerSpacing + 0.25 + 0.8;
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const tanH = tanV * camera.aspect;
    const radius = Math.max(halfW / tanH, halfH / tanV, 5) + 1;
    camera.position.x = radius * Math.sin(rotationX) * Math.sin(rotationY);
    camera.position.y = radius * Math.cos(rotationX);
    camera.position.z = radius * Math.sin(rotationX) * Math.cos(rotationY);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  // Handle resize
  const resizeObserver = new ResizeObserver(() => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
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
