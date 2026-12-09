function e(e){e.innerHTML=`
    <div class="lab crypto-lab">
      <div class="crypto-tabs">
        <button class="crypto-tab active" data-tab="rsa">Toy RSA</button>
        <button class="crypto-tab" data-tab="ecc">Toy ECC</button>
      </div>

      <div id="rsa-tab" class="crypto-tab-content">
        <div class="crypto-section">
          <h3>RSA with 2-digit primes</h3>
          <p>Pick two primes p and q (11-97):</p>
          <div class="crypto-prime-grid">
            <button class="crypto-btn prime-btn" data-p="61">61</button>
            <button class="crypto-btn prime-btn" data-p="53">53</button>
            <button class="crypto-btn prime-btn" data-p="47">47</button>
            <button class="crypto-btn prime-btn" data-p="43">43</button>
            <button class="crypto-btn prime-btn" data-p="41">41</button>
            <button class="crypto-btn prime-btn" data-p="37">37</button>
            <button class="crypto-btn prime-btn" data-p="31">31</button>
            <button class="crypto-btn prime-btn" data-p="29">29</button>
            <button class="crypto-btn prime-btn" data-p="23">23</button>
            <button class="crypto-btn prime-btn" data-p="19">19</button>
            <button class="crypto-btn prime-btn" data-p="17">17</button>
            <button class="crypto-btn prime-btn" data-p="13">13</button>
            <button class="crypto-btn prime-btn" data-p="11">11</button>
          </div>
          <div class="crypto-status" id="rsa-status">Tap a prime for p, then another for q.</div>
        </div>

        <div class="crypto-section" id="rsa-encrypt-section" style="display:none;">
          <h3>Encrypt & Decrypt</h3>
          <div id="rsa-keys" class="crypto-keys"></div>
          <div class="crypto-input-row">
            <label>Message m (< N):</label>
            <input type="number" id="rsa-message" min="2" max="1000" value="42">
            <button class="crypto-btn" id="rsa-encrypt-btn">Encrypt</button>
          </div>
          <div class="crypto-result" id="rsa-result"></div>
          <button class="crypto-btn" id="rsa-decrypt-btn" style="display:none;">Decrypt</button>
          <div class="crypto-result" id="rsa-decrypt-result"></div>
        </div>

        <div class="crypto-section" id="rsa-factor-section" style="display:none;">
          <h3>Brute-force factoring</h3>
          <p>An attacker tries every divisor of N:</p>
          <button class="crypto-btn" id="rsa-factor-btn">Factor N</button>
          <div class="crypto-result" id="rsa-factor-result"></div>
        </div>
      </div>

      <div id="ecc-tab" class="crypto-tab-content" style="display:none;">
        <div class="crypto-section">
          <h3>Elliptic curve: y² = x³ + 2x + 3 (mod 97)</h3>
          <p>Tap to add point P to itself (scalar multiplication):</p>
          <div class="crypto-status" id="ecc-status">P = (17, 10)</div>
          <div class="crypto-buttons">
            <button class="crypto-btn" id="ecc-double">2P</button>
            <button class="crypto-btn" id="ecc-add3">3P</button>
            <button class="crypto-btn" id="ecc-add5">5P</button>
            <button class="crypto-btn" id="ecc-add13">13P</button>
            <button class="crypto-btn" id="ecc-reset">Reset</button>
          </div>
          <div class="crypto-result" id="ecc-result"></div>
        </div>

        <div class="crypto-section">
          <h3>Discrete log: find k</h3>
          <p>Given Q = kP, brute-force k by trying k = 1, 2, 3, ...</p>
          <div class="crypto-input-row">
            <label>Target Q (x, y):</label>
            <input type="number" id="dlog-x" placeholder="x" value="1">
            <input type="number" id="dlog-y" placeholder="y" value="43">
            <button class="crypto-btn" id="dlog-btn">Find k</button>
          </div>
          <div class="crypto-result" id="dlog-result"></div>
        </div>

        <div class="crypto-section">
          <h3>Key size vs brute-force cost</h3>
          <div id="ecc-chart" class="crypto-chart"></div>
          <p class="crypto-note">Chart shows how brute-force cost (2^(bits/2) for ECDLP) explodes with key size. Shor's period-finding doesn't care about key size (polynomial time).</p>
        </div>
      </div>
    </div>
  `;let t={p:null,q:null,N:null,e:17,d:null,phi:null,ciphertext:null};e.querySelectorAll(`.crypto-tab`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-tab`);e.querySelectorAll(`.crypto-tab`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),e.querySelectorAll(`.crypto-tab-content`).forEach(e=>e.style.display=`none`),e.querySelector(`#${n}-tab`).style.display=`block`})});let n=0;e.querySelectorAll(`.prime-btn`).forEach(i=>{i.addEventListener(`click`,()=>{let a=parseInt(i.getAttribute(`data-p`));i.classList.add(`active`),i.disabled=!0,n===0?(t.p=a,n=1,e.querySelector(`#rsa-status`).innerHTML=`p = ${a}. Pick another prime for q.`):n===1&&(t.q=a,n=2,r())})});function r(){let{p:n,q:r}=t;t.N=n*r,t.phi=(n-1)*(r-1),t.d=l(t.e,t.phi),e.querySelector(`#rsa-status`).innerHTML=`
      <strong>RSA key generated:</strong><br>
      N = ${n} × ${r} = ${t.N}<br>
      φ(N) = ${n-1} × ${r-1} = ${t.phi}<br>
      Public: (N=${t.N}, e=${t.e})<br>
      Private: d = ${t.d}
    `,e.querySelector(`#rsa-encrypt-section`).style.display=`block`,e.querySelector(`#rsa-factor-section`).style.display=`block`,e.querySelector(`#rsa-message`).max=t.N-1}e.querySelector(`#rsa-encrypt-btn`).addEventListener(`click`,()=>{let n=parseInt(e.querySelector(`#rsa-message`).value);n>=t.N||n<2?e.querySelector(`#rsa-result`).innerHTML=`<span class="crypto-error">Message must be in [2, ${t.N-1}]</span>`:(t.ciphertext=c(n,t.e,t.N),e.querySelector(`#rsa-result`).innerHTML=`
      <strong>Encrypted:</strong> c = ${n}^${t.e} mod ${t.N} = ${t.ciphertext}
    `,e.querySelector(`#rsa-decrypt-btn`).style.display=`inline-block`)}),e.querySelector(`#rsa-decrypt-btn`).addEventListener(`click`,()=>{let n=c(t.ciphertext,t.d,t.N);e.querySelector(`#rsa-decrypt-result`).innerHTML=`
      <strong>Decrypted:</strong> m' = ${t.ciphertext}^${t.d} mod ${t.N} = ${n}
    `}),e.querySelector(`#rsa-factor-btn`).addEventListener(`click`,()=>{let n=t.N,r=performance.now(),i=0;for(let a=2;a<=Math.sqrt(n);a++)if(i++,n%a===0){let o=performance.now();e.querySelector(`#rsa-factor-result`).innerHTML=`
          <strong>Factored!</strong> ${n} = ${a} × ${n/a}<br>
          Tried ${i} divisors in ${(o-r).toFixed(1)} ms<br>
          <span class="crypto-error">Your private key d = ${t.d} is now compromised!</span>
        `;return}});function i(e,t){if(!e)return t;if(!t)return e;if(e.x===t.x&&e.y===t.y){let t=(3*e.x*e.x+2)*l(2*e.y,97)%97,n=(t*t-2*e.x)%97,r=(t*(e.x-n)-e.y)%97;return{x:(n+97)%97,y:(r+97)%97}}if(e.x===t.x)return null;{let n=(t.y-e.y)*l((t.x-e.x+97)%97,97)%97,r=(n*n-e.x-t.x)%97,i=(n*(e.x-r)-e.y)%97;return{x:(r+97)%97,y:(i+97)%97}}}function a(e,t){if(t===0)return null;let n=null;for(let r=0;r<t;r++)if(n=i(n,e),n===null&&r<t-1)return null;return n}let o={x:17,y:10};e.querySelector(`#ecc-double`).addEventListener(`click`,()=>{let t=a(o,2);t?(t.x,t.y,e.querySelector(`#ecc-status`).textContent=`2P = (${t.x}, ${t.y})`,e.querySelector(`#ecc-result`).innerHTML=``):(e.querySelector(`#ecc-status`).textContent=`2P = O (point at infinity)`,e.querySelector(`#ecc-result`).innerHTML=`<span class="crypto-error">Hit point at infinity</span>`)}),e.querySelector(`#ecc-add3`).addEventListener(`click`,()=>{let t=a(o,3);t?(t.x,t.y,e.querySelector(`#ecc-status`).textContent=`3P = (${t.x}, ${t.y})`,e.querySelector(`#ecc-result`).innerHTML=``):(e.querySelector(`#ecc-status`).textContent=`3P = O (point at infinity)`,e.querySelector(`#ecc-result`).innerHTML=`<span class="crypto-error">Hit point at infinity</span>`)}),e.querySelector(`#ecc-add5`).addEventListener(`click`,()=>{let t=a(o,5);t?(t.x,t.y,e.querySelector(`#ecc-status`).textContent=`5P = (${t.x}, ${t.y})`,e.querySelector(`#ecc-result`).innerHTML=``):(e.querySelector(`#ecc-status`).textContent=`5P = O (point at infinity)`,e.querySelector(`#ecc-result`).innerHTML=`<span class="crypto-error">Hit point at infinity</span>`)}),e.querySelector(`#ecc-add13`).addEventListener(`click`,()=>{let t=a(o,13);t?(t.x,t.y,e.querySelector(`#ecc-status`).textContent=`13P = (${t.x}, ${t.y})`,e.querySelector(`#ecc-result`).innerHTML=``):(e.querySelector(`#ecc-status`).textContent=`13P = O (point at infinity)`,e.querySelector(`#ecc-result`).innerHTML=`<span class="crypto-error">Hit point at infinity</span>`)}),e.querySelector(`#ecc-reset`).addEventListener(`click`,()=>{e.querySelector(`#ecc-status`).textContent=`P = (17, 10)`,e.querySelector(`#ecc-result`).innerHTML=``}),e.querySelector(`#dlog-btn`).addEventListener(`click`,()=>{let t=parseInt(e.querySelector(`#dlog-x`).value,10),n=parseInt(e.querySelector(`#dlog-y`).value,10);for(let r=1;r<=100;r++){let i=a(o,r);if(i&&i.x===t&&i.y===n){e.querySelector(`#dlog-result`).innerHTML=`
          Found k = ${r}<br>
          Verification: ${r}P = (${i.x}, ${i.y})<br>
          <span style="color: #EEFF41;">Brute-force took ${r} additions</span>
        `;return}if(i===null){e.querySelector(`#dlog-result`).innerHTML=`<span class="crypto-error">Generator has order ${r}, target not reachable</span>`;return}}e.querySelector(`#dlog-result`).innerHTML=`<span class="crypto-error">Not found in first 100 multiples</span>`});let s=[{bits:112,classical:56,quantum:56},{bits:128,classical:64,quantum:64},{bits:192,classical:96,quantum:96},{bits:256,classical:128,quantum:128}].map(e=>`
    <div class="crypto-chart-row">
      <div class="crypto-chart-label">${e.bits}-bit key</div>
      <div class="crypto-chart-bar">
        <div class="crypto-chart-fill" style="width: ${e.classical/128*100}%"></div>
      </div>
      <div class="crypto-chart-value">2^${e.classical} ops</div>
    </div>
  `).join(``);e.querySelector(`#ecc-chart`).innerHTML=s+`
    <p class="crypto-note" style="margin-top: 1rem;">Shor's algorithm: polynomial time (not exponential), so key size doesn't help.</p>
  `;function c(e,t,n){let r=1;for(e%=n;t>0;)t%2==1&&(r=r*e%n),t=Math.floor(t/2),e=e*e%n;return r}function l(e,t){e=(e%t+t)%t;for(let n=1;n<t;n++)if(e*n%t===1)return n;return 1}return()=>{}}export{e as mountRSAECCLab};