// Plain-word definitions of the terms the course uses, each linked to the
// lesson that teaches it.
const TERMS = [
  ['Amplitude', 'A number attached to each possible outcome of a qubit. It can be negative or complex. Square its size and you get the probability of that outcome.', 'p03-l02'],
  ['Ancilla', 'A helper qubit used during a computation, for example to detect errors, and not part of the answer.', 'p11-l06'],
  ['Basis', 'A set of reference states you describe a qubit against, such as "0 and 1". Measuring always happens in some basis.', 'p03-l06'],
  ['Bell state', 'One of four two-qubit states that are as entangled as two qubits can be.', 'p06-l02'],
  ['Bit', 'The classical unit of information: a 0 or a 1, and nothing else.', 'p00-l02'],
  ['Bloch sphere', 'A picture of one qubit as a point on a ball. The poles are 0 and 1; every other point is a superposition.', 'p03-l09'],
  ['Born rule', 'The rule that turns amplitudes into probabilities: the chance of an outcome is the squared size of its amplitude.', 'p03-l04'],
  ['Circuit', 'A sequence of gates applied to qubits, drawn left to right like a musical score.', 'p05-l02'],
  ['CNOT', 'A two-qubit gate that flips the second qubit only when the first is 1. It is the usual way to create entanglement.', 'p05-l03'],
  ['Coherence time', 'How long a qubit keeps its quantum state before noise spoils it. T1 and T2 are the two standard measures.', 'p10-l02'],
  ['Decoherence', 'The loss of a qubit\'s quantum behaviour through unwanted contact with its surroundings.', 'p10-l01'],
  ['Density matrix', 'A way to describe a quantum state that also covers plain uncertainty about which state you have.', 'p10-l03'],
  ['Entanglement', 'A link between qubits where the whole has a definite description but the parts do not. It gives correlations no classical system can, and it cannot send messages.', 'p06-l01'],
  ['Error correction', 'Spreading one reliable "logical" qubit over many noisy physical qubits so that errors can be found and fixed without reading the data.', 'p11-l01'],
  ['Fidelity', 'A score from 0 to 1 for how close a real state or gate is to the intended one.', 'p10-l06'],
  ['Gate', 'A basic operation on one or more qubits. Every gate is reversible.', 'p04-l01'],
  ['Grover\'s algorithm', 'A search method that finds a marked item among N in about the square root of N steps. A real speedup, though a modest one.', 'p08-l01'],
  ['Hadamard gate', 'The gate that turns a definite 0 or 1 into an equal superposition, and back again.', 'p04-l05'],
  ['Harvest now, decrypt later', 'Recording encrypted traffic today in the hope of decrypting it once large quantum computers exist.', 'p14-l12'],
  ['Interference', 'Amplitudes adding up or cancelling out. Quantum algorithms arrange for wrong answers to cancel and right ones to reinforce.', 'p07-l01'],
  ['Logical qubit', 'An error-corrected qubit built from many physical qubits.', 'p11-l07'],
  ['Measurement', 'Reading a qubit. You get a single 0 or 1, and the superposition is gone afterwards.', 'p03-l05'],
  ['NISQ', 'Noisy intermediate-scale quantum: today\'s machines, with tens to thousands of qubits and no full error correction.', 'p10-l07'],
  ['No-cloning', 'The fact that an unknown quantum state cannot be copied. It is why quantum error correction needs new ideas.', 'p06-l05'],
  ['Oracle', 'A black-box operation that marks the answers an algorithm is looking for.', 'p07-l03'],
  ['Phase', 'The angle of an amplitude. A phase shared by every amplitude has no effect; differences in phase between amplitudes drive interference.', 'p03-l08'],
  ['Phase estimation', 'An algorithm that reads off a hidden angle of a gate. It is the engine inside Shor\'s algorithm.', 'p09-l05'],
  ['Physical qubit', 'An actual device, such as a superconducting circuit or a trapped ion, as opposed to an error-corrected logical qubit.', 'p11-l07'],
  ['Post-quantum cryptography', 'Ordinary, classical cryptography chosen so that no known quantum algorithm breaks it.', 'p14-l15'],
  ['Quantum Fourier transform', 'The quantum version of the Fourier transform. It reveals the period of a repeating pattern held in the amplitudes.', 'p09-l03'],
  ['Quantum key distribution', 'Sharing a secret key in a way that makes eavesdropping detectable.', 'p06-l12'],
  ['Qubit', 'The quantum unit of information. Its state is a pair of amplitudes, one for 0 and one for 1.', 'p03-l01'],
  ['Shor\'s algorithm', 'An algorithm that factors large numbers and solves discrete logarithms efficiently. It is the reason RSA and elliptic-curve cryptography need replacing.', 'p09-l08'],
  ['Shot', 'One run of a circuit followed by a measurement. Results are built up from many shots.', 'p03-l12'],
  ['Superposition', 'A state with non-zero amplitude for more than one outcome. It is not "both at once" in any way you can read out.', 'p03-l03'],
  ['Surface code', 'The leading error-correcting code for today\'s hardware, laid out on a grid of qubits that only talk to their neighbours.', 'p11-l08'],
  ['Syndrome', 'The result of an error-check measurement. It tells you which error happened without revealing the data.', 'p11-l06'],
  ['Teleportation', 'Moving a qubit\'s state to another qubit using shared entanglement and two classical bits. Nothing travels faster than light.', 'p06-l10'],
  ['Tensor product', 'The rule for combining the descriptions of separate qubits into one description of the whole.', 'p02-l13'],
  ['Threshold', 'The error rate below which adding more qubits to an error-correcting code makes things better instead of worse.', 'p11-l09'],
  ['Transpilation', 'Rewriting a circuit so it uses only the gates and connections a particular machine has.', 'p13-l08'],
  ['Unitary', 'The kind of matrix that describes a gate. It preserves total probability and can always be undone.', 'p02-l09'],
  ['VQE', 'Variational quantum eigensolver: a hybrid method where a classical computer tunes a quantum circuit to estimate an energy.', 'p13-l12']
];

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function renderGlossary(container) {
  const letters = [...new Set(TERMS.map(([t]) => t[0].toUpperCase()))];
  container.innerHTML = `
    <div class="wrap page-wrap glossary">
      <h1>Glossary</h1>
      <p class="lede course-intro">${TERMS.length} terms in plain words. Each links to the lesson that teaches it.</p>
      <label class="glossary-search-label" for="glossary-search">Find a term</label>
      <input type="search" id="glossary-search" class="glossary-search" placeholder="For example: qubit" autocomplete="off" />
      <nav class="glossary-letters" aria-label="Jump to a letter">
        ${letters.map(l => `<a href="#/glossary" data-letter="${l}">${l}</a>`).join('')}
      </nav>
      <p class="glossary-empty" role="status" hidden>No term matches. Try a shorter word.</p>
      <dl class="glossary-list">
        ${TERMS.map(([term, def, lesson]) => `
          <div class="glossary-item" id="term-${slug(term)}" data-letter="${term[0].toUpperCase()}" data-text="${(term + ' ' + def).toLowerCase().replace(/"/g, '')}">
            <dt>${term}</dt>
            <dd>${def} <a href="#/learn/${lesson}" class="glossary-link">Go to the lesson</a></dd>
          </div>`).join('')}
      </dl>
    </div>
  `;

  const items = [...container.querySelectorAll('.glossary-item')];
  const empty = container.querySelector('.glossary-empty');
  container.querySelector('#glossary-search').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    items.forEach(el => {
      const match = !q || el.dataset.text.includes(q);
      el.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
  });
  container.querySelectorAll('.glossary-letters a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const first = items.find(el => !el.hidden && el.dataset.letter === a.dataset.letter);
      if (first) first.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
}
