function e(e){e.innerHTML=`
    <div class="lab-container" style="max-width: 800px; margin: 2rem auto;">
      <h3>Lab L14: Transpiler Visualizer</h3>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
        <div>
          <h4 style="margin-bottom: 0.5rem;">Logical Circuit</h4>
          <div id="logical-circuit" style="background: #111; padding: 1rem; border-radius: 4px; font-family: monospace; font-size: 0.85rem; min-height: 150px;">
            <div>q0: ───H───●───────────M</div>
            <div>           │</div>
            <div>q1: ───────┼───●───────M</div>
            <div>           │   │</div>
            <div>q2: ───────X───┼───●───M</div>
            <div>               │   │</div>
            <div>q3: ───────────X───┼───M</div>
            <div>                   │</div>
            <div>q4: ───────────────X───M</div>
          </div>
        </div>
        
        <div>
          <h4 style="margin-bottom: 0.5rem;">Coupling Graph</h4>
          <svg id="coupling-graph" viewBox="-50 -50 300 300" style="width: 100%; background: #111; border-radius: 4px; height: 200px;">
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
        <button id="step-routing" style="width: 100%; padding: 0.75rem; background: #FF6B81; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; margin-bottom: 0.5rem;" disabled>Step 2: Routing (SWAP Insertion)</button>
        <button id="step-optimize" style="width: 100%; padding: 0.75rem; background: #333; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer; margin-bottom: 0.5rem;" disabled>Step 3: Optimization</button>
        <button id="reset-viz" style="width: 100%; padding: 0.5rem; background: #222; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Reset</button>
      </div>
      
      <div id="transpiled-circuit" style="background: #111; padding: 1rem; border-radius: 4px; font-family: monospace; font-size: 0.85rem; min-height: 100px; margin-bottom: 1rem;">
        <div style="color: #aaa;">Transpiled circuit will appear here...</div>
      </div>
      
      <div class="lab-output" style="font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div><strong>Step:</strong> <span id="current-step">Ready</span></div>
        <div><strong>Mapping:</strong> <span id="qubit-mapping">-</span></div>
        <div><strong>Gates added:</strong> <span id="gates-added">0</span> (original: 4 CNOTs + 1 H + 5 M)</div>
        <div><strong>SWAPs inserted:</strong> <span id="swaps-count">0</span></div>
        <div style="margin-top: 0.5rem; color: #aaa; font-size: 0.85rem;">
          Tap a node to see which logical qubit it holds
        </div>
      </div>
    </div>
  `;let t=e.querySelector(`#step-layout`),n=e.querySelector(`#step-routing`),r=e.querySelector(`#step-optimize`),i=e.querySelector(`#reset-viz`),a=e.querySelector(`#transpiled-circuit`),o=e.querySelector(`#current-step`),s=e.querySelector(`#qubit-mapping`),c=e.querySelector(`#gates-added`),l=e.querySelector(`#swaps-count`),u=0,d={},f=0;t.addEventListener(`click`,()=>{if(u===0){u=1,d={0:`Q0`,1:`Q1`,2:`Q2`,3:`Q3`,4:`Q4`};for(let t=0;t<5;t++)e.querySelector(`#q${t}-node`).setAttribute(`fill`,`#444`);o.textContent=`Layout complete (trivial: q0→Q0, q1→Q1, ...)`,s.textContent=`q0→Q0, q1→Q1, q2→Q2, q3→Q3, q4→Q4`,n.disabled=!1,n.style.background=`#EEFF41`,n.style.color=`#000`}}),n.addEventListener(`click`,()=>{u===1&&(u=2,a.innerHTML=`
      <div style="color: #EEFF41;">Physical circuit (after routing):</div>
      <div style="margin-top: 0.5rem;">Q0: ───H───────────SWAP───●─────────M</div>
      <div>                          │    │</div>
      <div>Q1: ──────────────────────SWAP─┼─────────M</div>
      <div>                               │</div>
      <div>Q2: ───────────────────────────X───SWAP──M</div>
      <div>                                    │</div>
      <div>Q3: ────────────●────────────────SWAP───M</div>
      <div>              │</div>
      <div>Q4: ──────────X──────────────────────────M</div>
      <div style="margin-top: 0.5rem; color: #FF6B81;">↑ 2 SWAPs inserted (each SWAP = 3 CNOTs)</div>
    `,f=2,l.textContent=f,c.textContent=`${4+f*3} CNOTs + 1 H + 5 M (original: 4 CNOTs)`,o.textContent=`Routing complete (2 SWAPs inserted for connectivity)`,r.disabled=!1,r.style.background=`#EEFF41`,r.style.color=`#000`)}),r.addEventListener(`click`,()=>{u===2&&(u=3,a.innerHTML=`
      <div style="color: #EEFF41;">Optimized circuit:</div>
      <div style="margin-top: 0.5rem;">Q0: ───H───SWAP───●───M</div>
      <div>                  │    │</div>
      <div>Q1: ──────────SWAP─┼───M</div>
      <div>                   │</div>
      <div>Q2: ───────────────X───SWAP──M</div>
      <div>                        │</div>
      <div>Q3: ───●───────────SWAP────M</div>
      <div>       │</div>
      <div>Q4: ───X────────────────────M</div>
      <div style="margin-top: 0.5rem; color: #aaa;">No gates canceled (this circuit is already optimal)</div>
    `,c.textContent=`10 CNOTs + 1 H + 5 M (after optimization: same, no cancellations)`,o.textContent=`Optimization complete (no cancellations possible here)`,r.textContent=`✓ Done`,r.disabled=!0)}),i.addEventListener(`click`,()=>{u=0,d={},f=0,a.innerHTML=`<div style="color: #aaa;">Transpiled circuit will appear here...</div>`,o.textContent=`Ready`,s.textContent=`-`,c.textContent=`0`,l.textContent=`0`;for(let t=0;t<5;t++)e.querySelector(`#q${t}-node`).setAttribute(`fill`,`#333`);t.disabled=!1,n.disabled=!0,n.style.background=`#FF6B81`,n.style.color=`white`,r.disabled=!0,r.style.background=`#333`,r.style.color=`#aaa`,r.textContent=`Step 3: Optimization`});for(let t=0;t<5;t++){let n=e.querySelector(`#q${t}-node`);n.style.cursor=`pointer`,n.addEventListener(`click`,()=>{if(Object.keys(d).length>0){let e=Object.keys(d).find(e=>d[e]===`Q${t}`);alert(`Q${t} holds logical qubit q${e}`)}else alert(`Q${t} (not mapped yet)`)})}}export{e as mountTranspilerVizLab};