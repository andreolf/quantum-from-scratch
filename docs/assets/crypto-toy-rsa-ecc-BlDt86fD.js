function e(e){e.innerHTML=`
    <div class="lab-crypto-toy">
      <div class="lab-tabs">
        <button class="lab-tab active" data-tab="rsa">Toy RSA</button>
        <button class="lab-tab" data-tab="ecc">Toy ECC</button>
      </div>

      <div id="rsa-tab" class="lab-tab-content">
        <div class="lab-section">
          <h3>RSA with 2-digit primes</h3>
          <p>Pick two primes p and q (11-97):</p>
          <div class="lab-prime-grid">
            <button class="lab-prime-btn" data-p="61">61</button>
            <button class="lab-prime-btn" data-p="53">53</button>
            <button class="lab-prime-btn" data-p="47">47</button>
            <button class="lab-prime-btn" data-p="43">43</button>
            <button class="lab-prime-btn" data-p="41">41</button>
            <button class="lab-prime-btn" data-p="37">37</button>
            <button class="lab-prime-btn" data-p="31">31</button>
            <button class="lab-prime-btn" data-p="29">29</button>
            <button class="lab-prime-btn" data-p="23">23</button>
            <button class="lab-prime-btn" data-p="19">19</button>
            <button class="lab-prime-btn" data-p="17">17</button>
            <button class="lab-prime-btn" data-p="13">13</button>
            <button class="lab-prime-btn" data-p="11">11</button>
          </div>
          <div class="lab-status" id="rsa-status"></div>
        </div>

        <div class="lab-section" id="rsa-encrypt-section" style="display:none;">
          <h3>Encrypt & Decrypt</h3>
          <div id="rsa-keys"></div>
          <div class="lab-input-row">
            <label>Message m (< N):</label>
            <input type="number" id="rsa-message" min="2" max="1000" value="42">
            <button class="lab-btn" id="rsa-encrypt-btn">Encrypt</button>
          </div>
          <div class="lab-result" id="rsa-result"></div>
          <button class="lab-btn" id="rsa-decrypt-btn" style="display:none;">Decrypt</button>
          <div class="lab-result" id="rsa-decrypt-result"></div>
        </div>

        <div class="lab-section" id="rsa-factor-section" style="display:none;">
          <h3>Brute-force factoring</h3>
          <p>An attacker tries every divisor of N:</p>
          <button class="lab-btn" id="rsa-factor-btn">Factor N</button>
          <div class="lab-result" id="rsa-factor-result"></div>
        </div>
      </div>

      <div id="ecc-tab" class="lab-tab-content" style="display:none;">
        <div class="lab-section">
          <h3>Elliptic curve: y² = x³ + 2x + 3 (mod 97)</h3>
          <p>Tap to add point P to itself (scalar multiplication):</p>
          <div class="lab-status" id="ecc-status">P = (3, 6)</div>
          <div class="lab-buttons">
            <button class="lab-btn" id="ecc-double">2P</button>
            <button class="lab-btn" id="ecc-add3">3P</button>
            <button class="lab-btn" id="ecc-add5">5P</button>
            <button class="lab-btn" id="ecc-add13">13P</button>
            <button class="lab-btn" id="ecc-reset">Reset</button>
          </div>
          <div class="lab-result" id="ecc-result"></div>
        </div>

        <div class="lab-section">
          <h3>Discrete log: find k</h3>
          <p>Given Q = kP, brute-force k by trying k = 1, 2, 3, ...</p>
          <div class="lab-input-row">
            <label>Target Q (x, y):</label>
            <input type="number" id="dlog-x" placeholder="x" value="88" style="width: 60px;">
            <input type="number" id="dlog-y" placeholder="y" value="51" style="width: 60px;">
            <button class="lab-btn" id="dlog-btn">Find k</button>
          </div>
          <div class="lab-result" id="dlog-result"></div>
        </div>

        <div class="lab-section">
          <h3>Key size vs brute-force cost</h3>
          <div id="ecc-chart" class="lab-chart"></div>
          <p class="lab-note">Chart shows how brute-force cost (2^(bits/2) for ECDLP) explodes with key size. Shor's period-finding doesn't care about key size (polynomial time).</p>
        </div>
      </div>
    </div>
  `;let r={p:null,q:null,N:null,e:17,d:null,phi:null,ciphertext:null};e.querySelectorAll(`.lab-tab`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-tab`);e.querySelectorAll(`.lab-tab`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),e.querySelectorAll(`.lab-tab-content`).forEach(e=>e.style.display=`none`),e.querySelector(`#${n}-tab`).style.display=`block`})});let i=0;e.querySelectorAll(`.lab-prime-btn`).forEach(t=>{t.addEventListener(`click`,()=>{let n=parseInt(t.getAttribute(`data-p`));t.classList.add(`active`),t.disabled=!0,i===0?(r.p=n,i=1,e.querySelector(`#rsa-status`).innerHTML=`p = ${n}. Pick another prime for q.`):i===1&&(r.q=n,i=2,o())})});function o(){let{p:n,q:i}=r;r.N=n*i,r.phi=(n-1)*(i-1),r.d=t(r.e,r.phi),e.querySelector(`#rsa-status`).innerHTML=`
      <strong>RSA key generated:</strong><br>
      N = ${n} × ${i} = ${r.N}<br>
      φ(N) = ${n-1} × ${i-1} = ${r.phi}<br>
      Public: (N=${r.N}, e=${r.e})<br>
      Private: d = ${r.d}
    `,e.querySelector(`#rsa-encrypt-section`).style.display=`block`,e.querySelector(`#rsa-factor-section`).style.display=`block`,e.querySelector(`#rsa-message`).max=r.N-1}e.querySelector(`#rsa-encrypt-btn`).addEventListener(`click`,()=>{let t=parseInt(e.querySelector(`#rsa-message`).value);t>=r.N?e.querySelector(`#rsa-result`).innerHTML=`<span class="lab-error">Error: m must be < N</span>`:(r.ciphertext=n(t,r.e,r.N),e.querySelector(`#rsa-result`).innerHTML=`
      Ciphertext: c = ${t}<sup>${r.e}</sup> mod ${r.N} = <strong>${r.ciphertext}</strong>
    `,e.querySelector(`#rsa-decrypt-btn`).style.display=`inline-block`)}),e.querySelector(`#rsa-decrypt-btn`).addEventListener(`click`,()=>{let t=n(r.ciphertext,r.d,r.N);e.querySelector(`#rsa-decrypt-result`).innerHTML=`
      Decrypted: m = ${r.ciphertext}<sup>${r.d}</sup> mod ${r.N} = <strong>${t}</strong> ✓
    `}),e.querySelector(`#rsa-factor-btn`).addEventListener(`click`,()=>{let t=r.N,n=0,i=null;for(let e=2;e<=Math.sqrt(t);e++)if(n++,t%e===0){i=e;break}e.querySelector(`#rsa-factor-result`).innerHTML=`
      Tried ${n} divisors. Found: N = ${i} × ${t/i}<br>
      For 2048-bit N, this would take ~2<sup>112</sup> trials (infeasible).<br>
      Shor's algorithm: ~10<sup>9</sup> quantum gates (achievable with ~1M qubits).
    `});let s={x:3,y:6};e.querySelector(`#ecc-double`).addEventListener(`click`,()=>c(2)),e.querySelector(`#ecc-add3`).addEventListener(`click`,()=>c(3)),e.querySelector(`#ecc-add5`).addEventListener(`click`,()=>c(5)),e.querySelector(`#ecc-add13`).addEventListener(`click`,()=>c(13)),e.querySelector(`#ecc-reset`).addEventListener(`click`,()=>{e.querySelector(`#ecc-status`).innerHTML=`P = (3, 6)`,e.querySelector(`#ecc-result`).innerHTML=``});function c(t){let n=a(s,t,97);({...n}),e.querySelector(`#ecc-status`).innerHTML=`${t}P = (${n.x}, ${n.y})`,e.querySelector(`#ecc-result`).innerHTML=`
      Computed by repeated doubling and addition (fast: O(log k) operations).<br>
      For 256-bit curves, this is ~256 point operations.
    `}e.querySelector(`#dlog-btn`).addEventListener(`click`,()=>{let t=parseInt(e.querySelector(`#dlog-x`).value),n=parseInt(e.querySelector(`#dlog-y`).value),r=!1,i=1;for(i=1;i<100;i++){let e=a(s,i,97);if(e.x===t&&e.y===n){r=!0;break}}r?e.querySelector(`#dlog-result`).innerHTML=`
        Found: k = ${i} (tried ${i} values).<br>
        For 256-bit curves, brute force takes ~2<sup>128</sup> operations (infeasible).<br>
        Shor's algorithm: polynomial time (breaks all ECDLP).
      `:e.querySelector(`#dlog-result`).innerHTML=`<span class="lab-error">Not found (k > 100 or invalid point)</span>`});let l=[{bits:160,classical:80,quantum:10},{bits:256,classical:128,quantum:15},{bits:384,classical:192,quantum:20}],u=`<table class="lab-table"><tr><th>Key size</th><th>Classical (bits)</th><th>Quantum (Shor)</th></tr>`;l.forEach(e=>{u+=`<tr><td>${e.bits}-bit</td><td>2<sup>${e.classical}</sup> ops</td><td>Polynomial</td></tr>`}),u+=`</table>`,e.querySelector(`#ecc-chart`).innerHTML=u}function t(e,t){let[n,r]=[e,t],[i,a]=[1,0];for(;r!==0;){let e=Math.floor(n/r);[n,r]=[r,n-e*r],[i,a]=[a,i-e*a]}return i<0?i+t:i}function n(e,t,n){let r=1;for(e%=n;t>0;)t%2==1&&(r=r*e%n),t=Math.floor(t/2),e=e*e%n;return r}function r(e,n){let{x:r,y:i}=e,a=(3*r*r+2)*t(2*i,n)%n,o=(a*a-2*r)%n,s=(a*(r-o)-i)%n;return{x:(o+n)%n,y:(s+n)%n}}function i(e,n,i){if(e.x===n.x&&e.y===n.y)return r(e,i);let a=(n.y-e.y)*t((n.x-e.x+i)%i,i)%i,o=(a*a-e.x-n.x)%i,s=(a*(e.x-o)-e.y)%i;return{x:(o+i)%i,y:(s+i)%i}}function a(e,t,n){if(t===0)return null;if(t===1)return e;if(t===2)return r(e,n);let a=e,o=r(e,n);for(t-=2;t>0;)t%2==1&&(a=i(a,e,n)),t>1&&(e=r(e,n)),t=Math.floor(t/2);return i(a,o,n)}export{e as mountRSAECCLab};