import{S as e,h as t,l as n,n as r,r as i,t as a,u as o,v as s}from"./three.module-NjX8FxUl.js";function c(c){c.innerHTML=`
    <div class="lab-container" style="max-width: 600px; margin: 2rem auto;">
      <h3>Lab L01: Phasor Playground</h3>
      <div id="phasor-canvas" style="width: 100%; height: 400px; background: #111; border-radius: 8px; position: relative;"></div>
      <div class="lab-controls" style="margin-top: 1rem;">
        <label>Angle θ: <input type="range" id="phasor-angle" min="0" max="6.28" step="0.01" value="0.785" style="width: 200px;"></label>
        <span id="phasor-angle-display">0.79</span> rad
        <br>
        <label>Magnitude r: <input type="range" id="phasor-mag" min="0.1" max="2" step="0.1" value="1" style="width: 200px; margin-top: 0.5rem;"></label>
        <span id="phasor-mag-display">1.0</span>
      </div>
      <div class="lab-output" style="margin-top: 1rem; font-family: 'Courier New', monospace;">
        <div>z = <span id="phasor-cartesian">0.71 + 0.71i</span></div>
        <div>z = <span id="phasor-polar">1.0 · e^(i·0.79)</span></div>
      </div>
    </div>
  `;let l=c.querySelector(`#phasor-canvas`),u=c.querySelector(`#phasor-angle`),d=c.querySelector(`#phasor-angle-display`),f=c.querySelector(`#phasor-mag`),p=c.querySelector(`#phasor-mag-display`),m=c.querySelector(`#phasor-cartesian`),h=c.querySelector(`#phasor-polar`),g=new s,_=new t(-2.5,2.5,2.5,-2.5,.1,1e3);_.position.z=5;let v=new a({antialias:!0});v.setSize(l.clientWidth,l.clientHeight),v.setClearColor(1118481),l.appendChild(v.domElement);let y=new n(5,10,4473924,2236962);y.rotation.x=Math.PI/2,g.add(y);let b=new i(2.5);g.add(b);let x=new o;g.add(x);function S(){let t=parseFloat(u.value),n=parseFloat(f.value);d.textContent=t.toFixed(2),p.textContent=n.toFixed(1);let i=n*Math.cos(t),a=n*Math.sin(t);m.textContent=`${i.toFixed(2)} + ${a.toFixed(2)}i`,h.textContent=`${n.toFixed(1)} · e^(i·${t.toFixed(2)})`,x.clear();let o=new e(0,0,0),s=new e(i,a,0).normalize(),c=new r(s,o,n,0xeeff41,.3,.2);x.add(c)}u.addEventListener(`input`,S),f.addEventListener(`input`,S),S();function C(){requestAnimationFrame(C),v.render(g,_)}C();let w=new ResizeObserver(()=>{let e=l.clientWidth,t=l.clientHeight;v.setSize(e,t),_.aspect=e/t,_.updateProjectionMatrix()});return w.observe(l),()=>{w.disconnect(),v.dispose()}}export{c as mountPhasorLab};