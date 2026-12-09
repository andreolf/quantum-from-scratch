const resourcesByPhase = {
  0: {
    title: 'Phase 0: Orientation',
    resources: [
      { title: 'MIT Open Learning', desc: 'You don\'t need a physics degree', url: 'https://learn.mit.edu' },
      { title: 'Quantum Country', desc: 'Spaced repetition that makes ideas stick', url: 'https://quantum.country/qcvc' },
      { title: 'IBM Quantum Learning', desc: 'Courses and real hardware access', url: 'https://quantum.cloud.ibm.com/learning' }
    ]
  },
  1: {
    title: 'Phase 1: Complex Numbers',
    resources: [
      { title: '3Blue1Brown: Essence of Linear Algebra', desc: 'The best visual intuition for the maths', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
      { title: 'Quantum Country prerequisites', desc: 'What you need to get started', url: 'https://quantum.country/' }
    ]
  },
  2: {
    title: 'Phase 2: Linear Algebra',
    resources: [
      { title: '3Blue1Brown: Essence of Linear Algebra', desc: 'Visual explanations of vectors, matrices, and transformations', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
      { title: 'MIT OCW 8.370x', desc: 'Quantum Information Science I', url: 'https://ocw.mit.edu/courses/8-370x-quantum-information-science-i-spring-2018/' }
    ]
  },
  3: {
    title: 'Phase 3: One Qubit',
    resources: [
      { title: 'Quantum Country', desc: 'Interactive essay on qubits and measurement', url: 'https://quantum.country/qcvc' },
      { title: 'IBM Basics of Quantum Information', desc: 'Rigorous course on qubit fundamentals', url: 'https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information' }
    ]
  },
  4: {
    title: 'Phase 4: Single-Qubit Gates',
    resources: [
      { title: 'PennyLane Codebook: Single-Qubit Gates', desc: 'Guided coding exercises', url: 'https://pennylane.ai/codebook' },
      { title: 'Quirk', desc: 'Drag-and-drop circuit simulator', url: 'https://algassert.com/quirk' }
    ]
  },
  5: {
    title: 'Phase 5: Many Qubits and Circuits',
    resources: [
      { title: 'IBM Quantum Learning', desc: 'Multi-qubit systems and circuits', url: 'https://quantum.cloud.ibm.com/learning' },
      { title: 'PennyLane: Circuits with Many Qubits', desc: 'Coding practice', url: 'https://pennylane.ai/codebook' },
      { title: 'Quirk', desc: 'Visual circuit builder', url: 'https://algassert.com/quirk' }
    ]
  },
  6: {
    title: 'Phase 6: Entanglement',
    resources: [
      { title: 'Quantum Country', desc: 'Deep dive on entanglement', url: 'https://quantum.country/qcvc' },
      { title: 'Scott Aaronson: Quantum Computing Since Democritus', desc: 'Ideas, complexity, and healthy skepticism', url: 'https://www.scottaaronson.com/democritus/' },
      { title: 'Nielsen & Chuang, Chapters 1–2', desc: 'The standard rigorous textbook', url: 'https://www.cambridge.org/highereducation/books/quantum-computation-and-quantum-information/01E10196D0A682A6AEFFEA52D53BE9AE' }
    ]
  },
  7: {
    title: 'Phase 7: Interference and First Algorithms',
    resources: [
      { title: 'IBM Fundamentals of Quantum Algorithms', desc: 'Structured course on basic algorithms', url: 'https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms' },
      { title: 'PennyLane: Basic Quantum Algorithms', desc: 'Hands-on coding', url: 'https://pennylane.ai/codebook' }
    ]
  },
  8: {
    title: 'Phase 8: Grover\'s Search',
    resources: [
      { title: '3Blue1Brown: Grover\'s Algorithm', desc: 'The best visual explanation', url: 'https://www.youtube.com/watch?v=RQWpF2Gb-gU' },
      { title: '3Blue1Brown: Common Grover Confusion', desc: 'Clarifying the linearity point', url: 'https://www.3blue1brown.com' },
      { title: 'PennyLane: Grover\'s Algorithm', desc: 'Code it yourself', url: 'https://pennylane.ai/codebook' }
    ]
  },
  9: {
    title: 'Phase 9: QFT and Shor',
    resources: [
      { title: 'PennyLane: QFT, Phase Estimation, Shor', desc: 'Three guided modules', url: 'https://pennylane.ai/codebook' },
      { title: 'MIT OCW 18.435J', desc: 'Peter Shor\'s course from 2003', url: 'https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/' },
      { title: 'Nielsen & Chuang, Chapter 5', desc: 'Rigorous treatment of quantum Fourier transform', url: 'https://www.cambridge.org/highereducation/books/quantum-computation-and-quantum-information/01E10196D0A682A6AEFFEA52D53BE9AE' }
    ]
  }
};

export function renderResources(container, phaseId) {
  const data = resourcesByPhase[phaseId];
  if (!data) {
    container.innerHTML = '<div class="wrap"><p>Resources not found for this phase.</p></div>';
    return;
  }
  
  container.innerHTML = `
    <div class="wrap page-wrap resources-page">
      <h1>Free Resources</h1>
      <h2>${data.title}</h2>
      <p class="lede">Save this page: these resources complement the lessons and take you deeper.</p>
      
      <div class="resource-list">
        ${data.resources.map(r => `
          <div class="resource-card">
            <h3><a href="${r.url}" target="_blank" rel="noopener">${r.title}<span class="ext" aria-hidden="true">↗</span></a></h3>
            <p>${r.desc}</p>
          </div>
        `).join('')}
      </div>
      
      <div class="resources-footer">
        <p><strong>Remember:</strong> These are next steps and complements, not prerequisites. This course stands alone.</p>
        <a href="#/course" class="btn btn-quiet">Back to course</a>
      </div>
    </div>
  `;
}
