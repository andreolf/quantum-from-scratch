/**
 * L14: Transpiler visualizer
 * Map a 5-qubit circuit onto a heavy-hex coupling graph, show SWAP insertion
 */

export function mountTranspilerVizLab(container) {
  container.innerHTML = `
    <div class="lab-container" style="max-width: 800px; margin: 2rem auto;">
      <h3>Lab L14: Transpiler Visualizer</h3>
      
      <div class="transpiler-top">
        <div>
          <h4 style="margin-bottom: 0.5rem;">Logical Circuit</h4>
          <div id="logical-circuit" style="background: #111; padding: 1rem; border-radius: 4px;">
            <pre class="ascii-circuit">q0: ───H───●───────────M─
           │
q1: ───────┼───●───────M─
           │   │
q2: ───────X───┼───●───M─
               │   │
q3: ───────────X───┼───M─
                   │
q4: ───────────────X───M─</pre>
          </div>
        </div>
        
        <div>
          <h4 style="margin-bottom: 0.5rem;">Coupling Graph</h4>
          <svg id="coupling-graph" viewBox="8 8 234 184" style="width: 100%; max-height: 260px; background: #111; border-radius: 4px; display: block;">
            <!-- Heavy-hex-inspired 5-qubit graph -->
            <line x1="50" y1="50" x2="150" y2="50" stroke="#555" stroke-width="2"/>
            <line x1="150" y1="50" x2="200" y2="100" stroke="#555" stroke-width="2"/>
            <line x1="50" y1="50" x2="50" y2="150" stroke="#555" stroke-width="2"/>
            <line x1="50" y1="150" x2="150" y2="150" stroke="#555" stroke-width="2"/>
            <line x1="150" y1="150" x2="200" y2="100" stroke="#555" stroke-width="2"/>
            
            <circle id="q0-node" cx="50" cy="50" r="20" fill="#333" stroke="#EEFF41" stroke-width="2"/>
            <text x="50" y="55" text-anchor="middle" fill="#EEFF41" font-size="14" font-weight="bold">Q0</text>
            
            <circle id="q1-node" cx="150" cy="50" r="20" fill="#333" stroke="#EEFF41" stroke-width="2"/>
            <text x="150" y="55" text-anchor="middle" fill="#EEFF41" font-size="14" font-weight="bold">Q1</text>
            
            <circle id="q2-node" cx="200" cy="100" r="20" fill="#333" stroke="#EEFF41" stroke-width="2"/>
            <text x="200" y="105" text-anchor="middle" fill="#EEFF41" font-size="14" font-weight="bold">Q2</text>
            
            <circle id="q3-node" cx="150" cy="150" r="20" fill="#333" stroke="#EEFF41" stroke-width="2"/>
            <text x="150" y="155" text-anchor="middle" fill="#EEFF41" font-size="14" font-weight="bold">Q3</text>
            
            <circle id="q4-node" cx="50" cy="150" r="20" fill="#333" stroke="#EEFF41" stroke-width="2"/>
            <text x="50" y="155" text-anchor="middle" fill="#EEFF41" font-size="14" font-weight="bold">Q4</text>
          </svg>
        </div>
      </div>
      
      <div class="lab-controls" style="margin-bottom: 1rem;">
        <button id="step-layout" style="width: 100%; padding: 0.75rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; margin-bottom: 0.5rem;">Step 1: Layout (Qubit Mapping)</button>
        <button id="step-routing" style="width: 100%; padding: 0.75rem; background: #333; color: #aaa; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; margin-bottom: 0.5rem;" disabled>Step 2: Routing (SWAP Insertion)</button>
        <button id="step-optimize" style="width: 100%; padding: 0.75rem; background: #333; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer; margin-bottom: 0.5rem;" disabled>Step 3: Optimization</button>
        <button id="reset-viz" style="width: 100%; padding: 0.5rem; background: #222; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Reset</button>
      </div>
      
      <div id="transpiled-circuit" style="background: #111; padding: 1rem; border-radius: 4px; font-family: monospace; font-size: 0.85rem; min-height: 100px; margin-bottom: 1rem;">
        <div style="color: #aaa;">Transpiled circuit will appear here...</div>
      </div>
      
      <div class="lab-output" style="font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div><strong>Step:</strong> <span id="current-step">Ready</span></div>
        <div><strong>Mapping:</strong> <span id="qubit-mapping">-</span></div>
        <div><strong>Gates added:</strong> <span id="gates-added">0</span> (original: 3 CNOTs + 1 H + 5 M)</div>
        <div><strong>SWAPs inserted:</strong> <span id="swaps-count">0</span></div>
        <div style="margin-top: 0.5rem; color: #aaa; font-size: 0.85rem;">
          Tap a node to see which logical qubit it holds
        </div>
      </div>
    </div>
  `;

  const layoutBtn = container.querySelector('#step-layout');
  const routingBtn = container.querySelector('#step-routing');
  const optimizeBtn = container.querySelector('#step-optimize');
  const resetBtn = container.querySelector('#reset-viz');
  const transpiledCircuit = container.querySelector('#transpiled-circuit');
  const currentStep = container.querySelector('#current-step');
  const qubitMapping = container.querySelector('#qubit-mapping');
  const gatesAdded = container.querySelector('#gates-added');
  const swapsCount = container.querySelector('#swaps-count');

  let step = 0;
  let mapping = {};
  let swaps = 0;

  // Logical circuit: q0-H, CX(q0,q2), CX(q1,q3), CX(q2,q4)
  // Physical graph: Q0-Q1, Q1-Q2, Q0-Q4, Q4-Q3, Q3-Q2 (heavy-hex-like)

  layoutBtn.addEventListener('click', () => {
    if (step !== 0) return;
    step = 1;
    
    // Simple layout: q0→Q0, q1→Q1, q2→Q2, q3→Q3, q4→Q4
    mapping = { 0: 'Q0', 1: 'Q1', 2: 'Q2', 3: 'Q3', 4: 'Q4' };
    
    // Highlight mapped nodes
    for (let i = 0; i < 5; i++) {
      const node = container.querySelector(`#q${i}-node`);
      node.setAttribute('fill', '#444');
    }
    
    currentStep.textContent = 'Layout complete (trivial: q0→Q0, q1→Q1, ...)';
    qubitMapping.textContent = 'q0→Q0, q1→Q1, q2→Q2, q3→Q3, q4→Q4';
    
    routingBtn.disabled = false;
    routingBtn.style.background = '#EEFF41';
    routingBtn.style.color = '#000';
  });

  routingBtn.addEventListener('click', () => {
    if (step !== 1) return;
    step = 2;
    
    // Check connectivity for each CNOT
    // The coupling graph is a 5-ring: Q0-Q1-Q2-Q3-Q4-Q0.
    // CX(q0,q2): Q0 and Q2 aren't neighbours, so SWAP(Q0,Q1) moves q0 next to q2.
    // CX(q1,q3): q1 now sits on Q0, q3 on Q3; SWAP(Q3,Q4) puts q3 on Q4, next to Q0.
    // CX(q2,q4): q4 is now on Q3, next to Q2, so no extra SWAP.
    mapping = { 0: 'Q1', 1: 'Q0', 2: 'Q2', 3: 'Q4', 4: 'Q3' };
    qubitMapping.textContent = 'q0→Q1, q1→Q0, q2→Q2, q3→Q4, q4→Q3';
    
    transpiledCircuit.innerHTML = `
      <div style="color: #EEFF41;">Physical circuit (after routing):</div>
      <pre class="ascii-circuit">Q0: ───H───x───────────●───────M─
           │           │
Q1: ───────x───●───────┼───────M─
               │       │
Q2: ───────────X───────┼───●───M─
                       │   │
Q3: ───────────────x───┼───X───M─
                   │   │
Q4: ───────────────x───X───────M─</pre>
      <div style="margin-top: 0.5rem; color: #EEFF41;">2 SWAPs inserted (each SWAP costs 3 CNOTs). q0 and q1 trade places, then q3 and q4.</div>
    `;
    
    swaps = 2;
    swapsCount.textContent = swaps;
    gatesAdded.textContent = `${3 + swaps * 3} CNOTs + 1 H + 5 M (original: 3 CNOTs)`;
    currentStep.textContent = 'Routing complete (2 SWAPs inserted for connectivity)';
    
    optimizeBtn.disabled = false;
    optimizeBtn.style.background = '#EEFF41';
    optimizeBtn.style.color = '#000';
  });

  optimizeBtn.addEventListener('click', () => {
    if (step !== 2) return;
    step = 3;
    
    transpiledCircuit.innerHTML = `
      <div style="color: #EEFF41;">Optimized circuit:</div>
      <pre class="ascii-circuit">Q0: ───H───x───────●───────M─
           │       │
Q1: ───────x───●───┼───────M─
               │   │
Q2: ───────────X───┼───●───M─
                   │   │
Q3: ───x───────────┼───X───M─
       │           │
Q4: ───x───────────X───────M─</pre>
      <div style="margin-top: 0.5rem; color: #aaa;">No gates cancel here, but the second SWAP now runs alongside H, so depth drops from 7 moments to 6.</div>
    `;
    
    gatesAdded.textContent = `9 CNOTs + 1 H + 5 M (same count, shallower circuit)`;
    currentStep.textContent = 'Optimization complete (depth 7 to 6, no cancellations)';
    optimizeBtn.textContent = '✓ Done';
    optimizeBtn.disabled = true;
  });

  resetBtn.addEventListener('click', () => {
    step = 0;
    mapping = {};
    swaps = 0;
    
    transpiledCircuit.innerHTML = '<div style="color: #aaa;">Transpiled circuit will appear here...</div>';
    currentStep.textContent = 'Ready';
    qubitMapping.textContent = '-';
    gatesAdded.textContent = '0';
    swapsCount.textContent = '0';
    
    for (let i = 0; i < 5; i++) {
      const node = container.querySelector(`#q${i}-node`);
      node.setAttribute('fill', '#333');
    }
    
    layoutBtn.disabled = false;
    routingBtn.disabled = true;
    routingBtn.style.background = '#333';
    routingBtn.style.color = '#aaa';
    optimizeBtn.disabled = true;
    optimizeBtn.style.background = '#333';
    optimizeBtn.style.color = '#aaa';
    optimizeBtn.textContent = 'Step 3: Optimization';
  });

  // Node tap events
  for (let i = 0; i < 5; i++) {
    const node = container.querySelector(`#q${i}-node`);
    node.style.cursor = 'pointer';
    node.addEventListener('click', () => {
      if (Object.keys(mapping).length > 0) {
        const logicalQubit = Object.keys(mapping).find(k => mapping[k] === `Q${i}`);
        currentStep.textContent = `Q${i} holds logical qubit q${logicalQubit}`;
      } else {
        currentStep.textContent = `Q${i} isn't mapped yet. Run Step 1 first.`;
      }
    });
  }
}
