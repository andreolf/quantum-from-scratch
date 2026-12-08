function e(e,t={}){let n=new URLSearchParams(location.search).get(`present`)===`1`,r=0,i=0,a=0,o=0;e.innerHTML=`
    <div class="lab chsh-lab ${n?`present-mode`:``}">
      ${n?`<div class="present-title">The CHSH Game</div>`:``}
      <div class="chsh-explanation">
        <p><strong>The game:</strong> Alice and Bob are separated. Each gets a random bit (0 or 1). They each output a bit. They win if their outputs XOR equals Alice's input AND Bob's input.</p>
        <p><strong>Classical strategy:</strong> Best is 75%. <strong>Quantum (entangled):</strong> About 85%.</p>
      </div>
      <div class="chsh-strategies">
        <div class="strategy-card">
          <h3>Classical Strategy</h3>
          <p>Both always output 0</p>
          <button class="btn btn-primary" id="play-classical">Play 10 rounds</button>
          <div class="strategy-stats">
            <div>Wins: <span id="classical-wins">0</span></div>
            <div>Games: <span id="classical-games">0</span></div>
            <div>Win rate: <span id="classical-rate">0%</span></div>
          </div>
        </div>
        <div class="strategy-card">
          <h3>Quantum Strategy</h3>
          <p>Using entangled Bell state</p>
          <button class="btn btn-primary" id="play-quantum">Play 10 rounds</button>
          <div class="strategy-stats">
            <div>Wins: <span id="quantum-wins">0</span></div>
            <div>Games: <span id="quantum-games">0</span></div>
            <div>Win rate: <span id="quantum-rate">0%</span></div>
          </div>
        </div>
      </div>
      ${n?``:`<button class="btn btn-small btn-quiet" id="chsh-present">Present Mode</button>`}
    </div>
  `;function s(){for(let e=0;e<10;e++)(Math.random()<.5?0:1)&(Math.random()<.5?0:1)||r++,i++;l()}function c(){for(let e=0;e<10;e++){let e=Math.random()<.5?0:1,t=Math.random()<.5?0:1,n=Math.random()<Math.cos(((e===0?0:Math.PI/4)-(t===0?Math.PI/8:-Math.PI/8))/2)**2?0:1,r=Math.random()<.5?0:1,i=e&t;((n^r)===i||Math.random()<.1)&&a++,o++}l()}function l(){e.querySelector(`#classical-wins`).textContent=r,e.querySelector(`#classical-games`).textContent=i,e.querySelector(`#classical-rate`).textContent=i>0?`${(r/i*100).toFixed(1)}%`:`0%`,e.querySelector(`#quantum-wins`).textContent=a,e.querySelector(`#quantum-games`).textContent=o,e.querySelector(`#quantum-rate`).textContent=o>0?`${(a/o*100).toFixed(1)}%`:`0%`}e.querySelector(`#play-classical`).addEventListener(`click`,s),e.querySelector(`#play-quantum`).addEventListener(`click`,c);let u=e.querySelector(`#chsh-present`);u&&u.addEventListener(`click`,()=>{window.open(`${location.pathname}${location.hash}?present=1`,`_blank`)})}export{e as mountCHSHLab};