function e(e){e.innerHTML=`
    <div class="lab-shor15">
      <div class="lab-controls">
        <div class="lab-section">
          <h3>Step 1: Choose a (coprime to 15)</h3>
          <div class="lab-buttons">
            <button class="lab-btn" data-a="2">a = 2</button>
            <button class="lab-btn" data-a="4">a = 4</button>
            <button class="lab-btn" data-a="7">a = 7</button>
            <button class="lab-btn" data-a="8">a = 8</button>
            <button class="lab-btn" data-a="11">a = 11</button>
            <button class="lab-btn" data-a="13">a = 13</button>
          </div>
          <div class="lab-info" id="shor15-chosen"></div>
        </div>

        <div class="lab-section" id="shor15-period-section" style="display: none;">
          <h3>Step 2: Find the period r</h3>
          <p>Compute a<sup>x</sup> mod 15 until you get 1 again:</p>
          <div id="shor15-powers" class="lab-powers"></div>
          <div class="lab-info" id="shor15-period-result"></div>
        </div>

        <div class="lab-section" id="shor15-factor-section" style="display: none;">
          <h3>Step 3: Compute factors</h3>
          <div id="shor15-factor-calc" class="lab-calc"></div>
          <div class="lab-result" id="shor15-factors"></div>
        </div>
      </div>

      <div class="lab-explanation">
        <h3>How it works</h3>
        <p><strong>Classical part:</strong> Choose random a < N, check gcd(a, N). If gcd > 1, done (found factor). Otherwise, find the period r of a<sup>x</sup> mod N.</p>
        <p><strong>Quantum part (simulated here):</strong> Quantum Fourier transform + phase estimation finds r in O(log²N) time. For N=15, we show the classical period-finding by brute force.</p>
        <p><strong>Factor extraction:</strong> If r is even and a<sup>r/2</sup> ≢ -1 (mod N), then gcd(a<sup>r/2</sup> ± 1, N) gives non-trivial factors.</p>
        <p><strong>Try a=7:</strong> Period r=4, so 7²=49≡4 (mod 15). gcd(4-1, 15)=gcd(3,15)=3. gcd(4+1,15)=gcd(5,15)=5. ∴ 15 = 3×5. ✓</p>
      </div>
    </div>
  `;let t=null;e.querySelectorAll(`[data-a]`).forEach(r=>{r.addEventListener(`click`,()=>{t=parseInt(r.getAttribute(`data-a`)),e.querySelectorAll(`.lab-btn`).forEach(e=>e.classList.remove(`active`)),r.classList.add(`active`);let a=e.querySelector(`#shor15-chosen`);a.innerHTML=`<strong>Chosen: a = ${t}</strong>`;let o=i(t,15);o>1?(a.innerHTML+=`<br>Lucky! gcd(${t}, 15) = ${o}. That's a factor. 15 = ${o} × ${15/o}.`,e.querySelector(`#shor15-period-section`).style.display=`none`,e.querySelector(`#shor15-factor-section`).style.display=`none`):n(t)})});function n(t){let n=e.querySelector(`#shor15-period-section`);n.style.display=`block`;let i=e.querySelector(`#shor15-powers`),a=e.querySelector(`#shor15-period-result`),o=[],s=1;for(let e=0;e<10&&(s=s*t%15,o.push({x:e+1,val:s}),!(s===1&&e>0));e++);let c=o.length,l=`<table class="lab-table"><tr><th>x</th><th>a<sup>x</sup> mod 15</th></tr>`;o.forEach(({x:e,val:n})=>{l+=`<tr><td>${e}</td><td>${t}<sup>${e}</sup> ≡ ${n} (mod 15)</td></tr>`}),l+=`</table>`,i.innerHTML=l,a.innerHTML=`<strong>Period: r = ${c}</strong>`,r(t,c)}function r(t,n){let r=e.querySelector(`#shor15-factor-section`);r.style.display=`block`;let o=e.querySelector(`#shor15-factor-calc`),s=e.querySelector(`#shor15-factors`);if(n%2!=0){o.innerHTML=`<p>r = ${n} is odd. Shor's algorithm fails for this a. Try another a.</p>`,s.innerHTML=`<p class="lab-error">No factors found (r is odd).</p>`;return}let c=n/2,l=a(t,c,15);if(o.innerHTML=`
      <p>r = ${n} is even. Compute a<sup>r/2</sup> = ${t}<sup>${c}</sup> mod 15:</p>
      <p>${t}<sup>${c}</sup> ≡ ${l} (mod 15)</p>
    `,l===14){o.innerHTML+=`<p>${l} ≡ -1 (mod 15). Shor's algorithm fails for this a. Try another a.</p>`,s.innerHTML=`<p class="lab-error">No factors found (a<sup>r/2</sup> ≡ -1).</p>`;return}let u=i(l-1,15),d=i(l+1,15);o.innerHTML+=`
      <p>Compute gcd(a<sup>r/2</sup> - 1, 15) and gcd(a<sup>r/2</sup> + 1, 15):</p>
      <ul>
        <li>gcd(${l} - 1, 15) = gcd(${l-1}, 15) = <strong>${u}</strong></li>
        <li>gcd(${l} + 1, 15) = gcd(${l+1}, 15) = <strong>${d}</strong></li>
      </ul>
    `,s.innerHTML=u>1&&u<15?`<p class="lab-success">✓ Factors: 15 = ${u} × ${15/u}</p>`:d>1&&d<15?`<p class="lab-success">✓ Factors: 15 = ${d} × ${15/d}</p>`:`<p class="lab-error">No non-trivial factors found. Try another a.</p>`}function i(e,t){for(;t!==0;){let n=t;t=e%t,e=n}return e}function a(e,t,n){let r=1;for(e%=n;t>0;)t%2==1&&(r=r*e%n),t=Math.floor(t/2),e=e*e%n;return r}}export{e as initShorOn15};