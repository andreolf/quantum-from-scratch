/**
 * L12: Take-apart dilution refrigerator
 * Three.js exploded view: 300 K → 50 K → 4 K → still → cold plate → mixing chamber
 */
import * as THREE from 'three';

export function mountDilutionFridgeLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 100%; margin: 0 auto; padding: 1rem;">
      <h3 style="margin-bottom: 1rem;">Lab L12: Take-Apart Dilution Refrigerator</h3>
      
      <div id="fridge-canvas" style="width: 100%; height: 400px; background: #000; border-radius: 4px; position: relative; touch-action: none; margin-bottom: 1rem;"></div>
      
      <div class="lab-controls" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
        <button id="explode-btn" style="min-height: 44px; padding: 0.75rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; font-family: Archivo, sans-serif;">Explode View</button>
        <button id="collapse-btn" style="min-height: 44px; padding: 0.75rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-family: Archivo, sans-serif;">Collapse</button>
      </div>
      
      <div class="lab-output" style="font-family: 'Courier New', monospace; font-size: 0.85rem;">
        <div id="stage-info" style="margin-bottom: 0.5rem;">
          <strong>Stage:</strong> <span id="stage-name">300 K (Room Temperature)</span><br>
          <strong>Temp:</strong> <span id="stage-temp">~300 K (~27°C)</span>
        </div>
        <div style="color: #aaa; font-size: 0.8rem; line-height: 1.4;">
          Tap a stage to see its temperature. Exploded view shows the full cryogenic chain from room temperature to the mixing chamber (~10 mK).
        </div>
        <div style="margin-top: 0.5rem; color: #aaa; font-size: 0.75rem;">
          Source: Oxford Instruments Triton dilution refrigerator specs (approximate temperatures)
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#fridge-canvas');
  const explodeBtn = container.querySelector('#explode-btn');
  const collapseBtn = container.querySelector('#collapse-btn');
  const stageName = container.querySelector('#stage-name');
  const stageTemp = container.querySelector('#stage-temp');

  // State
  let exploded = false;
  let selectedStage = 0;

  // Stages (from top to bottom)
  const stages = [
    { name: '300 K Shield', temp: '~300 K (~27°C)', color: 0x666666, y: 0 },
    { name: '50 K Shield', temp: '~50 K (-223°C)', color: 0x888888, y: 0 },
    { name: '4 K Shield', temp: '~4 K (-269°C)', color: 0xAAAAAA, y: 0 },
    { name: 'Still', temp: '~0.8 K (-272.4°C)', color: 0xCCCCCC, y: 0 },
    { name: 'Cold Plate', temp: '~0.1 K (-273.05°C)', color: 0xDDDDDD, y: 0 },
    { name: 'Mixing Chamber', temp: '~0.01 K (-273.14°C)', color: 0xEEFF41, y: 0 },
  ];

  // Three.js setup
  const scene = new THREE.Scene();
  const aspect = canvas.clientWidth / canvas.clientHeight;
  const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
  camera.position.set(0, 5, 10);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x000000);
  canvas.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.4);
  directionalLight.position.set(5, 10, 5);
  scene.add(directionalLight);

  // Create stage cylinders
  const stageMeshes = [];
  stages.forEach((stage, idx) => {
    const radius = 1.5 - idx * 0.2;
    const height = 1.2;
    const geometry = new THREE.CylinderGeometry(radius, radius, height, 32);
    const material = new THREE.MeshPhongMaterial({ color: stage.color });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData = { stageIdx: idx };
    mesh.position.y = -idx * 1.3;
    stage.y = mesh.position.y;
    scene.add(mesh);
    stageMeshes.push(mesh);
  });

  // Orbit controls (mouse/touch)
  let isDragging = false;
  let lastX = 0, lastY = 0;
  let rotationY = 0, rotationX = 1.2; // Start at a more side-on angle (was 0.3)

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

  // Click to select stage
  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera({ x, y }, camera);
    const intersects = raycaster.intersectObjects(stageMeshes);
    if (intersects.length > 0) {
      selectedStage = intersects[0].object.userData.stageIdx;
      updateStageInfo();
    }
  });

  function updateStageInfo() {
    const stage = stages[selectedStage];
    stageName.textContent = stage.name;
    stageTemp.textContent = stage.temp;
  }

  explodeBtn.addEventListener('click', () => {
    exploded = true;
    explodeBtn.disabled = true;
    explodeBtn.style.background = '#333';
    explodeBtn.style.color = '#EEFF41';
    collapseBtn.disabled = false;
    collapseBtn.style.background = '#EEFF41';
    collapseBtn.style.color = '#000';
  });

  collapseBtn.addEventListener('click', () => {
    exploded = false;
    explodeBtn.disabled = false;
    explodeBtn.style.background = '#EEFF41';
    explodeBtn.style.color = '#000';
    collapseBtn.disabled = true;
    collapseBtn.style.background = '#333';
    collapseBtn.style.color = '#EEFF41';
  });

  // Animation loop
  let rafId = null;
  
  function animate() {
    rafId = requestAnimationFrame(animate);

    // Smooth explode/collapse animation
    stageMeshes.forEach((mesh, idx) => {
      const targetY = exploded ? -idx * 2.5 : -idx * 1.3;
      mesh.position.y += (targetY - mesh.position.y) * 0.1;
    });

    // Update camera orbit
    const radius = 10;
    camera.position.x = radius * Math.sin(rotationX) * Math.sin(rotationY);
    camera.position.y = radius * Math.cos(rotationX) + 2;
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

  updateStageInfo();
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
