/**
 * L03: Circuit Builder (inline)
 * Tap a gate, tap a wire to place it; up to 5 qubits
 * Live amplitude bars, measurement histogram, challenges
 */

export function mountCircuitBuilder(container) {
  container.innerHTML = `
    <div class="circuit-builder">
      <div class="circuit-header">
        <h3>Circuit Builder</h3>
        <div class="qubit-selector">
          <button class="qubit-btn active" data-qubits="1">1 qubit</button>
          <button class="qubit-btn" data-qubits="2">2 qubits</button>
          <button class="qubit-btn" data-qubits="3">3 qubits</button>
        </div>
      </div>
      
      <div class="gate-palette">
        <div class="gate-category">
          <span class="category-label">Single-qubit</span>
          <button class="gate-btn" data-gate="H">H</button>
          <button class="gate-btn" data-gate="X">X</button>
          <button class="gate-btn" data-gate="Y">Y</button>
          <button class="gate-btn" data-gate="Z">Z</button>
          <button class="gate-btn" data-gate="S">S</button>
          <button class="gate-btn" data-gate="T">T</button>
        </div>
        <div class="gate-category">
          <span class="category-label">Multi-qubit</span>
          <button class="gate-btn" data-gate="CNOT">CNOT</button>
          <button class="gate-btn" data-gate="CZ">CZ</button>
          <button class="gate-btn" data-gate="SWAP">SWAP</button>
        </div>
        <div class="gate-category">
          <span class="category-label">Measure</span>
          <button class="gate-btn" data-gate="M">M</button>
        </div>
      </div>

      <div class="circuit-canvas-wrapper" style="position: relative; width: 100%; max-width: 800px; margin: 0 auto;">
        <canvas class="circuit-canvas" style="width: 100%; height: auto; max-width: 800px;"></canvas>
        <div class="circuit-hint" style="text-align: center; margin-top: 0.5rem; font-size: 0.9rem;">Tap a gate, then tap a wire to place it</div>
      </div>

      <div class="circuit-controls">
        <button class="control-btn" id="run-circuit">Run (1000 shots)</button>
        <button class="control-btn secondary" id="clear-circuit">Clear</button>
        <button class="control-btn secondary" id="export-qiskit">Export to Qiskit</button>
      </div>

      <div class="circuit-results">
        <div class="amplitude-display">
          <h4>State Amplitudes</h4>
          <div class="amplitude-bars"></div>
        </div>
        <div class="histogram-display">
          <h4>Measurement Results (1000 shots)</h4>
          <canvas class="histogram-canvas" width="400" height="200"></canvas>
        </div>
      </div>

      <div class="qiskit-export" style="display: none;">
        <h4>Qiskit Code</h4>
        <pre class="qiskit-code"></pre>
        <button class="control-btn secondary" id="close-export">Close</button>
      </div>
    </div>
  `;

  // State
  let numQubits = 1;
  let selectedGate = null;
  let circuit = []; // Array of {gate, qubit, col, control} objects
  let stateVector = [1, 0]; // |0⟩
  let measurements = {};

  // Canvas setup
  const canvas = container.querySelector('.circuit-canvas');
  const ctx = canvas.getContext('2d');
  const histCanvas = container.querySelector('.histogram-canvas');
  const histCtx = histCanvas.getContext('2d');
  
  // Responsive canvas sizing
  function resizeCanvas() {
    const wrapper = canvas.parentElement;
    const width = Math.min(wrapper.clientWidth, 800);
    // Height needs to accommodate all qubits: 50 (top margin) + numQubits * 60 + 50 (bottom margin)
    const minHeight = 50 + numQubits * 60 + 50;
    const height = Math.max(minHeight, width / 2);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    
    const histWidth = Math.min(wrapper.clientWidth, 400);
    const histHeight = histWidth / 2;
    histCanvas.width = histWidth * dpr;
    histCanvas.height = histHeight * dpr;
    histCanvas.style.width = `${histWidth}px`;
    histCanvas.style.height = `${histHeight}px`;
    histCtx.scale(dpr, dpr);
    
    drawCircuit();
  }
  
  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas.parentElement);

  // Colors (Signal brand)
  const BLACK = '#000';
  const HIGHLIGHTER = '#EEFF41';
  const GRAY = '#666';
  const LIGHT_GRAY = '#ccc';

  // Gate matrices
  const gates = {
    H: [[1, 1], [1, -1]].map(row => row.map(x => x / Math.sqrt(2))),
    X: [[0, 1], [1, 0]],
    Y: [[0, {re: 0, im: -1}], [{re: 0, im: 1}, 0]],
    Z: [[1, 0], [0, -1]],
    S: [[1, 0], [0, {re: 0, im: 1}]],
    T: [[1, 0], [0, {re: Math.cos(Math.PI/4), im: Math.sin(Math.PI/4)}]]
  };

  // Complex number helpers
  function complexMul(a, b) {
    if (typeof a === 'number') a = {re: a, im: 0};
    if (typeof b === 'number') b = {re: b, im: 0};
    return {
      re: a.re * b.re - a.im * b.im,
      im: a.re * b.im + a.im * b.re
    };
  }

  function complexAdd(a, b) {
    if (typeof a === 'number') a = {re: a, im: 0};
    if (typeof b === 'number') b = {re: b, im: 0};
    return {re: a.re + b.re, im: a.im + b.im};
  }

  function complexAbs(c) {
    if (typeof c === 'number') return Math.abs(c);
    return Math.sqrt(c.re * c.re + c.im * c.im);
  }

  function ensureComplex(x) {
    return typeof x === 'number' ? {re: x, im: 0} : x;
  }

  // Apply single-qubit gate
  function applySingleQubitGate(state, gate, qubit) {
    const dim = state.length;
    const newState = new Array(dim);
    const qubitSize = Math.pow(2, qubit);
    const blockSize = qubitSize * 2;

    for (let i = 0; i < dim; i++) {
      const block = Math.floor(i / blockSize) * blockSize;
      const offset = i % qubitSize;
      const bit = (Math.floor(i / qubitSize) % 2);
      
      const i0 = block + offset;
      const i1 = block + offset + qubitSize;

      if (bit === 0) {
        const a = ensureComplex(state[i0]);
        const b = ensureComplex(state[i1]);
        const g00 = ensureComplex(gate[0][0]);
        const g01 = ensureComplex(gate[0][1]);
        const g10 = ensureComplex(gate[1][0]);
        const g11 = ensureComplex(gate[1][1]);
        
        newState[i0] = complexAdd(complexMul(g00, a), complexMul(g01, b));
        newState[i1] = complexAdd(complexMul(g10, a), complexMul(g11, b));
      }
    }
    
    return newState;
  }

  // Apply CNOT
  function applyCNOT(state, control, target) {
    const newState = [...state];
    const dim = state.length;
    
    for (let i = 0; i < dim; i++) {
      const controlBit = (i >> control) & 1;
      if (controlBit === 1) {
        const targetMask = 1 << target;
        const flipped = i ^ targetMask;
        [newState[i], newState[flipped]] = [state[flipped], state[i]];
      }
    }
    
    return newState;
  }

  // Simulate circuit
  function runCircuit() {
    const dim = Math.pow(2, numQubits);
    stateVector = new Array(dim).fill(0);
    stateVector[0] = 1; // |00...0⟩

    // Sort gates by column
    const sortedGates = [...circuit].sort((a, b) => a.col - b.col);

    for (const op of sortedGates) {
      if (op.gate === 'M') continue; // Skip measurements during evolution
      
      if (op.gate === 'CNOT') {
        stateVector = applyCNOT(stateVector, op.control, op.qubit);
      } else if (op.gate === 'CZ') {
        // CZ: phase flip on |11⟩
        for (let i = 0; i < stateVector.length; i++) {
          const controlBit = (i >> op.control) & 1;
          const targetBit = (i >> op.qubit) & 1;
          if (controlBit === 1 && targetBit === 1) {
            const c = ensureComplex(stateVector[i]);
            stateVector[i] = {re: -c.re, im: -c.im};
          }
        }
      } else if (op.gate === 'SWAP') {
        // SWAP two qubits
        const newState = [...stateVector];
        for (let i = 0; i < stateVector.length; i++) {
          const bit1 = (i >> op.qubit) & 1;
          const bit2 = (i >> op.control) & 1;
          if (bit1 !== bit2) {
            const mask1 = 1 << op.qubit;
            const mask2 = 1 << op.control;
            const swapped = (i ^ mask1) ^ mask2;
            newState[swapped] = stateVector[i];
          }
        }
        stateVector = newState;
      } else {
        // Single-qubit gate
        stateVector = applySingleQubitGate(stateVector, gates[op.gate], op.qubit);
      }
    }

    updateAmplitudes();
    
    // Simulate measurements (1000 shots)
    measurements = {};
    for (let shot = 0; shot < 1000; shot++) {
      const probs = stateVector.map(a => complexAbs(a) ** 2);
      const rand = Math.random();
      let cumulative = 0;
      let outcome = 0;
      
      for (let i = 0; i < probs.length; i++) {
        cumulative += probs[i];
        if (rand < cumulative) {
          outcome = i;
          break;
        }
      }
      
      const bitstring = outcome.toString(2).padStart(numQubits, '0');
      measurements[bitstring] = (measurements[bitstring] || 0) + 1;
    }
    
    updateHistogram();
  }

  // Update amplitude bars
  function updateAmplitudes() {
    const ampContainer = container.querySelector('.amplitude-bars');
    ampContainer.innerHTML = '';
    
    for (let i = 0; i < stateVector.length; i++) {
      const amp = stateVector[i];
      const prob = complexAbs(amp) ** 2;
      const bitstring = i.toString(2).padStart(numQubits, '0');
      
      const bar = document.createElement('div');
      bar.className = 'amplitude-bar';
      bar.innerHTML = `
        <span class="basis-label">|${bitstring}⟩</span>
        <div class="bar-bg">
          <div class="bar-fill" style="width: ${prob * 100}%; background: ${HIGHLIGHTER}"></div>
        </div>
        <span class="prob-label">${(prob * 100).toFixed(1)}%</span>
      `;
      ampContainer.appendChild(bar);
    }
  }

  // Update histogram
  function updateHistogram() {
    const logicalWidth = parseInt(histCanvas.style.width);
    const logicalHeight = parseInt(histCanvas.style.height);
    
    histCtx.clearRect(0, 0, logicalWidth, logicalHeight);
    
    const entries = Object.entries(measurements).sort((a, b) => 
      parseInt(a[0], 2) - parseInt(b[0], 2)
    );
    
    if (entries.length === 0) return;
    
    const maxCount = Math.max(...entries.map(([_, count]) => count));
    const barWidth = logicalWidth / entries.length;
    
    entries.forEach(([bitstring, count], idx) => {
      const height = (count / maxCount) * (logicalHeight - 40);
      const x = idx * barWidth;
      const y = logicalHeight - height - 20;
      
      // Bar
      histCtx.fillStyle = HIGHLIGHTER;
      histCtx.fillRect(x + 5, y, barWidth - 10, height);
      
      // Label
      histCtx.fillStyle = BLACK;
      histCtx.font = '12px Archivo, sans-serif';
      histCtx.textAlign = 'center';
      histCtx.fillText(bitstring, x + barWidth/2, logicalHeight - 5);
      histCtx.fillText(count.toString(), x + barWidth/2, y - 5);
    });
  }

  // Draw circuit
  function drawCircuit() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const wireY = (q) => 50 + q * 60;
    const colX = (c) => 100 + c * 80;
    
    // Draw wires
    ctx.strokeStyle = BLACK;
    ctx.lineWidth = 2;
    for (let q = 0; q < numQubits; q++) {
      ctx.beginPath();
      ctx.moveTo(50, wireY(q));
      ctx.lineTo(canvas.width - 50, wireY(q));
      ctx.stroke();
      
      // Qubit label
      ctx.fillStyle = BLACK;
      ctx.font = 'bold 16px Archivo, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`q${q}`, 40, wireY(q) + 5);
    }
    
    // Draw gates
    for (const op of circuit) {
      const x = colX(op.col);
      const y = wireY(op.qubit);
      
      if (op.gate === 'CNOT') {
        // Control dot
        ctx.fillStyle = BLACK;
        ctx.beginPath();
        ctx.arc(x, wireY(op.control), 6, 0, 2 * Math.PI);
        ctx.fill();
        
        // Target circle
        ctx.strokeStyle = BLACK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, 2 * Math.PI);
        ctx.stroke();
        
        // X in target
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 10);
        ctx.lineTo(x + 10, y + 10);
        ctx.moveTo(x + 10, y - 10);
        ctx.lineTo(x - 10, y + 10);
        ctx.stroke();
        
        // Control line
        ctx.beginPath();
        ctx.moveTo(x, wireY(op.control));
        ctx.lineTo(x, y);
        ctx.stroke();
      } else if (op.gate === 'CZ') {
        // Control dots on both qubits
        ctx.fillStyle = BLACK;
        ctx.beginPath();
        ctx.arc(x, wireY(op.control), 6, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        // Control line
        ctx.strokeStyle = BLACK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, wireY(op.control));
        ctx.lineTo(x, y);
        ctx.stroke();
      } else if (op.gate === 'SWAP') {
        // X marks on both qubits
        ctx.strokeStyle = BLACK;
        ctx.lineWidth = 2;
        
        // X on control
        ctx.beginPath();
        ctx.moveTo(x - 10, wireY(op.control) - 10);
        ctx.lineTo(x + 10, wireY(op.control) + 10);
        ctx.moveTo(x + 10, wireY(op.control) - 10);
        ctx.lineTo(x - 10, wireY(op.control) + 10);
        ctx.stroke();
        
        // X on target
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 10);
        ctx.lineTo(x + 10, y + 10);
        ctx.moveTo(x + 10, y - 10);
        ctx.lineTo(x - 10, y + 10);
        ctx.stroke();
        
        // Connect line
        ctx.beginPath();
        ctx.moveTo(x, wireY(op.control));
        ctx.lineTo(x, y);
        ctx.stroke();
      } else if (op.gate === 'M') {
        // Measurement box
        ctx.strokeStyle = BLACK;
        ctx.fillStyle = 'white';
        ctx.lineWidth = 2;
        ctx.fillRect(x - 20, y - 15, 40, 30);
        ctx.strokeRect(x - 20, y - 15, 40, 30);
        
        ctx.fillStyle = BLACK;
        ctx.font = 'bold 14px Archivo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('M', x, y + 5);
      } else {
        // Single-qubit gate box
        ctx.fillStyle = HIGHLIGHTER;
        ctx.fillRect(x - 20, y - 15, 40, 30);
        ctx.strokeStyle = BLACK;
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 20, y - 15, 40, 30);
        
        ctx.fillStyle = BLACK;
        ctx.font = 'bold 14px Archivo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(op.gate, x, y + 5);
      }
    }
  }

  // Export to Qiskit
  function exportQiskit() {
    let code = `from qiskit import QuantumCircuit\n\n`;
    code += `qc = QuantumCircuit(${numQubits}, ${numQubits})\n\n`;
    
    const sortedGates = [...circuit].sort((a, b) => a.col - b.col);
    
    for (const op of sortedGates) {
      if (op.gate === 'CNOT') {
        code += `qc.cx(${op.control}, ${op.qubit})\n`;
      } else if (op.gate === 'CZ') {
        code += `qc.cz(${op.control}, ${op.qubit})\n`;
      } else if (op.gate === 'SWAP') {
        code += `qc.swap(${op.control}, ${op.qubit})\n`;
      } else if (op.gate === 'M') {
        code += `qc.measure(${op.qubit}, ${op.qubit})\n`;
      } else {
        code += `qc.${op.gate.toLowerCase()}(${op.qubit})\n`;
      }
    }
    
    code += `\nqc.draw('mpl')`;
    
    container.querySelector('.qiskit-code').textContent = code;
    container.querySelector('.qiskit-export').style.display = 'block';
  }

  // Event handlers
  container.querySelectorAll('.qubit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.qubit-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      numQubits = parseInt(btn.dataset.qubits);
      circuit = [];
      stateVector = new Array(Math.pow(2, numQubits)).fill(0);
      stateVector[0] = 1;
      measurements = {};
      resizeCanvas();
      drawCircuit();
      updateAmplitudes();
      histCtx.clearRect(0, 0, histCanvas.width, histCanvas.height);
    });
  });

  container.querySelectorAll('.gate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.gate-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGate = btn.dataset.gate;
      container.querySelector('.circuit-hint').textContent = 
        `Tap a wire to place ${selectedGate}`;
    });
  });

  canvas.addEventListener('click', (e) => {
    if (!selectedGate) {
      container.querySelector('.circuit-hint').textContent = 'Tap a gate first';
      return;
    }
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Find qubit
    let qubit = -1;
    for (let q = 0; q < numQubits; q++) {
      if (Math.abs(y - (50 + q * 60)) < 20) {
        qubit = q;
        break;
      }
    }
    
    if (qubit === -1) return;
    
    // Find column
    const col = Math.floor((x - 60) / 80);
    if (col < 0) return;
    
    // Add gate
    if (selectedGate === 'CNOT' || selectedGate === 'CZ' || selectedGate === 'SWAP') {
      if (numQubits < 2) {
        container.querySelector('.circuit-hint').textContent = 'Need 2+ qubits for multi-qubit gates';
        return;
      }
      const control = qubit === 0 ? 1 : 0; // Simple control selection
      circuit.push({gate: selectedGate, qubit, col, control});
    } else {
      circuit.push({gate: selectedGate, qubit, col});
    }
    
    drawCircuit();
    container.querySelector('.circuit-hint').textContent = `${selectedGate} added to q${qubit}`;
  });

  container.querySelector('#run-circuit').addEventListener('click', () => {
    if (circuit.length === 0) {
      container.querySelector('.circuit-hint').textContent = 'Build a circuit first';
      return;
    }
    runCircuit();
    container.querySelector('.circuit-hint').textContent = 'Circuit executed';
  });

  container.querySelector('#clear-circuit').addEventListener('click', () => {
    circuit = [];
    stateVector = new Array(Math.pow(2, numQubits)).fill(0);
    stateVector[0] = 1;
    measurements = {};
    drawCircuit();
    updateAmplitudes();
    histCtx.clearRect(0, 0, histCanvas.width, histCanvas.height);
    container.querySelector('.circuit-hint').textContent = 'Circuit cleared';
  });

  container.querySelector('#export-qiskit').addEventListener('click', exportQiskit);
  
  container.querySelector('#close-export').addEventListener('click', () => {
    container.querySelector('.qiskit-export').style.display = 'none';
  });

  // Initial render
  drawCircuit();
  updateAmplitudes();
}
