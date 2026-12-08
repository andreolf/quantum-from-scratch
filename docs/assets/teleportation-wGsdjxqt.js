function e(e,t={}){let n=new URLSearchParams(location.search).get(`present`)===`1`,r=0,i=[{title:`Step 1: Alice has |ψ⟩ to send to Bob`,desc:`Alice wants to send an unknown state to Bob.`},{title:`Step 2: Shared Bell pair`,desc:`Alice and Bob share an entangled Bell state |Φ⟩ = (|00⟩ + |11⟩)/√2`},{title:`Step 3: Alice performs Bell measurement`,desc:`Alice entangles her qubit with her half of the Bell pair and measures both.`},{title:`Step 4: Alice sends 2 classical bits`,desc:`The measurement gives 2 bits. Alice sends them to Bob (classical channel).`},{title:`Step 5: Bob applies correction`,desc:`Based on the 2 bits, Bob applies X and/or Z gates.`},{title:`Step 6: Bob now has |ψ⟩!`,desc:`Bob's qubit is now in state |ψ⟩. The original is destroyed.`}];e.innerHTML=`
    <div class="lab teleport-lab ${n?`present-mode`:``}">
      ${n?`<div class="present-title">Quantum Teleportation</div>`:``}
      <div class="teleport-stepper">
        <div class="step-display">
          <div class="step-number">Step ${r+1} of ${i.length}</div>
          <h3>${i[r].title}</h3>
          <p>${i[r].desc}</p>
        </div>
        <div class="step-visual" id="step-visual"></div>
        <div class="step-controls">
          <button class="btn" id="step-prev" ${r===0?`disabled`:``}>← Previous</button>
          <button class="btn btn-primary" id="step-next" ${r===i.length-1?`disabled`:``}>Next →</button>
        </div>
        <div class="step-progress">
          ${i.map((e,t)=>`<div class="step-dot ${t===r?`active`:t<r?`done`:``}"></div>`).join(``)}
        </div>
      </div>
      ${n?``:`<button class="btn btn-small btn-quiet" id="teleport-present">Present Mode</button>`}
    </div>
  `;function a(){let t=e.querySelector(`#step-visual`),n=`<div class="teleport-diagram">`;r===0?n+=`
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">|ψ⟩</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">—</div>
        </div>
      `:r===1?n+=`
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">|ψ⟩, |0⟩</div>
        </div>
        <div class="entanglement-line"></div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">|0⟩</div>
        </div>
      `:r===2?n+=`
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">Bell meas.</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">|?⟩</div>
        </div>
      `:r===3?n+=`
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">00/01/10/11</div>
        </div>
        <div class="classical-channel">→ 2 bits →</div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">|?⟩</div>
        </div>
      `:r===4?n+=`
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">(measured)</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">Apply X/Z</div>
        </div>
      `:r===5&&(n+=`
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">—</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state success">|ψ⟩ ✓</div>
        </div>
      `),n+=`</div>`,t.innerHTML=n}function o(){let t=e.querySelector(`.step-display`);e.querySelector(`#step-visual`),t.querySelector(`.step-number`).textContent=`Step ${r+1} of ${i.length}`,t.querySelector(`h3`).textContent=i[r].title,t.querySelector(`p`).textContent=i[r].desc,e.querySelector(`#step-prev`).disabled=r===0,e.querySelector(`#step-next`).disabled=r===i.length-1,e.querySelectorAll(`.step-dot`).forEach((e,t)=>{e.className=`step-dot`,t===r?e.classList.add(`active`):t<r&&e.classList.add(`done`)}),a()}e.querySelector(`#step-prev`).addEventListener(`click`,()=>{r>0&&(r--,o())}),e.querySelector(`#step-next`).addEventListener(`click`,()=>{r<i.length-1&&(r++,o())});let s=e.querySelector(`#teleport-present`);s&&s.addEventListener(`click`,()=>{window.open(`${location.pathname}?present=1${location.hash}`,`_blank`)}),a()}export{e as mountTeleportationLab};