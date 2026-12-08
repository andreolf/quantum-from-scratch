import { Statevector, Gates } from '../sim/statevector.mjs';

export function createCircuitBuilderLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  const maxQubits = options.maxQubits || 5;
  
  let numQubits = 2;
  let circuit = []; // [{gate: 'H', qubits: [0]}, ...]
  
  container.innerHTML = `
    <div class="lab circuit-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Circuit Builder</div>' : ''}
      <div class="circuit-editor">
        <div class="circuit-controls">
          <label>Qubits: 
            <select id="circuit-qubits">
              ${[1,2,3,4,5].map(n => `<option value="${n}" ${n===2?'selected':''}>${n}</option>`).join('')}
            </select>
          </label>
          <button class="btn btn-small" id="circuit-clear">Clear</button>
          <button class="btn btn-small" id="circuit-run">Run</button>
        </div>
        <div class="gate-palette">
          <button class="gate-btn" data-gate="H">H</button>
          <button class="gate-btn" data-gate="X">X</button>
          <button class="gate-btn" data-gate="Y">Y</button>
          <button class="gate-btn" data-gate="Z">Z</button>
          <button class="gate-btn" data-gate="S">S</button>
          <button class="gate-btn" data-gate="T">T</button>
          <button class="gate-btn" data-gate="CNOT">CNOT</button>
        </div>
        <div class="circuit-grid" id="circuit-grid"></div>
      </div>
      <div class="circuit-results">
        <div class="amplitude-bars" id="amplitude-bars"></div>
        <div class="measurement-hist" id="measurement-hist"></div>
        <div class="lab-readout">
          <div id="statevector-display">|00⟩</div>
        </div>
      </div>
      ${!presentMode ? '<button class="btn btn-small btn-quiet" id="circuit-present">Present Mode</button>' : ''}
    </div>
  `;
  
  let selectedGate = null;
  
  function renderGrid() {
    const grid = container.querySelector('#circuit-grid');
    let html = '<div class="circuit-wires">';
    
    for (let q = 0; q < numQubits; q++) {
      html += `<div class="wire" data-qubit="${q}">
        <span class="wire-label">q${q}: |0⟩</span>
        <div class="wire-line"></div>
      </div>`;
    }
    
    html += '</div>';
    grid.innerHTML = html;
    
    grid.querySelectorAll('.wire').forEach(wire => {
      wire.addEventListener('click', (e) => {
        if (!selectedGate) return;
        const qubit = parseInt(wire.getAttribute('data-qubit'));
        
        if (selectedGate === 'CNOT') {
          // Need 2 qubits
          const existing = circuit.filter(g => g.gate === 'CNOT-pending');
          if (existing.length === 0) {
            circuit.push({gate: 'CNOT-pending', qubits: [qubit]});
          } else {
            existing[0].gate = 'CNOT';
            existing[0].qubits.push(qubit);
            selectedGate = null;
          }
        } else {
          circuit.push({gate: selectedGate, qubits: [qubit]});
          selectedGate = null;
        }
        
        renderCircuit();
      });
    });
  }
  
  function renderCircuit() {
    // Visual representation of circuit
    const display = container.querySelector('#statevector-display');
    display.textContent = `${circuit.length} gates`;
  }
  
  function runCircuit() {
    const sv = new Statevector(numQubits);
    
    for (const step of circuit) {
      if (step.gate === 'CNOT-pending') continue;
      
      const gate = Gates[step.gate] || Gates.I;
      sv.applyGate(gate, step.qubits);
    }
    
    // Show amplitudes
    const probs = sv.getProbabilities();
    const barsHtml = probs.map((p, i) => {
      const basis = i.toString(2).padStart(numQubits, '0');
      const pct = (p * 100).toFixed(1);
      return `
        <div class="amp-bar">
          <span class="amp-label">|${basis}⟩</span>
          <div class="amp-track"><div class="amp-fill" style="width:${pct}%"></div></div>
          <span class="amp-value">${pct}%</span>
        </div>
      `;
    }).join('');
    
    container.querySelector('#amplitude-bars').innerHTML = barsHtml;
    
    // Show measurements
    const counts = sv.measure(1000);
    const maxCount = Math.max(...counts);
    const histHtml = counts.map((c, i) => {
      const basis = i.toString(2).padStart(numQubits, '0');
      const height = maxCount > 0 ? (c / maxCount) * 100 : 0;
      return `
        <div class="hist-bar">
          <div class="hist-fill" style="height:${height}%"></div>
          <span class="hist-label">|${basis}⟩</span>
          <span class="hist-count">${c}</span>
        </div>
      `;
    }).join('');
    
    container.querySelector('#measurement-hist').innerHTML = `
      <div class="hist-title">1000 shots</div>
      <div class="hist-bars">${histHtml}</div>
    `;
    
    container.querySelector('#statevector-display').textContent = sv.toString();
  }
  
  container.querySelectorAll('.gate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedGate = btn.getAttribute('data-gate');
      container.querySelectorAll('.gate-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
  
  container.querySelector('#circuit-qubits').addEventListener('change', (e) => {
    numQubits = parseInt(e.target.value);
    circuit = [];
    renderGrid();
  });
  
  container.querySelector('#circuit-clear').addEventListener('click', () => {
    circuit = [];
    renderCircuit();
    container.querySelector('#amplitude-bars').innerHTML = '';
    container.querySelector('#measurement-hist').innerHTML = '';
  });
  
  container.querySelector('#circuit-run').addEventListener('click', () => {
    runCircuit();
  });
  
  const presentBtn = container.querySelector('#circuit-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
  
  renderGrid();
}
