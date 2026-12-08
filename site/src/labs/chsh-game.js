export function mountCHSHLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  let classicalWins = 0;
  let classicalGames = 0;
  let quantumWins = 0;
  let quantumGames = 0;
  
  container.innerHTML = `
    <div class="lab chsh-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">The CHSH Game</div>' : ''}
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
      ${!presentMode ? '<button class="btn btn-small btn-quiet" id="chsh-present">Present Mode</button>' : ''}
    </div>
  `;
  
  function playClassical() {
    for (let i = 0; i < 10; i++) {
      const x = Math.random() < 0.5 ? 0 : 1;
      const y = Math.random() < 0.5 ? 0 : 1;
      const a = 0; // Always output 0
      const b = 0;
      
      const target = x & y;
      const result = a ^ b;
      
      if (result === target) classicalWins++;
      classicalGames++;
    }
    
    updateStats();
  }
  
  function playQuantum() {
    for (let i = 0; i < 10; i++) {
      const x = Math.random() < 0.5 ? 0 : 1;
      const y = Math.random() < 0.5 ? 0 : 1;
      
      // Optimal quantum strategy angles for CHSH (achieves Tsirelson bound ~85.4%)
      // Alice: 0 for x=0, π/2 for x=1
      // Bob: π/4 for y=0, -π/4 for y=1
      const theta_a = x === 0 ? 0 : Math.PI / 2;
      const theta_b = y === 0 ? Math.PI / 4 : -Math.PI / 4;
      
      // For Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2
      // P(same outcome) = cos²((θ_A - θ_B)/2)
      const angleDiff = theta_a - theta_b;
      const pSame = Math.pow(Math.cos(angleDiff / 2), 2);
      
      // Sample correlated outcomes from the Bell state
      const r = Math.random();
      const sameOutcome = r < pSame;
      const a = Math.random() < 0.5 ? 0 : 1; // Alice's random measurement
      const b = sameOutcome ? a : (1 - a); // Bob's outcome correlated via entanglement
      
      const target = x & y;
      const result = a ^ b;
      
      if (result === target) quantumWins++;
      quantumGames++;
    }
    
    updateStats();
  }
  
  function updateStats() {
    container.querySelector('#classical-wins').textContent = classicalWins;
    container.querySelector('#classical-games').textContent = classicalGames;
    container.querySelector('#classical-rate').textContent = 
      classicalGames > 0 ? `${((classicalWins / classicalGames) * 100).toFixed(1)}%` : '0%';
    
    container.querySelector('#quantum-wins').textContent = quantumWins;
    container.querySelector('#quantum-games').textContent = quantumGames;
    container.querySelector('#quantum-rate').textContent = 
      quantumGames > 0 ? `${((quantumWins / quantumGames) * 100).toFixed(1)}%` : '0%';
  }
  
  container.querySelector('#play-classical').addEventListener('click', playClassical);
  container.querySelector('#play-quantum').addEventListener('click', playQuantum);
  
  const presentBtn = container.querySelector('#chsh-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}?present=1${location.hash}`, '_blank');
    });
  }
}
