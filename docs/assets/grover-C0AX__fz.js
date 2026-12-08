function e(e){let t=new URLSearchParams(location.search).get(`present`)===`1`,n=8,r=5,i=0,a=[],o=!1;function s(){return Math.round(Math.PI/4*Math.sqrt(n))}function c(){a=Array(n).fill(1/Math.sqrt(n)),i=0,f()}function l(){a[r]*=-1,f()}function u(){let e=a.reduce((e,t)=>e+t,0)/n;for(let t=0;t<n;t++)a[t]=2*e-a[t];i++,f()}function d(){a[r]*=-1;let e=a.reduce((e,t)=>e+t,0)/n;for(let t=0;t<n;t++)a[t]=2*e-a[t];i++,f()}function f(){let p=s(),m=a.map(e=>e*e),h=Math.max(...m),g=m.map((e,t)=>{let n=e/h*100,i=t===r,o=a[t],s=o>=0?`+`:`−`;return`
        <div class="grover-bar ${i?`marked`:``}">
          <div class="grover-bar-fill" style="height:${Math.max(0,n)}%"></div>
          <div class="grover-bar-label">${t}</div>
          <div class="grover-bar-value">${(e*100).toFixed(1)}%</div>
          <div class="grover-bar-amp">${s}${Math.abs(o).toFixed(3)}</div>
        </div>
      `}).join(``),_=``;if(o){let e=2*Math.asin(1/Math.sqrt(n)),t=(i+.5)*e,r=(p+.5)*e,a=Math.cos(t)*80,o=-Math.sin(t)*80,s=Math.cos(r)*80,c=-Math.sin(r)*80,l=.5*e;_=`
        <div class="grover-rotation">
          <svg viewBox="-100 -100 200 200" class="grover-rotation-svg">
            <!-- Axes -->
            <line x1="-90" y1="0" x2="90" y2="0" stroke="#333" stroke-width="1" opacity="0.3"/>
            <line x1="0" y1="-90" x2="0" y2="90" stroke="#333" stroke-width="1" opacity="0.3"/>
            
            <!-- |s'⟩ axis (horizontal, unmarked superposition) -->
            <text x="85" y="-5" font-size="10" fill="#666">|s'⟩</text>
            
            <!-- |w⟩ axis (vertical, marked state) -->
            <text x="5" y="-85" font-size="10" fill="#666">|w⟩</text>
            
            <!-- Arc showing rotation from start to current -->
            <path d="M ${Math.cos(l)*80},${-Math.sin(l)*80} A 80,80 0 ${+(t-l>Math.PI)},0 ${a},${o}" stroke="#EEFF41" stroke-width="2" fill="none" opacity="0.5"/>
            
            <!-- Target (optimal) marker -->
            <circle cx="${s}" cy="${c}" r="4" fill="#888" opacity="0.7"/>
            
            <!-- Current state vector -->
            <line x1="0" y1="0" x2="${a}" y2="${o}" stroke="#EEFF41" stroke-width="3"/>
            <circle cx="${a}" cy="${o}" r="5" fill="#EEFF41"/>
            
            <!-- Angle label -->
            <text x="0" y="10" font-size="10" fill="#EEFF41" text-anchor="middle">
              ${(t*180/Math.PI).toFixed(1)}°
            </text>
          </svg>
          <div class="grover-rotation-label">
            2D rotation view: starts at θ/2 ≈ ${(l*180/Math.PI).toFixed(1)}° above |s'⟩, rotates by θ ≈ ${(e*180/Math.PI).toFixed(1)}° per iteration
          </div>
        </div>
      `}e.innerHTML=`
      <div class="lab grover-lab ${t?`present-mode`:``}">
        ${t?`<div class="present-title">Grover Amplitude Visualizer</div>`:``}
        
        <div class="grover-controls">
          <div class="grover-control-row">
            <label>
              N = <select id="grover-n">
                <option value="4" ${n===4?`selected`:``}>4</option>
                <option value="8" ${n===8?`selected`:``}>8</option>
                <option value="16" ${n===16?`selected`:``}>16</option>
                <option value="32" ${n===32?`selected`:``}>32</option>
                <option value="64" ${n===64?`selected`:``}>64</option>
              </select>
            </label>
            <label>
              Marked: <input type="number" id="grover-marked" min="0" max="${n-1}" value="${r}" style="width: 60px;">
            </label>
          </div>
          
          <div class="grover-status">
            <div>Iteration: <strong>${i}</strong> / ~<strong>${p}</strong> optimal</div>
            <div>Marked prob: <strong>${(m[r]*100).toFixed(1)}%</strong></div>
            <div class="${i>p?`grover-warning`:``}">
              ${i>p?`⚠️ Overshooting!`:i===p?`✓ Optimal`:``}
            </div>
          </div>
        </div>
        
        <div class="amplitude-display" id="grover-amps">${g}</div>
        
        ${_}
        
        <div class="grover-buttons">
          <button class="btn btn-primary" id="grover-full-step">Full Step</button>
          <button class="btn btn-quiet" id="grover-oracle">Oracle</button>
          <button class="btn btn-quiet" id="grover-diffusion">Diffusion</button>
          <button class="btn btn-quiet" id="grover-reset">Reset</button>
        </div>
        
        <div class="grover-toggle">
          <label>
            <input type="checkbox" id="grover-show-rotation" ${o?`checked`:``}>
            Show 2D rotation view
          </label>
        </div>
        
        ${t?``:`<button class="btn btn-small btn-quiet" id="grover-present">Present Mode</button>`}
      </div>
    `,e.querySelector(`#grover-n`).addEventListener(`change`,e=>{n=parseInt(e.target.value),r=Math.min(r,n-1),c()}),e.querySelector(`#grover-marked`).addEventListener(`change`,e=>{r=Math.max(0,Math.min(n-1,parseInt(e.target.value)||0)),e.target.value=r,f()}),e.querySelector(`#grover-full-step`).addEventListener(`click`,d),e.querySelector(`#grover-oracle`).addEventListener(`click`,l),e.querySelector(`#grover-diffusion`).addEventListener(`click`,u),e.querySelector(`#grover-reset`).addEventListener(`click`,c),e.querySelector(`#grover-show-rotation`).addEventListener(`change`,e=>{o=e.target.checked,f()});let v=e.querySelector(`#grover-present`);v&&v.addEventListener(`click`,()=>{window.open(`${location.pathname}?present=1${location.hash}`,`_blank`)})}c()}export{e as mountGroverLab};