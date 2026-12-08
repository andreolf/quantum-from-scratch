/**
 * L11: Surface-code decoder game (distance-3)
 * Tap stabilizers to see syndrome, find and fix errors
 */

export function mountSurfaceCodeLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 100%; margin: 0 auto; padding: 1rem;">
      <h3 style="margin-bottom: 1rem;">Lab L11: Surface Code Decoder</h3>
      
      <div id="surface-grid-container" style="width: 100%; margin-bottom: 1rem; overflow: hidden;">
        <svg id="surface-grid" viewBox="0 0 400 400" style="width: 100%; height: auto; background: #000; border-radius: 4px; display: block; touch-action: none;">
          <!-- Distance-3 surface code: 9 data qubits + 8 ancilla (4 Z-type, 4 X-type) -->
        </svg>
      </div>
      
      <div class="lab-controls" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
        <button id="inject-error" style="min-height: 44px; padding: 0.75rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; font-family: Archivo, sans-serif;">Inject Error</button>
        <button id="measure-syndrome" style="min-height: 44px; padding: 0.75rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-family: Archivo, sans-serif;">Measure Syndrome</button>
        <button id="apply-correction" style="min-height: 44px; padding: 0.75rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-family: Archivo, sans-serif;" disabled>Apply Correction</button>
        <button id="reset-code" style="min-height: 44px; padding: 0.75rem; background: #222; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer; font-family: Archivo, sans-serif;">Reset</button>
      </div>
      
      <div class="lab-output" style="font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div><strong>Points:</strong> <span id="score">0</span></div>
        <div><strong>Status:</strong> <span id="status">Ready. Inject an error to start.</span></div>
        <div id="syndrome-display" style="margin-top: 0.5rem; display: none;">
          <strong>Syndrome:</strong>
          <div id="syndrome-bits" style="font-family: 'Courier New', monospace; color: #EEFF41;"></div>
        </div>
        <div style="margin-top: 0.5rem; color: #aaa; font-size: 0.85rem;">
          Black circles: data qubits • Yellow squares: Z-stabilizers • Cyan diamonds: X-stabilizers
        </div>
      </div>
    </div>
  `;

  const svg = container.querySelector('#surface-grid');
  const injectBtn = container.querySelector('#inject-error');
  const measureBtn = container.querySelector('#measure-syndrome');
  const correctBtn = container.querySelector('#apply-correction');
  const resetBtn = container.querySelector('#reset-code');
  const scoreDisplay = container.querySelector('#score');
  const statusDisplay = container.querySelector('#status');
  const syndromeDisplay = container.querySelector('#syndrome-display');
  const syndromeBits = container.querySelector('#syndrome-bits');

  let score = 0;
  let errors = new Set();
  let syndrome = [];
  let selectedQubit = null;
  let errorInjected = false;

  // Distance-3 surface code layout (9 data qubits in 3x3 grid)
  const dataQubits = [
    { id: 0, x: 100, y: 100 },
    { id: 1, x: 200, y: 100 },
    { id: 2, x: 300, y: 100 },
    { id: 3, x: 100, y: 200 },
    { id: 4, x: 200, y: 200 },
    { id: 5, x: 300, y: 200 },
    { id: 6, x: 100, y: 300 },
    { id: 7, x: 200, y: 300 },
    { id: 8, x: 300, y: 300 },
  ];

  // Z-stabilizers (measure Z₀Z₁Z₃Z₄, etc.)
  const zStabilizers = [
    { id: 'Z0', x: 150, y: 150, qubits: [0, 1, 3, 4] },
    { id: 'Z1', x: 250, y: 150, qubits: [1, 2, 4, 5] },
    { id: 'Z2', x: 150, y: 250, qubits: [3, 4, 6, 7] },
    { id: 'Z3', x: 250, y: 250, qubits: [4, 5, 7, 8] },
  ];

  // X-stabilizers (corners and edges)
  const xStabilizers = [
    { id: 'X0', x: 100, y: 150, qubits: [0, 3] },
    { id: 'X1', x: 300, y: 150, qubits: [2, 5] },
    { id: 'X2', x: 100, y: 250, qubits: [3, 6] },
    { id: 'X3', x: 300, y: 250, qubits: [5, 8] },
  ];

  function drawGrid() {
    svg.innerHTML = '';

    // Draw connections
    const connections = [
      [0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8],
      [0, 3], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8]
    ];
    connections.forEach(([a, b]) => {
      const qA = dataQubits[a];
      const qB = dataQubits[b];
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', qA.x);
      line.setAttribute('y1', qA.y);
      line.setAttribute('x2', qB.x);
      line.setAttribute('y2', qB.y);
      line.setAttribute('stroke', '#333');
      line.setAttribute('stroke-width', '2');
      svg.appendChild(line);
    });

    // Draw Z-stabilizers (squares)
    zStabilizers.forEach(stab => {
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', stab.x - 15);
      rect.setAttribute('y', stab.y - 15);
      rect.setAttribute('width', '30');
      rect.setAttribute('height', '30');
      rect.setAttribute('fill', syndrome.includes(stab.id) ? '#FF6B81' : '#EEFF41');
      rect.setAttribute('stroke', '#000');
      rect.setAttribute('stroke-width', '2');
      rect.setAttribute('rx', '2');
      rect.setAttribute('data-stab', stab.id);
      rect.style.cursor = 'pointer';
      svg.appendChild(rect);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', stab.x);
      text.setAttribute('y', stab.y + 5);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', '#000');
      text.setAttribute('font-size', '12');
      text.setAttribute('font-weight', 'bold');
      text.textContent = 'Z';
      svg.appendChild(text);
    });

    // Draw X-stabilizers (diamonds)
    xStabilizers.forEach(stab => {
      const diamond = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const d = `M ${stab.x},${stab.y - 15} L ${stab.x + 15},${stab.y} L ${stab.x},${stab.y + 15} L ${stab.x - 15},${stab.y} Z`;
      diamond.setAttribute('d', d);
      diamond.setAttribute('fill', syndrome.includes(stab.id) ? '#FF6B81' : '#00CED1');
      diamond.setAttribute('stroke', '#000');
      diamond.setAttribute('stroke-width', '2');
      diamond.setAttribute('data-stab', stab.id);
      diamond.style.cursor = 'pointer';
      svg.appendChild(diamond);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', stab.x);
      text.setAttribute('y', stab.y + 5);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', '#000');
      text.setAttribute('font-size', '12');
      text.setAttribute('font-weight', 'bold');
      text.textContent = 'X';
      svg.appendChild(text);
    });

    // Draw data qubits (circles)
    dataQubits.forEach(q => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', q.x);
      circle.setAttribute('cy', q.y);
      circle.setAttribute('r', '20');
      circle.setAttribute('fill', errors.has(q.id) ? '#FF6B81' : '#111');
      circle.setAttribute('stroke', selectedQubit === q.id ? '#EEFF41' : '#555');
      circle.setAttribute('stroke-width', selectedQubit === q.id ? '3' : '2');
      circle.setAttribute('data-qubit', q.id);
      circle.style.cursor = 'pointer';
      svg.appendChild(circle);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', q.x);
      text.setAttribute('y', q.y + 5);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', errors.has(q.id) ? '#000' : '#EEFF41');
      text.setAttribute('font-size', '14');
      text.setAttribute('font-weight', 'bold');
      text.textContent = q.id;
      svg.appendChild(text);
    });

    // Add click handlers
    svg.querySelectorAll('[data-qubit]').forEach(el => {
      el.addEventListener('click', () => {
        if (errorInjected && syndrome.length > 0) {
          selectedQubit = parseInt(el.getAttribute('data-qubit'));
          drawGrid();
          correctBtn.disabled = false;
          correctBtn.style.background = '#EEFF41';
          correctBtn.style.color = '#000';
        }
      });
    });
  }

  injectBtn.addEventListener('click', () => {
    // Inject single random error
    errors.clear();
    const errorQubit = Math.floor(Math.random() * 9);
    errors.add(errorQubit);
    selectedQubit = null;
    syndrome = [];
    errorInjected = true;
    syndromeDisplay.style.display = 'none';
    statusDisplay.textContent = 'Error injected. Measure syndrome to decode.';
    statusDisplay.style.color = '#EEFF41';
    measureBtn.disabled = false;
    correctBtn.disabled = true;
    correctBtn.style.background = '#333';
    correctBtn.style.color = '#EEFF41';
    drawGrid();
  });

  measureBtn.addEventListener('click', () => {
    // Compute syndrome (which stabilizers are violated)
    syndrome = [];
    zStabilizers.forEach(stab => {
      const parity = stab.qubits.filter(q => errors.has(q)).length % 2;
      if (parity === 1) syndrome.push(stab.id);
    });
    xStabilizers.forEach(stab => {
      const parity = stab.qubits.filter(q => errors.has(q)).length % 2;
      if (parity === 1) syndrome.push(stab.id);
    });

    syndromeDisplay.style.display = 'block';
    syndromeBits.textContent = syndrome.length > 0 ? syndrome.join(', ') : 'All stabilizers +1 (no errors detected)';
    statusDisplay.textContent = 'Syndrome measured. Tap the error qubit and apply correction.';
    drawGrid();
  });

  correctBtn.addEventListener('click', () => {
    if (selectedQubit === null) return;

    if (errors.has(selectedQubit)) {
      // Correct!
      score += 10;
      scoreDisplay.textContent = score;
      statusDisplay.textContent = '✓ Correct! Error fixed. +10 points.';
      statusDisplay.style.color = '#EEFF41';
      errors.clear();
      syndrome = [];
      selectedQubit = null;
      errorInjected = false;
      syndromeDisplay.style.display = 'none';
      correctBtn.disabled = true;
      correctBtn.style.background = '#333';
      correctBtn.style.color = '#EEFF41';
      drawGrid();
    } else {
      // Wrong!
      statusDisplay.textContent = '✗ Wrong qubit. The syndrome tells you which stabilizers saw the error.';
      statusDisplay.style.color = '#FF6B81';
    }
  });

  resetBtn.addEventListener('click', () => {
    errors.clear();
    syndrome = [];
    selectedQubit = null;
    errorInjected = false;
    score = 0;
    scoreDisplay.textContent = score;
    statusDisplay.textContent = 'Ready. Inject an error to start.';
    statusDisplay.style.color = '#fff';
    syndromeDisplay.style.display = 'none';
    correctBtn.disabled = true;
    correctBtn.style.background = '#333';
    correctBtn.style.color = '#EEFF41';
    drawGrid();
  });

  // Handle resize
  const resizeObserver = new ResizeObserver(() => {
    const containerWidth = container.clientWidth;
    if (containerWidth < 420) {
      svg.setAttribute('viewBox', '0 0 400 400');
    }
  });
  resizeObserver.observe(container);

  drawGrid();
}
