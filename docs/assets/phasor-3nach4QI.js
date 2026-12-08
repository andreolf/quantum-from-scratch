import{T as e,b as t,d as n,g as r,n as i,r as a,t as o,u as s}from"./three.module-JIU48O9N.js";function c(c){c.innerHTML=`
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Lab L01: Phasor Playground</h3>
      <div id="phasor-canvas" style="width: 100%; aspect-ratio: 1; max-height: 400px; background: #111; border-radius: 8px; position: relative;"></div>
      <div class="lab-controls" style="margin-top: 1rem;">
        <label style="display: block;">Angle θ: 
          <input type="range" id="phasor-angle" min="0" max="6.28" step="0.01" value="0.785" style="width: 100%; max-width: 300px;">
          <span id="phasor-angle-display">0.79</span> rad
        </label>
        <label style="display: block; margin-top: 0.5rem;">Magnitude r: 
          <input type="range" id="phasor-mag" min="0.1" max="2" step="0.1" value="1" style="width: 100%; max-width: 300px;">
          <span id="phasor-mag-display">1.0</span>
        </label>
      </div>
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace;">
        <div>z = <span id="phasor-cartesian">0.71 + 0.71i</span></div>
        <div>z = <span id="phasor-polar">1.0 · e^(i·0.79)</span></div>
      </div>
    </div>
  `;let l=c.querySelector(`#phasor-canvas`),u=c.querySelector(`#phasor-angle`),d=c.querySelector(`#phasor-angle-display`),f=c.querySelector(`#phasor-mag`),p=c.querySelector(`#phasor-mag-display`),m=c.querySelector(`#phasor-cartesian`),h=c.querySelector(`#phasor-polar`),g=new t,_=new r(-2.5,2.5,2.5,-2.5,.1,1e3);_.position.z=5;let v=new o({antialias:!0}),y=Math.min(window.devicePixelRatio||1,2);v.setPixelRatio(y),v.setSize(l.clientWidth,l.clientHeight),v.setClearColor(1118481),l.appendChild(v.domElement);let b=new s(5,10,4473924,2236962);b.rotation.x=Math.PI/2,g.add(b);let x=new a(2.5);g.add(x);let S=new n;g.add(S);let C=new AbortController,w=null;function T(){let t=parseFloat(u.value),n=parseFloat(f.value);d.textContent=t.toFixed(2),p.textContent=n.toFixed(1);let r=n*Math.cos(t),a=n*Math.sin(t);m.textContent=`${r.toFixed(2)} + ${a.toFixed(2)}i`,h.textContent=`${n.toFixed(1)} · e^(i·${t.toFixed(2)})`,S.clear();let o=new e(0,0,0),s=new e(r,a,0).normalize(),c=new i(s,o,n,0xeeff41,.3,.2);S.add(c)}u.addEventListener(`input`,T,{signal:C.signal}),f.addEventListener(`input`,T,{signal:C.signal}),T();function E(){w=requestAnimationFrame(E),v.render(g,_)}E();let D=new ResizeObserver(()=>{let e=l.clientWidth,t=l.clientHeight;v.setSize(e,t),_.aspect=e/t,_.updateProjectionMatrix()});return D.observe(l),()=>{w&&cancelAnimationFrame(w),C.abort(),D.disconnect(),g.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())});let e=v.getContext();if(e){let t=e.getExtension(`WEBGL_lose_context`);t&&t.loseContext()}v.dispose()}}export{c as mountPhasorLab};