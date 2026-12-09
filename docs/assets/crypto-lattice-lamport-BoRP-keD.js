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
          <canvas id="lattice-canvas" width="600" height="600" class="crypto-canvas lattice-canvas" role="img" aria-label="Lattice of points mod 13 with the secret s and your noisy samples"></canvas>
          <div class="lattice-legend"><span><i class="lg-secret"></i>Secret s</span><span><i class="lg-sample"></i>Sample vectors a</span></div>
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
          <p><strong>Quantum resistance:</strong> No known quantum algorithm breaks LWE. Quantum sieving only trims the best lattice attack from about 2<sup>0.292d</sup> to about 2<sup>0.257d</sup> steps in dimension d (<a href="https://arxiv.org/abs/2105.05608" target="_blank" rel="noopener">Chailloux and Loyer, 2021</a>), a modest saving that real parameter choices take into account.</p>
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
  `,e.querySelectorAll(`.crypto-tab`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-tab`);e.querySelectorAll(`.crypto-tab`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),e.querySelectorAll(`.crypto-tab-content`).forEach(e=>e.style.display=`none`),e.querySelector(`#${n}-tab`).style.display=`block`})});let t=e.querySelector(`#lattice-canvas`).getContext(`2d`),n={x:2,y:3},r=[],i=44.5,a=e=>44+e*i,o=e=>556-e*i;function s(){t.clearRect(0,0,600,600),t.fillStyle=`#3a3a3a`;for(let e=0;e<13;e++)for(let n=0;n<13;n++)t.beginPath(),t.arc(a(e),o(n),2.5,0,2*Math.PI),t.fill();t.strokeStyle=`#555`,t.lineWidth=1.5,t.beginPath(),t.moveTo(a(0),o(0)),t.lineTo(a(12),o(0)),t.moveTo(a(0),o(0)),t.lineTo(a(0),o(12)),t.stroke(),t.fillStyle=`#8a8a8a`,t.font=`20px Archivo, sans-serif`,t.textAlign=`center`,t.textBaseline=`top`;for(let e=0;e<13;e+=3)t.fillText(String(e),a(e),o(0)+10);t.textAlign=`right`,t.textBaseline=`middle`;for(let e=0;e<13;e+=3)t.fillText(String(e),a(0)-12,o(e));r.forEach((e,n)=>{t.strokeStyle=`rgba(238, 255, 65, 0.25)`,t.lineWidth=2,t.beginPath(),t.moveTo(a(0),o(0)),t.lineTo(a(e.ax),o(e.ay)),t.stroke(),t.fillStyle=`#EEFF41`,t.beginPath(),t.arc(a(e.ax),o(e.ay),7,0,2*Math.PI),t.fill(),t.fillStyle=`#EEFF41`,t.font=`600 18px Archivo, sans-serif`,t.textAlign=`left`,t.textBaseline=`middle`,t.fillText(String(n+1),a(e.ax)+11,o(e.ay)-11)}),t.fillStyle=`#FFFFFF`,t.strokeStyle=`#EEFF41`,t.lineWidth=3,t.beginPath(),t.arc(a(n.x),o(n.y),10,0,2*Math.PI),t.fill(),t.stroke(),t.fillStyle=`#FFFFFF`,t.font=`600 22px Archivo, sans-serif`,t.textAlign=`left`,t.textBaseline=`bottom`,t.fillText(`s`,a(n.x)+14,o(n.y)-6)}s(),e.querySelector(`#lattice-sample`).addEventListener(`click`,()=>{if(r.length>=6){e.querySelector(`#lattice-result`).innerHTML=`That's 6 samples, enough to see the pattern. Tap Reset to start again.`;return}let t;do t={x:Math.floor(Math.random()*13),y:Math.floor(Math.random()*13)};while(t.x===0&&t.y===0||r.some(e=>e.ax===t.x&&e.ay===t.y));let i=((t.x*n.x+t.y*n.y)%13+(Math.random()<.5?-1:1)+13)%13;r.push({ax:t.x,ay:t.y,b:i}),s();let a=`Samples: ${r.length} of 6<br>`;r.forEach((e,t)=>{a+=`${t+1}. ⟨(${e.ax}, ${e.ay}), s⟩ + e ≡ ${e.b} (mod 13)<br>`}),e.querySelector(`#lattice-status`).innerHTML=a,e.querySelector(`#lattice-result`).innerHTML=``}),e.querySelector(`#lattice-solve`).addEventListener(`click`,()=>{if(r.length<2){e.querySelector(`#lattice-result`).innerHTML=`<span class="crypto-error">Need at least 2 samples</span>`;return}let t=[];for(let e=0;e<13;e++)for(let n=0;n<13;n++)r.every(t=>{let r=((t.ax*e+t.ay*n-t.b)%13+13)%13;return r===1||r===12})&&t.push(`(${e}, ${n})`);let n=t.slice(0,6).join(`, `)+(t.length>6?`, …`:``);e.querySelector(`#lattice-result`).innerHTML=`
      <strong>Brute force:</strong> I tried all 169 candidates. ${t.length} of them fit every sample with noise ±1: ${n}.<br>
      At this toy size, brute force wins. Real LWE uses hundreds of dimensions and a much larger q, so there are far too many candidates to try, and the best known attacks (lattice reduction) still take exponential time, even on a quantum computer.
    `}),e.querySelector(`#lattice-reset`).addEventListener(`click`,()=>{r=[],s(),e.querySelector(`#lattice-status`).innerHTML=`Tap "Add sample" to generate noisy equations.`,e.querySelector(`#lattice-result`).innerHTML=``});for(let t=0;t<3;t++)e.querySelector(`#lattice-sample`).click();let c=null,l=null,u=null;async function d(){let e=[],t=[];for(let n=0;n<8;n++){let n=new Uint8Array(16),r=new Uint8Array(16);crypto.getRandomValues(n),crypto.getRandomValues(r),e.push([n,r]);let i=await f(n),a=await f(r);t.push([i,a])}return{privateKey:e,publicKey:t}}async function f(e){let t=await crypto.subtle.digest(`SHA-256`,e);return new Uint8Array(t)}function p(e){return Array.from(e).map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function m(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t),r=new Uint8Array(n),i=[];for(let e=0;e<8;e++)i.push(r[0]>>7-e&1);return i}async function h(e,t){let n=await m(e),r=[];for(let e=0;e<8;e++){let i=n[e];r.push(t.privateKey[e][i])}return{signature:r,msgBits:n}}async function g(e,t,n){let r=await m(e);for(let e=0;e<8;e++){let i=r[e],a=await f(t.signature[e]),o=n[e][i];if(p(a)!==p(o))return!1}return!0}return(async()=>{c=await d(),e.querySelector(`#lamport-status`).innerHTML=`
      <strong>Key generated!</strong><br>
      Private key: 8 × 2 × 16 bytes = 256 bytes<br>
      Public key: 8 × 2 × 32 bytes = 512 bytes (SHA-256 hashes)
    `,e.querySelector(`#lamport-sign-section`).style.display=`block`})(),e.querySelector(`#lamport-sign-btn`).addEventListener(`click`,async()=>{let t=e.querySelector(`#lamport-message`).value;u=t,l=await h(t,c);let n=l.signature.map(e=>p(e).substring(0,8)+`...`).join(`<br>`);e.querySelector(`#lamport-sign-result`).innerHTML=`
      <strong>Signed!</strong><br>
      Message hash (first 8 bits): ${l.msgBits.join(``)}<br>
      Signature (8 secrets, truncated):<br>${n}
    `,e.querySelector(`#lamport-verify-section`).style.display=`block`,e.querySelector(`#lamport-reuse-section`).style.display=`block`,e.querySelector(`#lamport-reset-btn`).style.display=`inline-block`}),e.querySelector(`#lamport-verify-btn`).addEventListener(`click`,async()=>{await g(u,l,c.publicKey)?e.querySelector(`#lamport-verify-result`).innerHTML=`
        <strong style="color: #EEFF41;">✓ Signature valid!</strong><br>
        Each revealed secret hashes to the expected public key value.
      `:e.querySelector(`#lamport-verify-result`).innerHTML=`
        <span class="crypto-error">✗ Signature invalid</span>
      `}),e.querySelector(`#lamport-sign2-btn`).addEventListener(`click`,()=>{e.querySelector(`#lamport-reuse-result`).innerHTML=`
      <strong>⚠ Warning: Key reuse!</strong><br>
      Signing two messages with the same Lamport key leaks secrets.<br>
      An attacker can combine the revealed secrets and forge signatures for new messages.<br>
      <span class="crypto-error">This is why Lamport signatures are one-time only.</span>
    `}),e.querySelector(`#lamport-reset-btn`).addEventListener(`click`,async()=>{c=await d(),l=null,u=null,e.querySelector(`#lamport-status`).innerHTML=`
      <strong>New key generated!</strong><br>
      Private key: 8 × 2 × 16 bytes = 256 bytes<br>
      Public key: 8 × 2 × 32 bytes = 512 bytes (SHA-256 hashes)
    `,e.querySelector(`#lamport-sign-result`).innerHTML=``,e.querySelector(`#lamport-verify-result`).innerHTML=``,e.querySelector(`#lamport-reuse-result`).innerHTML=``,e.querySelector(`#lamport-verify-section`).style.display=`none`,e.querySelector(`#lamport-reuse-section`).style.display=`none`,e.querySelector(`#lamport-reset-btn`).style.display=`none`}),()=>{}}export{e as mountLatticeLamportLab};