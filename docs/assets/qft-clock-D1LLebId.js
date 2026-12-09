import{C as e,D as t,E as n,_ as r,a as i,c as a,g as o,h as s,l as c,m as l,o as u,p as d,s as f,t as p,w as m,y as h}from"./three.module-CsR-9_xa.js";function g(g){g.innerHTML=`
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Lab L08: QFT Clock Wheels</h3>
      <p style="font-size: 0.9rem; color: #ccc; margin-bottom: 1rem;">
        Each qubit is a clock hand. After QFT, they spin at different frequencies based on the input state.
      </p>
      
      <div class="lab-controls" style="margin-bottom: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem;">Number of qubits:
          <select id="qft-n-qubits" style="margin-left: 0.5rem; padding: 0.25rem; background: #222; color: #EEFF41; border: 1px solid #444; border-radius: 4px; font-size: 1rem;">
            <option value="1">1 qubit (N=2)</option>
            <option value="2" selected>2 qubits (N=4)</option>
            <option value="3">3 qubits (N=8)</option>
            <option value="4">4 qubits (N=16)</option>
          </select>
        </label>
        
        <label style="display: block; margin-bottom: 0.5rem;">Input basis state |j⟩:
          <select id="qft-input-state" style="margin-left: 0.5rem; padding: 0.25rem; background: #222; color: #EEFF41; border: 1px solid #444; border-radius: 4px; font-size: 1rem;">
            <option value="0">|00⟩ (j=0)</option>
            <option value="1">|01⟩ (j=1)</option>
            <option value="2" selected>|10⟩ (j=2)</option>
            <option value="3">|11⟩ (j=3)</option>
          </select>
        </label>
        
        <div style="margin-top: 1rem;">
          <button id="qft-play-pause" style="padding: 0.5rem 1rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 1rem; margin-right: 0.5rem;">▶ Play</button>
          <button id="qft-reset" style="padding: 0.5rem 1rem; background: #333; color: #EEFF41; border: 1px solid #666; border-radius: 4px; cursor: pointer; font-size: 1rem;">Reset</button>
        </div>
      </div>
      
      <div id="qft-canvas" style="width: 100%; height: 400px; background: #111; border-radius: 8px; position: relative;"></div>
      
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div>Input: |j⟩ = <span id="qft-input-display">|10⟩ (j=2)</span></div>
        <div>After QFT: each qubit k gets phase <span style="color: #EEFF41;">2πijk/N</span></div>
        <div id="qft-phases" style="margin-top: 0.5rem; color: #aaa;">Computing phases...</div>
      </div>
      
      <div style="margin-top: 1rem; padding: 1rem; background: #1a1a1a; border-left: 3px solid #EEFF41; border-radius: 4px;">
        <strong style="color: #EEFF41;">How to use:</strong>
        <ul style="margin: 0.5rem 0 0 1.5rem; color: #ccc; font-size: 0.9rem;">
          <li>Each circle is one qubit after QFT</li>
          <li>The arrow shows the phase: e^(2πijk/N)</li>
          <li>Different inputs → different rotation patterns</li>
          <li>Try j=0 (all stationary) vs j=2 (alternating phases)</li>
        </ul>
      </div>
    </div>
  `;let _=g.querySelector(`#qft-canvas`),v=g.querySelector(`#qft-n-qubits`),y=g.querySelector(`#qft-input-state`),b=g.querySelector(`#qft-play-pause`),x=g.querySelector(`#qft-reset`),S=g.querySelector(`#qft-input-display`),C=g.querySelector(`#qft-phases`),w=2,T=4,E=2,D=0,O=!1,k=new m,A=new h(-3,3,2,-2,.1,1e3);A.position.z=5;let j=new p({antialias:!0});j.setSize(_.clientWidth,_.clientHeight),j.setClearColor(1118481),_.appendChild(j.domElement);let M=[];function N(){w=parseInt(v.value),T=2**w,y.innerHTML=``;for(let e=0;e<T;e++){let t=e.toString(2).padStart(w,`0`),n=document.createElement(`option`);n.value=e,n.textContent=`|${t}⟩ (j=${e})`,y.appendChild(n)}E>=T&&(E=0),y.value=E}function P(){M.forEach(e=>k.remove(e.group)),M.length=0;let p=w<=2?2.5:w===3?2:1.6,m=-((w-1)*p)/2;for(let h=0;h<w;h++){let g=new d,_=m+h*p;g.position.set(_,0,0);let v=new a(.8,32),y=new r({color:2236962,side:2}),b=new o(v,y);g.add(b);let x=new e(.75,.8,32),S=new r({color:4473924,side:2}),C=new o(x,S);g.add(C);let w=new u,T=new Float32Array([0,0,0,0,.6,0]);w.setAttribute(`position`,new i(T,3));let E=new s({color:0xeeff41,linewidth:3}),D=new l(w,E);g.add(D);let O=new c(.1,.2,8),A=new r({color:0xeeff41}),j=new o(O,A);j.position.y=.6,j.rotation.z=Math.PI,g.add(j);let N=document.createElement(`canvas`);N.width=128,N.height=64;let P=N.getContext(`2d`);P.fillStyle=`#EEFF41`,P.font=`bold 32px Arial`,P.textAlign=`center`,P.fillText(`q${h}`,64,45);let F=new f(N),I=new t({map:F}),L=new n(I);L.position.y=-1.1,L.scale.set(.6,.3,1),g.add(L),k.add(g),M.push({group:g,arrow:D,head:j})}}function F(){E=parseInt(y.value);let e=E.toString(2).padStart(w,`0`);S.textContent=`|${e}⟩ (j=${E})`;let t=``;for(let e=0;e<w;e++){let n=2*Math.PI*E*2**e/T;t+=`q${e}: e^(i·${(n/Math.PI).toFixed(2)}π) `}C.textContent=t}function I(){for(let e=0;e<w;e++){let t=2*Math.PI*E*2**e/T+D*.5*2**e,n=M[e];n.arrow.rotation.z=-t,n.head.rotation.z=Math.PI-t}}v.addEventListener(`change`,()=>{N(),P(),F(),D=0}),y.addEventListener(`change`,()=>{F(),D=0}),b.addEventListener(`click`,()=>{O=!O,b.innerHTML=O?`⏸ Pause`:`▶ Play`,b.style.background=O?`#FF6B81`:`#EEFF41`}),x.addEventListener(`click`,()=>{D=0,O=!1,b.innerHTML=`▶ Play`,b.style.background=`#EEFF41`}),N(),P(),F();function L(){requestAnimationFrame(L),O&&(D+=.02),I(),j.render(k,A)}L();let R=new ResizeObserver(()=>{let e=_.clientWidth,t=_.clientHeight;j.setSize(e,t);let n=e/t;A.top=2,A.bottom=-2,A.left=-(4*n)/2,A.right=4*n/2,A.updateProjectionMatrix()});return R.observe(_),()=>{R.disconnect(),j.dispose()}}export{g as mountQFTClockLab};