import * as THREE from 'three';

export function hero(canvasEl, readoutEl, pauseBtn) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvasEl.clientWidth / canvasEl.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 3);
  
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(canvasEl.clientWidth, canvasEl.clientHeight);
  renderer.setClearColor(0x000000, 1);
  canvasEl.appendChild(renderer.domElement);
  
  // Bloch sphere
  const sphereGeom = new THREE.SphereGeometry(1, 32, 32);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: 0x333333,
    wireframe: true,
    transparent: true,
    opacity: 0.3
  });
  const sphere = new THREE.Mesh(sphereGeom, sphereMat);
  scene.add(sphere);
  
  // Axes
  const axisLen = 1.2;
  const xAxis = createAxis(0xff0000, new THREE.Vector3(axisLen, 0, 0));
  const yAxis = createAxis(0x00ff00, new THREE.Vector3(0, axisLen, 0));
  const zAxis = createAxis(0xffff00, new THREE.Vector3(0, 0, axisLen));
  scene.add(xAxis, yAxis, zAxis);
  
  // State vector arrow
  const arrowHelper = new THREE.ArrowHelper(
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(0, 0, 0),
    1,
    0xEEFF41,
    0.2,
    0.1
  );
  scene.add(arrowHelper);
  
  // State
  let theta = 0;
  let phi = 0;
  let time = 0;
  let paused = false;
  
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
  });
  
  function animate() {
    requestAnimationFrame(animate);
    
    if (!paused) {
      time += 0.01;
      theta = Math.PI / 4 + 0.3 * Math.sin(time);
      phi = time * 0.5;
    }
    
    // Update state vector
    const x = Math.sin(theta) * Math.cos(phi);
    const y = Math.sin(theta) * Math.sin(phi);
    const z = Math.cos(theta);
    
    arrowHelper.setDirection(new THREE.Vector3(x, y, z));
    
    // Rotate camera slightly
    camera.position.x = 3 * Math.sin(time * 0.1);
    camera.position.z = 3 * Math.cos(time * 0.1);
    camera.lookAt(0, 0, 0);
    
    // Update readout
    readoutEl.textContent = `|ψ⟩ = ${formatComplex(Math.cos(theta/2))}|0⟩ + ${formatComplex(Math.sin(theta/2))}|1⟩`;
    
    renderer.render(scene, camera);
  }
  
  animate();
  
  // Resize handler
  const resizeOb = new ResizeObserver(() => {
    camera.aspect = canvasEl.clientWidth / canvasEl.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvasEl.clientWidth, canvasEl.clientHeight);
  });
  resizeOb.observe(canvasEl);
}

function createAxis(color, dir) {
  const material = new THREE.LineBasicMaterial({ color });
  const points = [new THREE.Vector3(0, 0, 0), dir];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  return new THREE.Line(geometry, material);
}

function formatComplex(val) {
  if (Math.abs(val) < 0.01) return '0';
  return val.toFixed(2);
}
