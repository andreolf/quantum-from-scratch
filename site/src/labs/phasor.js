/**
 * L01: Phasor playground
 * Spin a complex number on the plane and see that multiplying = rotating + scaling
 */
import * as THREE from 'three';

export function mountPhasorLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Lab L01: Phasor Playground</h3>
      <div id="phasor-canvas" style="width: 100%; aspect-ratio: 1; max-height: 400px; background: #111; border-radius: 8px; position: relative;"></div>
      <div class="lab-controls" style="margin-top: 1rem;">
        <label style="display: block;">Angle θ: 
          <input type="range" id="phasor-angle" min="0" max="6.28" step="0.01" value="0.785" style="width: 100%; max-width: 300px;">
          <span id="phasor-angle-display">0.79</span> rad
        </label>
        <label style="display: block; margin-top: 0.5rem;">Magnitude r: 
          <input type="range" id="phasor-mag" min="0.1" max="2" step="0.1" value="1" style="width: 100%; max-width: 300px;">
          <span id="phasor-mag-display">1.0</span>
        </label>
      </div>
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace;">
        <div>z = <span id="phasor-cartesian">0.71 + 0.71i</span></div>
        <div>z = <span id="phasor-polar">1.0 · e^(i·0.79)</span></div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#phasor-canvas');
  const angleSlider = container.querySelector('#phasor-angle');
  const angleDisplay = container.querySelector('#phasor-angle-display');
  const magSlider = container.querySelector('#phasor-mag');
  const magDisplay = container.querySelector('#phasor-mag-display');
  const cartesianDisplay = container.querySelector('#phasor-cartesian');
  const polarDisplay = container.querySelector('#phasor-polar');

  // Three.js setup
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-2.5, 2.5, 2.5, -2.5, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x111111);
  canvas.appendChild(renderer.domElement);

  // Grid
  const gridHelper = new THREE.GridHelper(5, 10, 0x444444, 0x222222);
  gridHelper.rotation.x = Math.PI / 2;
  scene.add(gridHelper);

  // Axes
  const axesHelper = new THREE.AxesHelper(2.5);
  scene.add(axesHelper);

  // Phasor arrow
  const arrowGroup = new THREE.Group();
  scene.add(arrowGroup);
  
  const abortController = new AbortController();
  let rafId = null;

  function updatePhasor() {
    const theta = parseFloat(angleSlider.value);
    const r = parseFloat(magSlider.value);
    
    angleDisplay.textContent = theta.toFixed(2);
    magDisplay.textContent = r.toFixed(1);
    
    const x = r * Math.cos(theta);
    const y = r * Math.sin(theta);
    
    cartesianDisplay.textContent = `${x.toFixed(2)} + ${y.toFixed(2)}i`;
    polarDisplay.textContent = `${r.toFixed(1)} · e^(i·${theta.toFixed(2)})`;
    
    // Update arrow
    arrowGroup.clear();
    const origin = new THREE.Vector3(0, 0, 0);
    const dir = new THREE.Vector3(x, y, 0).normalize();
    const arrow = new THREE.ArrowHelper(dir, origin, r, 0xEEFF41, 0.3, 0.2);
    arrowGroup.add(arrow);
  }

  angleSlider.addEventListener('input', updatePhasor, { signal: abortController.signal });
  magSlider.addEventListener('input', updatePhasor, { signal: abortController.signal });
  
  updatePhasor();
  
  function animate() {
    rafId = requestAnimationFrame(animate);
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
    
    // Force WebGL context loss
    const gl = renderer.getContext();
    if (gl) {
      const loseContext = gl.getExtension('WEBGL_lose_context');
      if (loseContext) loseContext.loseContext();
    }
    
    renderer.dispose();
  };
}
