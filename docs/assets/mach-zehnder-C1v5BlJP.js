function e(e,t={}){let n=new URLSearchParams(location.search).get(`present`)===`1`;e.innerHTML=`
    <div class="lab mz-lab ${n?`present-mode`:``}">
      ${n?`<div class="present-title">Mach-Zehnder Interferometer</div>`:``}
      <div class="lab-canvas-wrap">
        <canvas id="mz-canvas"></canvas>
      </div>
      <div class="lab-controls">
        <div class="control-row">
          <label>Phase shift (°): <span id="mz-phase">0</span></label>
          <input type="range" id="mz-phase-slider" min="0" max="360" step="1" value="0" />
        </div>
        <div class="lab-readout">
          <div>Detector 0: <span id="mz-d0">100%</span></div>
          <div>Detector 1: <span id="mz-d1">0%</span></div>
        </div>
        ${n?``:`<button class="btn btn-small btn-quiet" id="mz-present">Present Mode</button>`}
      </div>
    </div>
  `;let r=e.querySelector(`#mz-canvas`),i=r.getContext(`2d`),a,o;function s(){let e=r.parentElement.clientWidth;a=Math.min(e,n?600:500),o=a*(n?2/3:.6);let t=Math.min(window.devicePixelRatio||1,2);r.width=a*t,r.height=o*t,r.style.width=`${a}px`,r.style.height=`${o}px`,i.scale(t,t),l()}new ResizeObserver(s).observe(r.parentElement);let c=0;function l(){i.clearRect(0,0,a,o),i.strokeStyle=`#EEFF41`,i.fillStyle=`#EEFF41`,i.lineWidth=3;let e=o/2,t=a-100,n=o/2,r=o-100;i.save(),i.translate(100,e),i.rotate(Math.PI/4),i.strokeRect(-15,-15,30,30),i.restore(),i.save(),i.translate(t,100),i.rotate(-Math.PI/4),i.strokeRect(-15,-3,30,6),i.restore(),i.save(),i.translate(t,r),i.rotate(Math.PI/4),i.strokeRect(-15,-3,30,6),i.restore(),i.save(),i.translate(t,n),i.rotate(Math.PI/4),i.strokeRect(-15,-15,30,30),i.restore(),i.strokeStyle=`#3a3a3a`,i.lineWidth=2,i.setLineDash([5,5]),i.beginPath(),i.moveTo(100,e),i.lineTo(100,100),i.lineTo(t,100),i.lineTo(t,n),i.stroke(),i.beginPath(),i.moveTo(100,e),i.lineTo(100,r),i.lineTo(t,r),i.lineTo(t,n),i.stroke(),i.setLineDash([]),i.fillStyle=c>0?`#EEFF41`:`#3a3a3a`,i.fillRect(80,r-40,40,20),i.fillStyle=`#000`,i.font=`12px Archivo`,i.textAlign=`center`,i.fillText(`φ`,100,r-26),i.fillStyle=`#fff`,i.textAlign=`left`,i.font=`14px Archivo`;let s=c*Math.PI/180,l=Math.cos(s/2)**2,u=Math.sin(s/2)**2;i.fillText(`D0: ${(l*100).toFixed(1)}%`,t+30,n-30),i.fillText(`D1: ${(u*100).toFixed(1)}%`,t+30,n+50),i.fillStyle=`rgba(238, 255, 65, ${l})`,i.fillRect(t+20,n-40,10,10),i.fillStyle=`rgba(238, 255, 65, ${u})`,i.fillRect(t+20,n+40,10,10)}function u(){let t=e.querySelector(`#mz-phase-slider`);c=parseFloat(t.value);let n=c*Math.PI/180,r=Math.cos(n/2)**2,i=Math.sin(n/2)**2;e.querySelector(`#mz-phase`).textContent=c.toFixed(0),e.querySelector(`#mz-d0`).textContent=`${(r*100).toFixed(1)}%`,e.querySelector(`#mz-d1`).textContent=`${(i*100).toFixed(1)}%`,l()}e.querySelector(`#mz-phase-slider`).addEventListener(`input`,u);let d=e.querySelector(`#mz-present`);d&&d.addEventListener(`click`,()=>{window.open(`${location.pathname}?present=1${location.hash}`,`_blank`)}),l()}export{e as mountMachZehnderLab};