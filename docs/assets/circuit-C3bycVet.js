function e(e){e.innerHTML=`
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
  `;let t=1,n=null,r=[],i=[1,0],a={},o=e.querySelector(`.circuit-canvas`),s=o.getContext(`2d`),c=e.querySelector(`.histogram-canvas`),l=c.getContext(`2d`);function u(){let e=o.parentElement,n=Math.min(e.clientWidth,800),r=50+t*60+50,i=Math.max(r,n/2),a=Math.min(window.devicePixelRatio||1,2);o.width=n*a,o.height=i*a,o.style.width=`${n}px`,o.style.height=`${i}px`,s.scale(a,a);let u=Math.min(e.clientWidth,400),d=u/2;c.width=u*a,c.height=d*a,c.style.width=`${u}px`,c.style.height=`${d}px`,l.scale(a,a),C()}new ResizeObserver(u).observe(o.parentElement);let d=`#000`,f=`#EEFF41`,p={H:[[1,1],[1,-1]].map(e=>e.map(e=>e/Math.sqrt(2))),X:[[0,1],[1,0]],Y:[[0,{re:0,im:-1}],[{re:0,im:1},0]],Z:[[1,0],[0,-1]],S:[[1,0],[0,{re:0,im:1}]],T:[[1,0],[0,{re:Math.cos(Math.PI/4),im:Math.sin(Math.PI/4)}]]};function m(e,t){return typeof e==`number`&&(e={re:e,im:0}),typeof t==`number`&&(t={re:t,im:0}),{re:e.re*t.re-e.im*t.im,im:e.re*t.im+e.im*t.re}}function h(e,t){return typeof e==`number`&&(e={re:e,im:0}),typeof t==`number`&&(t={re:t,im:0}),{re:e.re+t.re,im:e.im+t.im}}function g(e){return typeof e==`number`?Math.abs(e):Math.sqrt(e.re*e.re+e.im*e.im)}function _(e){return typeof e==`number`?{re:e,im:0}:e}function v(e,t,n){let r=e.length,i=Array(r),a=2**n,o=a*2;for(let n=0;n<r;n++){let r=Math.floor(n/o)*o,s=n%a,c=Math.floor(n/a)%2,l=r+s,u=r+s+a;if(c===0){let n=_(e[l]),r=_(e[u]),a=_(t[0][0]),o=_(t[0][1]),s=_(t[1][0]),c=_(t[1][1]);i[l]=h(m(a,n),m(o,r)),i[u]=h(m(s,n),m(c,r))}}return i}function y(e,t,n){let r=[...e],i=e.length;for(let a=0;a<i;a++)if((a>>t&1)==1){let t=1<<n,i=a^t;[r[a],r[i]]=[e[i],e[a]]}return r}function b(){i=Array(2**t).fill(0),i[0]=1;let e=[...r].sort((e,t)=>e.col-t.col);for(let t of e)if(t.gate!==`M`){if(t.gate===`CNOT`)i=y(i,t.control,t.qubit);else if(t.gate===`CZ`)for(let e=0;e<i.length;e++){let n=e>>t.control&1,r=e>>t.qubit&1;if(n===1&&r===1){let t=_(i[e]);i[e]={re:-t.re,im:-t.im}}}else if(t.gate===`SWAP`){let e=[...i];for(let n=0;n<i.length;n++)if((n>>t.qubit&1)!=(n>>t.control&1)){let r=1<<t.qubit,a=1<<t.control,o=n^r^a;e[o]=i[n]}i=e}else i=v(i,p[t.gate],t.qubit)}x(),a={};for(let e=0;e<1e3;e++){let e=i.map(e=>g(e)**2),n=Math.random(),r=0,o=0;for(let t=0;t<e.length;t++)if(r+=e[t],n<r){o=t;break}let s=o.toString(2).padStart(t,`0`);a[s]=(a[s]||0)+1}S()}function x(){let n=e.querySelector(`.amplitude-bars`);n.innerHTML=``;for(let e=0;e<i.length;e++){let r=g(i[e])**2,a=e.toString(2).padStart(t,`0`),o=document.createElement(`div`);o.className=`amplitude-bar`,o.innerHTML=`
        <span class="basis-label">|${a}⟩</span>
        <div class="bar-bg">
          <div class="bar-fill" style="width: ${r*100}%; background: ${f}"></div>
        </div>
        <span class="prob-label">${(r*100).toFixed(1)}%</span>
      `,n.appendChild(o)}}function S(){let e=parseInt(c.style.width),t=parseInt(c.style.height);l.clearRect(0,0,e,t);let n=Object.entries(a).sort((e,t)=>parseInt(e[0],2)-parseInt(t[0],2));if(n.length===0)return;let r=Math.max(...n.map(([e,t])=>t)),i=e/n.length;n.forEach(([e,n],a)=>{let o=n/r*(t-40),s=a*i,c=t-o-20;l.fillStyle=f,l.fillRect(s+5,c,i-10,o),l.fillStyle=d,l.font=`12px Archivo, sans-serif`,l.textAlign=`center`,l.fillText(e,s+i/2,t-5),l.fillText(n.toString(),s+i/2,c-5)})}function C(){s.clearRect(0,0,o.width,o.height);let e=e=>50+e*60,n=e=>100+e*80;s.strokeStyle=d,s.lineWidth=2;for(let n=0;n<t;n++)s.beginPath(),s.moveTo(50,e(n)),s.lineTo(o.width-50,e(n)),s.stroke(),s.fillStyle=d,s.font=`bold 16px Archivo, sans-serif`,s.textAlign=`right`,s.fillText(`q${n}`,40,e(n)+5);for(let t of r){let r=n(t.col),i=e(t.qubit);t.gate===`CNOT`?(s.fillStyle=d,s.beginPath(),s.arc(r,e(t.control),6,0,2*Math.PI),s.fill(),s.strokeStyle=d,s.lineWidth=2,s.beginPath(),s.arc(r,i,15,0,2*Math.PI),s.stroke(),s.beginPath(),s.moveTo(r-10,i-10),s.lineTo(r+10,i+10),s.moveTo(r+10,i-10),s.lineTo(r-10,i+10),s.stroke(),s.beginPath(),s.moveTo(r,e(t.control)),s.lineTo(r,i),s.stroke()):t.gate===`CZ`?(s.fillStyle=d,s.beginPath(),s.arc(r,e(t.control),6,0,2*Math.PI),s.fill(),s.beginPath(),s.arc(r,i,6,0,2*Math.PI),s.fill(),s.strokeStyle=d,s.lineWidth=2,s.beginPath(),s.moveTo(r,e(t.control)),s.lineTo(r,i),s.stroke()):t.gate===`SWAP`?(s.strokeStyle=d,s.lineWidth=2,s.beginPath(),s.moveTo(r-10,e(t.control)-10),s.lineTo(r+10,e(t.control)+10),s.moveTo(r+10,e(t.control)-10),s.lineTo(r-10,e(t.control)+10),s.stroke(),s.beginPath(),s.moveTo(r-10,i-10),s.lineTo(r+10,i+10),s.moveTo(r+10,i-10),s.lineTo(r-10,i+10),s.stroke(),s.beginPath(),s.moveTo(r,e(t.control)),s.lineTo(r,i),s.stroke()):t.gate===`M`?(s.strokeStyle=d,s.fillStyle=`white`,s.lineWidth=2,s.fillRect(r-20,i-15,40,30),s.strokeRect(r-20,i-15,40,30),s.fillStyle=d,s.font=`bold 14px Archivo, sans-serif`,s.textAlign=`center`,s.fillText(`M`,r,i+5)):(s.fillStyle=f,s.fillRect(r-20,i-15,40,30),s.strokeStyle=d,s.lineWidth=2,s.strokeRect(r-20,i-15,40,30),s.fillStyle=d,s.font=`bold 14px Archivo, sans-serif`,s.textAlign=`center`,s.fillText(t.gate,r,i+5))}}function w(){let n=`from qiskit import QuantumCircuit

`;n+=`qc = QuantumCircuit(${t}, ${t})\n\n`;let i=[...r].sort((e,t)=>e.col-t.col);for(let e of i)e.gate===`CNOT`?n+=`qc.cx(${e.control}, ${e.qubit})\n`:e.gate===`CZ`?n+=`qc.cz(${e.control}, ${e.qubit})\n`:e.gate===`SWAP`?n+=`qc.swap(${e.control}, ${e.qubit})\n`:e.gate===`M`?n+=`qc.measure(${e.qubit}, ${e.qubit})\n`:n+=`qc.${e.gate.toLowerCase()}(${e.qubit})\n`;n+=`
qc.draw('mpl')`,e.querySelector(`.qiskit-code`).textContent=n,e.querySelector(`.qiskit-export`).style.display=`block`}e.querySelectorAll(`.qubit-btn`).forEach(n=>{n.addEventListener(`click`,()=>{e.querySelectorAll(`.qubit-btn`).forEach(e=>e.classList.remove(`active`)),n.classList.add(`active`),t=parseInt(n.dataset.qubits),r=[],i=Array(2**t).fill(0),i[0]=1,a={},u(),C(),x(),l.clearRect(0,0,c.width,c.height)})}),e.querySelectorAll(`.gate-btn`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`.gate-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),n=t.dataset.gate,e.querySelector(`.circuit-hint`).textContent=`Tap a wire to place ${n}`})}),o.addEventListener(`click`,i=>{if(!n){e.querySelector(`.circuit-hint`).textContent=`Tap a gate first`;return}let a=o.getBoundingClientRect(),s=i.clientX-a.left,c=i.clientY-a.top,l=-1;for(let e=0;e<t;e++)if(Math.abs(c-(50+e*60))<20){l=e;break}if(l===-1)return;let u=Math.floor((s-60)/80);if(!(u<0)){if(n===`CNOT`||n===`CZ`||n===`SWAP`){if(t<2){e.querySelector(`.circuit-hint`).textContent=`Need 2+ qubits for multi-qubit gates`;return}let i=+(l===0);r.push({gate:n,qubit:l,col:u,control:i})}else r.push({gate:n,qubit:l,col:u});C(),e.querySelector(`.circuit-hint`).textContent=`${n} added to q${l}`}}),e.querySelector(`#run-circuit`).addEventListener(`click`,()=>{r.length===0?e.querySelector(`.circuit-hint`).textContent=`Build a circuit first`:(b(),e.querySelector(`.circuit-hint`).textContent=`Circuit executed`)}),e.querySelector(`#clear-circuit`).addEventListener(`click`,()=>{r=[],i=Array(2**t).fill(0),i[0]=1,a={},C(),x(),l.clearRect(0,0,c.width,c.height),e.querySelector(`.circuit-hint`).textContent=`Circuit cleared`}),e.querySelector(`#export-qiskit`).addEventListener(`click`,w),e.querySelector(`#close-export`).addEventListener(`click`,()=>{e.querySelector(`.qiskit-export`).style.display=`none`}),C(),x()}export{e as mountCircuitBuilder};