import{A as e,T as t,_ as n,i as r,r as i,t as a,v as o,w as s,x as c}from"./three.module-0pc_7Mgq.js";function l(l){l.innerHTML=`
    <div class="lab-container" style="max-width: 700px; margin: 2rem auto;">
      <h3>Lab L10: Decoherence on the Bloch Sphere</h3>
      <div id="decohere-canvas" style="width: 100%; height: 400px; background: #111; border-radius: 8px; position: relative; touch-action: none;"></div>
      
      <div class="lab-controls" style="margin-top: 1rem;">
        <div style="margin-bottom: 1rem;">
          <label style="display: block; margin-bottom: 0.5rem;">T₁ (amplitude damping): <span id="t1-value">100</span> μs</label>
          <input type="range" id="t1-slider" min="10" max="200" value="100" step="10" style="width: 100%; accent-color: #EEFF41;">
        </div>
        
        <div style="margin-bottom: 1rem;">
          <label style="display: block; margin-bottom: 0.5rem;">T₂ (phase damping): <span id="t2-value">70</span> μs <span id="t2-warning" style="color: #FF6B81; display: none;">⚠ T₂ > 2T₁</span></label>
          <input type="range" id="t2-slider" min="10" max="200" value="70" step="10" style="width: 100%; accent-color: #EEFF41;">
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
          <button id="init-plus" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">|+⟩</button>
          <button id="init-iy" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">|+i⟩</button>
          <button id="init-zero" style="padding: 0.5rem; background: #333; color: #EEFF41; border: 1px solid #555; border-radius: 4px; cursor: pointer;">|0⟩</button>
        </div>
        
        <button id="start-decay" style="width: 100%; padding: 0.75rem; background: #EEFF41; color: #000; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">Start Decoherence</button>
        <button id="reset-decay" style="width: 100%; padding: 0.5rem; margin-top: 0.5rem; background: #222; color: #aaa; border: 1px solid #555; border-radius: 4px; cursor: pointer;">Reset</button>
      </div>
      
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.9rem;">
        <div>Time: <span id="decay-time">0</span> μs</div>
        <div>|ψ⟩ = <span id="state-display">|0⟩</span></div>
        <div>Bloch: (<span id="b-x">0.00</span>, <span id="b-y">0.00</span>, <span id="b-z">1.00</span>)</div>
        <div style="margin-top: 0.5rem; color: #aaa; font-size: 0.85rem;">
          Amplitude damping: |1⟩ → |0⟩ (T₁)<br>
          Phase damping: loses coherence (T₂)
        </div>
      </div>
    </div>
  `;let d=l.querySelector(`#decohere-canvas`),f=l.querySelector(`#t1-slider`),p=l.querySelector(`#t2-slider`),m=l.querySelector(`#t1-value`),h=l.querySelector(`#t2-value`),g=l.querySelector(`#t2-warning`),_=l.querySelector(`#decay-time`),v=l.querySelector(`#state-display`),y=l.querySelector(`#b-x`),b=l.querySelector(`#b-y`),x=l.querySelector(`#b-z`),S=1,C=0,w=100,T=70,E=0,D=!1,O=new s,k=new c(45,d.clientWidth/d.clientHeight,.1,1e3);k.position.set(3,3,3),k.lookAt(0,0,0);let A=new a({antialias:!0});A.setSize(d.clientWidth,d.clientHeight),A.setClearColor(1118481),d.appendChild(A.domElement);let j=new t(1,32,32),M=new o({color:2236962,wireframe:!0,transparent:!0,opacity:.3}),N=new n(j,M);O.add(N);let P=new r(1.2);O.add(P);let F=new i(new e(0,0,1),new e(0,0,0),1,0xeeff41);O.add(F);let I=!1,L=0,R=0,z=.5,B=.5;d.addEventListener(`mousedown`,e=>{I=!0,L=e.clientX,R=e.clientY}),d.addEventListener(`mousemove`,e=>{if(I){let t=e.clientX-L,n=e.clientY-R;B+=t*.01,z+=n*.01,L=e.clientX,R=e.clientY}}),d.addEventListener(`mouseup`,()=>I=!1),d.addEventListener(`touchstart`,e=>{e.touches.length===1&&(I=!0,L=e.touches[0].clientX,R=e.touches[0].clientY)}),d.addEventListener(`touchmove`,e=>{if(I&&e.touches.length===1){let t=e.touches[0].clientX-L,n=e.touches[0].clientY-R;B+=t*.01,z+=n*.01,L=e.touches[0].clientX,R=e.touches[0].clientY}}),d.addEventListener(`touchend`,()=>I=!1);function V(){w=parseFloat(f.value),T=parseFloat(p.value),m.textContent=w,h.textContent=T,T>2*w?(g.style.display=`inline`,T=2*w,p.value=T,h.textContent=T):g.style.display=`none`}f.addEventListener(`input`,V),p.addEventListener(`input`,V),l.querySelector(`#init-plus`).addEventListener(`click`,()=>{S=1/Math.sqrt(2),C=1/Math.sqrt(2),E=0,D=!1,U()}),l.querySelector(`#init-iy`).addEventListener(`click`,()=>{S=1/Math.sqrt(2),C=new u(0,1/Math.sqrt(2)),E=0,D=!1,U()}),l.querySelector(`#init-zero`).addEventListener(`click`,()=>{S=1,C=0,E=0,D=!1,U()}),l.querySelector(`#start-decay`).addEventListener(`click`,()=>{D=!D,l.querySelector(`#start-decay`).textContent=D?`Pause`:`Start Decoherence`}),l.querySelector(`#reset-decay`).addEventListener(`click`,()=>{S=1,C=0,E=0,D=!1,l.querySelector(`#start-decay`).textContent=`Start Decoherence`,U()});function H(e){let t=1-Math.exp(-e/w),n=typeof C==`number`?Math.abs(C):Math.sqrt(C.re*C.re+C.im*C.im),r=n*Math.sqrt(t);if(typeof C==`number`)C*=Math.sqrt(1-t),S=Math.sqrt(S*S+r*r);else{let e=Math.atan2(C.im,C.re),i=n*Math.sqrt(1-t);C=new u(i*Math.cos(e),i*Math.sin(e)),S=Math.sqrt(S*S+r*r)}let i=1/T-1/(2*w);if(i>0&&typeof C!=`number`&&C.im!==0){let t=Math.exp(-e*i);C=new u(C.re*t,C.im*t)}let a=Math.sqrt(S*S+(typeof C==`number`?C*C:C.re*C.re+C.im*C.im));S/=a,typeof C==`number`?C/=a:C=new u(C.re/a,C.im/a)}function U(){let t=typeof C==`number`?Math.abs(C):Math.sqrt(C.re*C.re+C.im*C.im),n=typeof C==`number`?0:Math.atan2(C.im,C.re),r=2*Math.asin(Math.min(1,t)),i=n,a=Math.sin(r)*Math.cos(i),o=Math.sin(r)*Math.sin(i),s=Math.cos(r);F.setDirection(new e(a,o,s).normalize()),F.setLength(Math.sqrt(a*a+o*o+s*s)),y.textContent=a.toFixed(2),b.textContent=o.toFixed(2),x.textContent=s.toFixed(2),_.textContent=E.toFixed(0);let c=S.toFixed(3),l=typeof C==`number`?C.toFixed(3):`${C.re.toFixed(3)}${C.im>=0?`+`:``}${C.im.toFixed(3)}i`;v.textContent=`${c}|0⟩ + ${l}|1⟩`}let W=null;function G(){W=requestAnimationFrame(G),D&&(E+=2,H(2),U()),k.position.x=5*Math.sin(z)*Math.cos(B),k.position.y=5*Math.sin(z)*Math.sin(B),k.position.z=5*Math.cos(z),k.lookAt(0,0,0),A.render(O,k)}return U(),G(),()=>{W!==null&&(cancelAnimationFrame(W),W=null),A.dispose()}}var u=class{constructor(e,t){this.re=e,this.im=t}};export{l as mountDecoherenceLab};