import{C as e,D as t,E as n,_ as r,a as i,b as a,c as o,h as s,l as c,m as l,o as u,p as d,s as f,t as p,v as m,w as h}from"./three.module-0pc_7Mgq.js";function g(g){g.innerHTML=`
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Lab L08: QFT Clock Wheels</h3>
      <p style="font-size: 0.9rem; color: #ccc; margin-bottom: 1rem;">
        Each qubit is a clock hand. After QFT, they spin at different frequencies based on the input state.
      </p>
      
      <div class="lab-controls" style="margin-bottom: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">Number of qubits:
          <select id="qft-n-qubits" style="margin-left: 0.5rem; padding: 0.5rem; min-height: 44px; background: #222; color: #EEFF41; border: 1px solid #444; border-radius: 4px; font-size: 1rem; max-width: 100%;">
            <option value="1">1 qubit (N=2)</option>
            <option value="2" selected>2 qubits (N=4)</option>
            <option value="3">3 qubits (N=8)</option>
            <option value="4">4 qubits (N=16)</option>
          </select>
        </label>
        
        <label style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">Input basis state |j⟩:
          <select id="qft-input-state" style="margin-left: 0.5rem; padding: 0.5rem; min-height: 44px; background: #222; color: #EEFF41; border: 1px solid #444; border-radius: 4px; font-size: 1rem; max-width: 100%;">
            <option value="0">|00⟩ (j=0)</option>
            <option value="1">|01⟩ (j=1)</option>
            <option value="2" selected>|10⟩ (j=2)</option>
            <option value="3">|11⟩ (j=3)</option>
          </select>
        </label>
        
        <div style="margin-top: 1rem;">
          <button id="qft-play-pause" style="min-height: 44px; padding: 0.5rem 1rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 1rem; margin-right: 0.5rem;">▶ Play</button>
          <button id="qft-reset" style="min-height: 44px; padding: 0.5rem 1rem; background: #333; color: #EEFF41; border: 1px solid #666; border-radius: 4px; cursor: pointer; font-size: 1rem;">Reset</button>
        </div>
      </div>
      
      <div id="qft-canvas" style="width: 100%; aspect-ratio: 3/2; max-height: 400px; background: #111; border-radius: 8px; position: relative;"></div>
      
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div>Input: |j⟩ = <span id="qft-input-display">|10⟩ (j=2)</span></div>
        <div>After QFT: each qubit k gets phase <span style="color: #EEFF41;">2π·j·2^k/N</span></div>
        <div id="qft-phases" style="margin-top: 0.5rem; color: #aaa;">Computing phases...</div>
      </div>
      
      <div style="margin-top: 1rem; padding: 1rem; background: #1a1a1a; border-left: 3px solid #EEFF41; border-radius: 4px;">
        <strong style="color: #EEFF41;">How to use:</strong>
        <ul style="margin: 0.5rem 0 0 1.5rem; color: #ccc; font-size: 0.9rem;">
          <li>Each circle is one qubit after QFT</li>
          <li>The arrow shows the phase: 2π·j·2^k/N reduced mod 2π</li>
          <li>Different inputs → different rotation patterns</li>
          <li>Try j=0 (all stationary) vs j=2 (alternating phases)</li>
        </ul>
      </div>
    </div>
  `;let _=g.querySelector(`#qft-canvas`),v=g.querySelector(`#qft-n-qubits`),y=g.querySelector(`#qft-input-state`),b=g.querySelector(`#qft-play-pause`),x=g.querySelector(`#qft-reset`),S=g.querySelector(`#qft-input-display`),C=g.querySelector(`#qft-phases`),w=2,T=4,E=2,D=0,O=!1,k=new h,A=new a(-3,3,2,-2,.1,1e3);A.position.z=5;let j=new p({antialias:!0}),M=Math.min(window.devicePixelRatio||1,2);j.setPixelRatio(M),j.setSize(_.clientWidth,_.clientHeight),j.setClearColor(1118481),_.appendChild(j.domElement);let N=new ResizeObserver(()=>{let e=_.clientWidth,t=_.clientHeight,n=e/t;A.left=-2*n,A.right=2*n,A.top=2,A.bottom=-2,A.updateProjectionMatrix(),j.setSize(e,t)});N.observe(_);let P=[];function F(){w=parseInt(v.value),T=2**w,y.innerHTML=``;for(let e=0;e<T;e++){let t=e.toString(2).padStart(w,`0`),n=document.createElement(`option`);n.value=e,n.textContent=`|${t}⟩ (j=${e})`,y.appendChild(n)}E>=T&&(E=0),y.value=E}function I(){P.forEach(e=>k.remove(e.group)),P.length=0;let a=w<=2?2.5:w===3?2:1.6,p=-((w-1)*a)/2;for(let h=0;h<w;h++){let g=new d,_=p+h*a;g.position.set(_,0,0);let v=.8,y=new o(v,32),b=new m({color:2236962,side:2}),x=new r(y,b);g.add(x);let S=new e(.75*v,v,32),C=new m({color:4473924,side:2}),w=new r(S,C);g.add(w);let T=new u,E=new Float32Array([0,0,0,0,.6,0]);T.setAttribute(`position`,new i(E,3));let D=new s({color:0xeeff41,linewidth:3}),O=new l(T,D);g.add(O);let A=new c(.1,.2,8),j=new m({color:0xeeff41}),M=new r(A,j);M.position.y=.6,M.rotation.z=Math.PI,g.add(M);let N=document.createElement(`canvas`);N.width=128,N.height=64;let F=N.getContext(`2d`);F.fillStyle=`#EEFF41`,F.font=`bold 32px Arial`,F.textAlign=`center`,F.fillText(`q${h}`,64,45);let I=new f(N),L=new t({map:I}),R=new n(L);R.position.y=-1.1,R.scale.set(.6,.3,1),g.add(R),k.add(g),P.push({group:g,arrow:O,head:M})}}function L(){E=parseInt(y.value);let e=E.toString(2).padStart(w,`0`);S.textContent=`|${e}⟩ (j=${E})`;let t=``;for(let e=0;e<w;e++){let n=2*Math.PI*E*2**e/T;n%=2*Math.PI;let r=n/Math.PI,i;i=Math.abs(r)<.01?`0`:Math.abs(r-1)<.01?`π`:Math.abs(r-.5)<.01?`π/2`:Math.abs(r-1.5)<.01?`3π/2`:r.toFixed(2)+`π`,t+=`q${e}: e^(i·${i}) `}C.textContent=t}function R(){for(let e=0;e<w;e++){let t=2*Math.PI*E*2**e/T+D*.5*2**e,n=P[e];n.arrow.rotation.z=-t;let r=.6;n.head.position.x=r*Math.sin(t),n.head.position.y=r*Math.cos(t),n.head.rotation.z=-t}}let z=new AbortController,B=null;v.addEventListener(`change`,()=>{F(),I(),L(),D=0},{signal:z.signal}),y.addEventListener(`change`,()=>{L(),D=0},{signal:z.signal}),b.addEventListener(`click`,()=>{O=!O,b.innerHTML=O?`⏸ Pause`:`▶ Play`,b.style.background=O?`#EEFF41`:`#666`},{signal:z.signal}),x.addEventListener(`click`,()=>{D=0,O=!1,b.innerHTML=`▶ Play`,b.style.background=`#EEFF41`},{signal:z.signal}),F(),I(),L();function V(){B=requestAnimationFrame(V),O&&(D+=.02),R(),j.render(k,A)}return V(),()=>{B&&cancelAnimationFrame(B),z.abort(),N.disconnect(),k.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())}),j.dispose()}}export{g as mountQFTClockLab};