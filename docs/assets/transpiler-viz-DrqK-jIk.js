function e(e){e.innerHTML=`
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
          <svg id="coupling-graph" viewBox="15 15 220 170" style="width: 100%; max-height: 260px; background: #111; border-radius: 4px; display: block;">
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
  `;let t=e.querySelector(`#step-layout`),n=e.querySelector(`#step-routing`),r=e.querySelector(`#step-optimize`),i=e.querySelector(`#reset-viz`),a=e.querySelector(`#transpiled-circuit`),o=e.querySelector(`#current-step`),s=e.querySelector(`#qubit-mapping`),c=e.querySelector(`#gates-added`),l=e.querySelector(`#swaps-count`),u=0,d={},f=0;t.addEventListener(`click`,()=>{if(u===0){u=1,d={0:`Q0`,1:`Q1`,2:`Q2`,3:`Q3`,4:`Q4`};for(let t=0;t<5;t++)e.querySelector(`#q${t}-node`).setAttribute(`fill`,`#444`);o.textContent=`Layout complete (trivial: q0→Q0, q1→Q1, ...)`,s.textContent=`q0→Q0, q1→Q1, q2→Q2, q3→Q3, q4→Q4`,n.disabled=!1,n.style.background=`#EEFF41`,n.style.color=`#000`}}),n.addEventListener(`click`,()=>{u===1&&(u=2,d={0:`Q1`,1:`Q0`,2:`Q2`,3:`Q4`,4:`Q3`},s.textContent=`q0→Q1, q1→Q0, q2→Q2, q3→Q4, q4→Q3`,a.innerHTML=`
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
    `,f=2,l.textContent=f,c.textContent=`${3+f*3} CNOTs + 1 H + 5 M (original: 3 CNOTs)`,o.textContent=`Routing complete (2 SWAPs inserted for connectivity)`,r.disabled=!1,r.style.background=`#EEFF41`,r.style.color=`#000`)}),r.addEventListener(`click`,()=>{u===2&&(u=3,a.innerHTML=`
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
    `,c.textContent=`9 CNOTs + 1 H + 5 M (same count, shallower circuit)`,o.textContent=`Optimization complete (depth 7 to 6, no cancellations)`,r.textContent=`✓ Done`,r.disabled=!0)}),i.addEventListener(`click`,()=>{u=0,d={},f=0,a.innerHTML=`<div style="color: #aaa;">Transpiled circuit will appear here...</div>`,o.textContent=`Ready`,s.textContent=`-`,c.textContent=`0`,l.textContent=`0`;for(let t=0;t<5;t++)e.querySelector(`#q${t}-node`).setAttribute(`fill`,`#333`);t.disabled=!1,n.disabled=!0,n.style.background=`#333`,n.style.color=`#aaa`,r.disabled=!0,r.style.background=`#333`,r.style.color=`#aaa`,r.textContent=`Step 3: Optimization`});for(let t=0;t<5;t++){let n=e.querySelector(`#q${t}-node`);n.style.cursor=`pointer`,n.addEventListener(`click`,()=>{if(Object.keys(d).length>0){let e=Object.keys(d).find(e=>d[e]===`Q${t}`);o.textContent=`Q${t} holds logical qubit q${e}`}else o.textContent=`Q${t} isn't mapped yet. Run Step 1 first.`})}}export{e as mountTranspilerVizLab};