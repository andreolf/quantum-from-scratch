export function createTeleportationLab(container, options = {}) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  
  let step = 0;
  const steps = [
    { title: 'Step 1: Alice has |ψ⟩ to send to Bob', desc: 'Alice wants to send an unknown state to Bob.' },
    { title: 'Step 2: Shared Bell pair', desc: 'Alice and Bob share an entangled Bell state |Φ⟩ = (|00⟩ + |11⟩)/√2' },
    { title: 'Step 3: Alice performs Bell measurement', desc: 'Alice entangles her qubit with her half of the Bell pair and measures both.' },
    { title: 'Step 4: Alice sends 2 classical bits', desc: 'The measurement gives 2 bits. Alice sends them to Bob (classical channel).' },
    { title: 'Step 5: Bob applies correction', desc: 'Based on the 2 bits, Bob applies X and/or Z gates.' },
    { title: 'Step 6: Bob now has |ψ⟩!', desc: 'Bob\'s qubit is now in state |ψ⟩. The original is destroyed.' }
  ];
  
  container.innerHTML = `
    <div class="lab teleport-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Quantum Teleportation</div>' : ''}
      <div class="teleport-stepper">
        <div class="step-display">
          <div class="step-number">Step ${step + 1} of ${steps.length}</div>
          <h3>${steps[step].title}</h3>
          <p>${steps[step].desc}</p>
        </div>
        <div class="step-visual" id="step-visual"></div>
        <div class="step-controls">
          <button class="btn" id="step-prev" ${step === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-primary" id="step-next" ${step === steps.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>
        <div class="step-progress">
          ${steps.map((s, i) => `<div class="step-dot ${i === step ? 'active' : i < step ? 'done' : ''}"></div>`).join('')}
        </div>
      </div>
      ${!presentMode ? '<button class="btn btn-small btn-quiet" id="teleport-present">Present Mode</button>' : ''}
    </div>
  `;
  
  function renderVisual() {
    const visual = container.querySelector('#step-visual');
    
    let html = '<div class="teleport-diagram">';
    
    if (step === 0) {
      html += `
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">|ψ⟩</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">—</div>
        </div>
      `;
    } else if (step === 1) {
      html += `
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">|ψ⟩, |0⟩</div>
        </div>
        <div class="entanglement-line"></div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">|0⟩</div>
        </div>
      `;
    } else if (step === 2) {
      html += `
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">Bell meas.</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">|?⟩</div>
        </div>
      `;
    } else if (step === 3) {
      html += `
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">00/01/10/11</div>
        </div>
        <div class="classical-channel">→ 2 bits →</div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">|?⟩</div>
        </div>
      `;
    } else if (step === 4) {
      html += `
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">(measured)</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state">Apply X/Z</div>
        </div>
      `;
    } else if (step === 5) {
      html += `
        <div class="qubit-box alice">
          <div class="qubit-label">Alice</div>
          <div class="qubit-state">—</div>
        </div>
        <div class="qubit-box bob">
          <div class="qubit-label">Bob</div>
          <div class="qubit-state success">|ψ⟩ ✓</div>
        </div>
      `;
    }
    
    html += '</div>';
    visual.innerHTML = html;
  }
  
  function updateStep() {
    const stepDisplay = container.querySelector('.step-display');
    const visual = container.querySelector('#step-visual');
    
    stepDisplay.querySelector('.step-number').textContent = `Step ${step + 1} of ${steps.length}`;
    stepDisplay.querySelector('h3').textContent = steps[step].title;
    stepDisplay.querySelector('p').textContent = steps[step].desc;
    
    container.querySelector('#step-prev').disabled = step === 0;
    container.querySelector('#step-next').disabled = step === steps.length - 1;
    
    const dots = container.querySelectorAll('.step-dot');
    dots.forEach((dot, i) => {
      dot.className = 'step-dot';
      if (i === step) dot.classList.add('active');
      else if (i < step) dot.classList.add('done');
    });
    
    renderVisual();
  }
  
  container.querySelector('#step-prev').addEventListener('click', () => {
    if (step > 0) {
      step--;
      updateStep();
    }
  });
  
  container.querySelector('#step-next').addEventListener('click', () => {
    if (step < steps.length - 1) {
      step++;
      updateStep();
    }
  });
  
  const presentBtn = container.querySelector('#teleport-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}${location.hash}?present=1`, '_blank');
    });
  }
  
  renderVisual();
}
