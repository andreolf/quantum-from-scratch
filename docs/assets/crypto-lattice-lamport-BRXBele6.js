function e(e){e.innerHTML=`
    <div class="lab crypto-lab">
      <div class="crypto-tabs">
        <button class="crypto-tab active" data-tab="lattice">2D Lattice & LWE</button>
        <button class="crypto-tab" data-tab="lamport">Lamport Signature</button>
      </div>

      <div id="lattice-tab" class="crypto-tab-content">
        <div class="crypto-section">
          <h3>2D Lattice with noise</h3>
          <p>Secret: s = (2, 3). Samples: b = ⟨a, s⟩ + e (mod q=13), where e is small noise.</p>
          <canvas id="lattice-canvas" width="300" height="300" class="crypto-canvas"></canvas>
          <div class="crypto-buttons">
            <button class="crypto-btn" id="lattice-sample">Add sample</button>
            <button class="crypto-btn" id="lattice-solve">Try to solve</button>
            <button class="crypto-btn" id="lattice-reset">Reset</button>
          </div>
          <div class="crypto-status" id="lattice-status">Tap "Add sample" to generate noisy equations.</div>
          <div class="crypto-result" id="lattice-result"></div>
        </div>

        <div class="crypto-section">
          <h3>Why LWE is hard</h3>
          <p><strong>Without noise:</strong> b = ⟨a, s⟩ is a linear equation. Solve with Gaussian elimination (easy).</p>
          <p><strong>With noise:</strong> b ≈ ⟨a, s⟩ (off by small e). The noise masks the secret. Best attack: solve CVP on a lattice (exponential time).</p>
          <p><strong>Quantum resistance:</strong> No known quantum algorithm solves LWE faster than classical (beyond Grover's quadratic speedup).</p>
        </div>
      </div>

      <div id="lamport-tab" class="crypto-tab-content" style="display:none;">
        <div class="crypto-section">
          <h3>Lamport one-time signature</h3>
          <p>Sign one message with real SHA-256. Reusing the key leaks secrets.</p>
          
          <div class="crypto-status" id="lamport-status">Generating key...</div>
          
          <div id="lamport-sign-section" style="display:none;">
            <div class="crypto-input-row">
              <label>Message:</label>
              <input type="text" id="lamport-message" value="Hello, PQC!" maxlength="50">
              <button class="crypto-btn" id="lamport-sign-btn">Sign</button>
            </div>
            <div class="crypto-result" id="lamport-sign-result"></div>
          </div>

          <div id="lamport-verify-section" style="display:none;">
            <h4>Verify signature</h4>
            <p>Hash the message, check that each revealed secret matches the public key.</p>
            <button class="crypto-btn" id="lamport-verify-btn">Verify</button>
            <div class="crypto-result" id="lamport-verify-result"></div>
          </div>

          <div id="lamport-reuse-section" style="display:none;">
            <h4>Try signing a second message</h4>
            <div class="crypto-input-row">
              <input type="text" id="lamport-message2" value="Another message" maxlength="50">
              <button class="crypto-btn" id="lamport-sign2-btn">Sign again</button>
            </div>
            <div class="crypto-result crypto-error" id="lamport-reuse-result"></div>
          </div>

          <button class="crypto-btn" id="lamport-reset-btn" style="display:none;">Reset (new key)</button>
        </div>
      </div>
    </div>
  `,e.querySelectorAll(`.crypto-tab`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-tab`);e.querySelectorAll(`.crypto-tab`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),e.querySelectorAll(`.crypto-tab-content`).forEach(e=>e.style.display=`none`),e.querySelector(`#${n}-tab`).style.display=`block`})});let t=e.querySelector(`#lattice-canvas`).getContext(`2d`),n={x:2,y:3},r=[];function i(){t.clearRect(0,0,300,300),t.strokeStyle=`#333`,t.lineWidth=.5;for(let e=0;e<=13;e++){let n=300/13*e;t.beginPath(),t.moveTo(n,0),t.lineTo(n,300),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(300,n),t.stroke()}t.fillStyle=`#FF6B81`,t.beginPath(),t.arc(n.x*(300/13),300-n.y*(300/13),5,0,2*Math.PI),t.fill(),t.fillStyle=`#EEFF41`,r.forEach(e=>{t.beginPath(),t.arc(e.ax*(300/13),300-e.ay*(300/13),3,0,2*Math.PI),t.fill()})}i(),e.querySelector(`#lattice-sample`).addEventListener(`click`,()=>{let t={x:Math.floor(Math.random()*13),y:Math.floor(Math.random()*13)},a=((t.x*n.x+t.y*n.y)%13+(Math.random()<.5?-1:1)+13)%13;r.push({ax:t.x,ay:t.y,b:a}),i();let o=`Samples: ${r.length}<br>`;r.slice(-3).forEach((e,t)=>{o+=`b = ⟨(${e.ax}, ${e.ay}), s⟩ + e ≡ ${e.b} (mod 13)<br>`}),e.querySelector(`#lattice-status`).innerHTML=o}),e.querySelector(`#lattice-solve`).addEventListener(`click`,()=>{r.length<2?e.querySelector(`#lattice-result`).innerHTML=`<span class="crypto-error">Need at least 2 samples</span>`:e.querySelector(`#lattice-result`).innerHTML=`
      <strong>Brute-force search:</strong> Try all (x, y) in [0, 13)...<br>
      Secret is (${n.x}, ${n.y}), but noise makes it hard to find!<br>
      <span class="crypto-error">With noise, need exponential-time lattice reduction (CVP/SVP).</span>
    `}),e.querySelector(`#lattice-reset`).addEventListener(`click`,()=>{r=[],i(),e.querySelector(`#lattice-status`).innerHTML=`Tap "Add sample" to generate noisy equations.`,e.querySelector(`#lattice-result`).innerHTML=``});let a=null,o=null,s=null;async function c(){let e=[],t=[];for(let n=0;n<8;n++){let n=new Uint8Array(16),r=new Uint8Array(16);crypto.getRandomValues(n),crypto.getRandomValues(r),e.push([n,r]);let i=await l(n),a=await l(r);t.push([i,a])}return{privateKey:e,publicKey:t}}async function l(e){let t=await crypto.subtle.digest(`SHA-256`,e);return new Uint8Array(t)}function u(e){return Array.from(e).map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function d(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t),r=new Uint8Array(n),i=[];for(let e=0;e<8;e++)i.push(r[0]>>7-e&1);return i}async function f(e,t){let n=await d(e),r=[];for(let e=0;e<8;e++){let i=n[e];r.push(t.privateKey[e][i])}return{signature:r,msgBits:n}}async function p(e,t,n){let r=await d(e);for(let e=0;e<8;e++){let i=r[e],a=await l(t.signature[e]),o=n[e][i];if(u(a)!==u(o))return!1}return!0}return(async()=>{a=await c(),e.querySelector(`#lamport-status`).innerHTML=`
      <strong>Key generated!</strong><br>
      Private key: 8 × 2 × 16 bytes = 256 bytes<br>
      Public key: 8 × 2 × 32 bytes = 512 bytes (SHA-256 hashes)
    `,e.querySelector(`#lamport-sign-section`).style.display=`block`})(),e.querySelector(`#lamport-sign-btn`).addEventListener(`click`,async()=>{let t=e.querySelector(`#lamport-message`).value;s=t,o=await f(t,a);let n=o.signature.map(e=>u(e).substring(0,8)+`...`).join(`<br>`);e.querySelector(`#lamport-sign-result`).innerHTML=`
      <strong>Signed!</strong><br>
      Message hash (first 8 bits): ${o.msgBits.join(``)}<br>
      Signature (8 secrets, truncated):<br>${n}
    `,e.querySelector(`#lamport-verify-section`).style.display=`block`,e.querySelector(`#lamport-reuse-section`).style.display=`block`,e.querySelector(`#lamport-reset-btn`).style.display=`inline-block`}),e.querySelector(`#lamport-verify-btn`).addEventListener(`click`,async()=>{await p(s,o,a.publicKey)?e.querySelector(`#lamport-verify-result`).innerHTML=`
        <strong style="color: #EEFF41;">✓ Signature valid!</strong><br>
        Each revealed secret hashes to the expected public key value.
      `:e.querySelector(`#lamport-verify-result`).innerHTML=`
        <span class="crypto-error">✗ Signature invalid</span>
      `}),e.querySelector(`#lamport-sign2-btn`).addEventListener(`click`,()=>{e.querySelector(`#lamport-reuse-result`).innerHTML=`
      <strong>⚠ Warning: Key reuse!</strong><br>
      Signing two messages with the same Lamport key leaks secrets.<br>
      An attacker can combine the revealed secrets and forge signatures for new messages.<br>
      <span class="crypto-error">This is why Lamport signatures are one-time only.</span>
    `}),e.querySelector(`#lamport-reset-btn`).addEventListener(`click`,async()=>{a=await c(),o=null,s=null,e.querySelector(`#lamport-status`).innerHTML=`
      <strong>New key generated!</strong><br>
      Private key: 8 × 2 × 16 bytes = 256 bytes<br>
      Public key: 8 × 2 × 32 bytes = 512 bytes (SHA-256 hashes)
    `,e.querySelector(`#lamport-sign-result`).innerHTML=``,e.querySelector(`#lamport-verify-result`).innerHTML=``,e.querySelector(`#lamport-reuse-result`).innerHTML=``,e.querySelector(`#lamport-verify-section`).style.display=`none`,e.querySelector(`#lamport-reuse-section`).style.display=`none`,e.querySelector(`#lamport-reset-btn`).style.display=`none`}),()=>{}}export{e as mountLatticeLamportLab};