function e(e){e.innerHTML=`
    <div class="lab-lattice-lamport">
      <div class="lab-tabs">
        <button class="lab-tab active" data-tab="lattice">2D Lattice & LWE</button>
        <button class="lab-tab" data-tab="lamport">Lamport Signature</button>
      </div>

      <div id="lattice-tab" class="lab-tab-content">
        <div class="lab-section">
          <h3>2D Lattice with noise</h3>
          <p>Secret: s = (2, 3). Samples: b = ⟨a, s⟩ + e (mod q=13), where e is small noise.</p>
          <canvas id="lattice-canvas" width="300" height="300" style="border: 1px solid #666; touch-action: none;"></canvas>
          <div class="lab-controls">
            <button class="lab-btn" id="lattice-sample">Add sample</button>
            <button class="lab-btn" id="lattice-solve">Try to solve</button>
            <button class="lab-btn" id="lattice-reset">Reset</button>
          </div>
          <div class="lab-status" id="lattice-status">Tap "Add sample" to generate noisy equations.</div>
          <div class="lab-result" id="lattice-result"></div>
        </div>

        <div class="lab-section">
          <h3>Why LWE is hard</h3>
          <p><strong>Without noise:</strong> b = ⟨a, s⟩ is a linear equation. Solve with Gaussian elimination (easy).</p>
          <p><strong>With noise:</strong> b ≈ ⟨a, s⟩ (off by small e). The noise masks the secret. Best attack: solve CVP on a lattice (exponential time).</p>
          <p><strong>Quantum resistance:</strong> No known quantum algorithm solves LWE faster than classical (beyond Grover's quadratic speedup).</p>
        </div>
      </div>

      <div id="lamport-tab" class="lab-tab-content" style="display:none;">
        <div class="lab-section">
          <h3>Lamport one-time signature</h3>
          <p>Sign one message with real SHA-256. Reusing the key leaks secrets.</p>
          
          <div class="lab-status" id="lamport-status">Generating key...</div>
          
          <div id="lamport-sign-section" style="display:none;">
            <div class="lab-input-row">
              <label>Message:</label>
              <input type="text" id="lamport-message" value="Hello, PQC!" maxlength="50">
              <button class="lab-btn" id="lamport-sign-btn">Sign</button>
            </div>
            <div class="lab-result" id="lamport-sign-result"></div>
          </div>

          <div id="lamport-verify-section" style="display:none;">
            <h4>Verify signature</h4>
            <p>Hash the message, check that each revealed secret matches the public key.</p>
            <button class="lab-btn" id="lamport-verify-btn">Verify</button>
            <div class="lab-result" id="lamport-verify-result"></div>
          </div>

          <div id="lamport-reuse-section" style="display:none;">
            <h4>Try signing a second message</h4>
            <div class="lab-input-row">
              <input type="text" id="lamport-message2" value="Another message" maxlength="50">
              <button class="lab-btn" id="lamport-sign2-btn">Sign again</button>
            </div>
            <div class="lab-result lab-error" id="lamport-reuse-result"></div>
          </div>

          <button class="lab-btn" id="lamport-reset-btn" style="display:none;">Reset (new key)</button>
        </div>
      </div>
    </div>
  `,e.querySelectorAll(`.lab-tab`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-tab`);e.querySelectorAll(`.lab-tab`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),e.querySelectorAll(`.lab-tab-content`).forEach(e=>e.style.display=`none`),e.querySelector(`#${n}-tab`).style.display=`block`})});let t=e.querySelector(`#lattice-canvas`).getContext(`2d`),n={x:2,y:3},r=[];function i(){t.clearRect(0,0,300,300),t.strokeStyle=`#333`,t.lineWidth=.5;for(let e=0;e<=13;e++){let n=300/13*e;t.beginPath(),t.moveTo(n,0),t.lineTo(n,300),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(300,n),t.stroke()}t.fillStyle=`#FF6B81`,t.beginPath(),t.arc(n.x*(300/13),300-n.y*(300/13),5,0,2*Math.PI),t.fill(),t.fillStyle=`#EEFF41`,r.forEach(e=>{t.beginPath(),t.arc(e.ax*(300/13),300-e.ay*(300/13),3,0,2*Math.PI),t.fill()})}i(),e.querySelector(`#lattice-sample`).addEventListener(`click`,()=>{let t={x:Math.floor(Math.random()*13),y:Math.floor(Math.random()*13)},a=((t.x*n.x+t.y*n.y)%13+(Math.random()<.5?-1:1)+13)%13;r.push({ax:t.x,ay:t.y,b:a}),i();let o=`Samples: ${r.length}<br>`;r.slice(-3).forEach((e,t)=>{o+=`b = ⟨(${e.ax}, ${e.ay}), s⟩ + e ≡ ${e.b} (mod 13)<br>`}),e.querySelector(`#lattice-status`).innerHTML=o}),e.querySelector(`#lattice-solve`).addEventListener(`click`,()=>{r.length<2?e.querySelector(`#lattice-result`).innerHTML=`<span class="lab-error">Need at least 2 samples</span>`:e.querySelector(`#lattice-result`).innerHTML=`
      With ${r.length} noisy samples, an attacker would need to solve CVP (closest vector problem) on a ${r.length}D lattice.<br>
      <strong>Classical:</strong> Exponential time (best: LLL, BKZ). For high dimensions (n≥100), infeasible.<br>
      <strong>Quantum:</strong> No known speedup beyond Grover (quadratic). LWE remains hard.
    `}),e.querySelector(`#lattice-reset`).addEventListener(`click`,()=>{r=[],i(),e.querySelector(`#lattice-status`).innerHTML=`Tap "Add sample" to generate noisy equations.`,e.querySelector(`#lattice-result`).innerHTML=``});let a=null,o=null;async function s(){let t=[],n=[];for(let e=0;e<8;e++){let e=[];for(let t=0;t<2;t++){let t=crypto.getRandomValues(new Uint8Array(16)),n=await c(t);e.push({secret:t,hash:n})}t.push(e),n.push([e[0].hash,e[1].hash])}a={privateKey:t,publicKey:n},e.querySelector(`#lamport-status`).innerHTML=`Key generated (8 bits, 16 strings).`,e.querySelector(`#lamport-sign-section`).style.display=`block`}s(),e.querySelector(`#lamport-sign-btn`).addEventListener(`click`,async()=>{let t=e.querySelector(`#lamport-message`).value,n=(await c(new TextEncoder().encode(t))).slice(0,1)[0].toString(2).padStart(8,`0`),r=[];for(let e=0;e<8;e++){let t=parseInt(n[e]);r.push(a.privateKey[e][t].secret)}o={message:t,signature:r,bits:n},e.querySelector(`#lamport-sign-result`).innerHTML=`
      <strong>Signature generated:</strong><br>
      Message hash (first 8 bits): ${n}<br>
      Revealed 8 secrets (one per bit).<br>
      Signature size: 8 × 16 bytes = 128 bytes (toy). Real Lamport: 256 × 32 bytes = 8 KB.
    `,e.querySelector(`#lamport-verify-section`).style.display=`block`,e.querySelector(`#lamport-reuse-section`).style.display=`block`,e.querySelector(`#lamport-reset-btn`).style.display=`inline-block`}),e.querySelector(`#lamport-verify-btn`).addEventListener(`click`,async()=>{let t=o.bits,n=!0;for(let e=0;e<8;e++){let r=parseInt(t[e]),i=o.signature[e],s=a.publicKey[e][r];if(!l(await c(i),s)){n=!1;break}}n?e.querySelector(`#lamport-verify-result`).innerHTML=`<span style="color: #EEFF41;">✓ Signature valid!</span>`:e.querySelector(`#lamport-verify-result`).innerHTML=`<span class="lab-error">✗ Signature invalid</span>`}),e.querySelector(`#lamport-sign2-btn`).addEventListener(`click`,()=>{e.querySelector(`#lamport-reuse-result`).innerHTML=`
      <strong>⚠ WARNING: Key reuse detected!</strong><br>
      Lamport keys can only sign ONE message. Signing two messages reveals more secrets, allowing forgery.<br>
      This is why Merkle trees (or SPHINCS+/SLH-DSA) are needed for multiple signatures.
    `}),e.querySelector(`#lamport-reset-btn`).addEventListener(`click`,()=>{a=null,o=null,e.querySelector(`#lamport-sign-section`).style.display=`none`,e.querySelector(`#lamport-verify-section`).style.display=`none`,e.querySelector(`#lamport-reuse-section`).style.display=`none`,e.querySelector(`#lamport-reset-btn`).style.display=`none`,e.querySelector(`#lamport-sign-result`).innerHTML=``,e.querySelector(`#lamport-verify-result`).innerHTML=``,e.querySelector(`#lamport-reuse-result`).innerHTML=``,e.querySelector(`#lamport-status`).innerHTML=`Generating key...`,s()});async function c(e){let t=await crypto.subtle.digest(`SHA-256`,e);return new Uint8Array(t)}function l(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}}export{e as mountLatticeLamportLab};