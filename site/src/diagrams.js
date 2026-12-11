// The hand-drawn diagrams (SVG files in public/diagrams) and the lessons they
// belong to. The same list feeds the Diagrams page and Beginner mode.
// tests-unit/diagrams.test.mjs checks it against the lesson files.
export const DIAGRAMS = [
  { id: "bell-chsh-values", title: "Beating the classical limit", lessons: ["p06-l07"],
    caption: "Aspect measured S ≈ 2.70. Local hidden variables can never go above 2.",
    alt: "Bar chart of the CHSH value S. Any local hidden-variable theory stays at or below 2. Aspect’s 1982 experiment measured about 2.70, above the classical limit. Quantum mechanics allows up to 2 root 2, about 2.83." },
  { id: "bell-test-timeline", title: "Fifty years of closing loopholes", lessons: ["p06-l08"],
    caption: "From Clauser in 1972 to ETH Zurich in 2023: every test closed another way out.",
    alt: "Timeline of Bell tests: 1972 Clauser and Freedman, 1982 Aspect switches settings mid-flight, 2015 three loophole-free tests in Delft, Boulder and Vienna, 2022 Nobel Prize for Aspect, Clauser and Zeilinger, 2023 ETH Zurich runs a loophole-free test with superconducting qubits 30 metres apart." },
  { id: "speedup-kinds", title: "Three kinds of speedup", lessons: ["p07-l09"],
    caption: "Only an exponential gap changes what is feasible. A square root is nice, but it isn’t magic.",
    alt: "Three curves of steps against problem size. Exponential steps shoot up, N grows steadily, and square root of N stays low. Only the jump from exponential to polynomial changes what is feasible." },
  { id: "grover-rotation", title: "Two reflections = one rotation", lessons: ["p08-l04"],
    caption: "Two reflections make one rotation. Each step turns the state by θ towards the answer.",
    alt: "A quarter circle with the not-marked direction along the bottom and the marked direction straight up. The start state sits just above the bottom at angle theta over 2. Each Grover step, two reflections, rotates it by theta towards the marked state." },
  { id: "dft-period-spikes", title: "A repeating pattern turns into evenly spaced spikes", lessons: ["p09-l02"],
    caption: "A pattern that repeats every 4 samples becomes spikes spaced 16/4 apart.",
    alt: "Left: a pattern that repeats every 4 samples across 16 samples. Right: its Fourier transform has spikes only at frequencies 0, 4, 8 and 12, spaced 16 over 4. The spacing gives away the period." },
  { id: "mod15-clock-2x", title: "Clock arithmetic: 2ˣ mod 15", lessons: ["p09-l06"],
    caption: "Keep doubling and wrap around at 15: 1, 2, 4, 8, then back to 1.",
    alt: "A clock face with 15 positions, 0 to 14. Powers of 2 modulo 15 hop from 1 to 2 to 4 to 8 and back to 1, so the sequence repeats with period 4." },
  { id: "shor-pipeline", title: "Shor's algorithm: one quantum box, the rest is classical", lessons: ["p09-l08"],
    caption: "Only one box is quantum. Everything around it runs on a laptop.",
    alt: "Flowchart of Shor’s algorithm. Classical: check N and pick a. Quantum: find the period r of a to the x mod N. Classical: continued fractions turn the measurement into r, then gcd gives the factors. Only one box is quantum." },
  { id: "shor-7-mod-15", title: "7ˣ mod 15 repeats every 4 steps", lessons: ["p09-l08"],
    caption: "7ˣ mod 15 repeats every 4 steps, and that period gives 15 = 3 × 5.",
    alt: "Dot plot of 7 to the power x modulo 15 for x from 0 to 11: the values 1, 7, 4, 13 repeat every 4 steps. The period r is 4, and gcd of 48 and 15 gives 3 while gcd of 50 and 15 gives 5." },
  { id: "rsa2048-qubits-vs-today", title: "RSA-2048: estimates are falling, chips are rising", lessons: ["p09-l13", "p14-l09"],
    caption: "The estimate fell from about 20 million to under a million qubits. The biggest chips are still around a thousand.",
    alt: "Log-scale bar chart. Physical qubits estimated to factor RSA-2048: about 20 million in 2019 (8 hours) and under 1 million in 2025 (under a week). Chips today: Google Willow 105, IBM Condor 1,121. The gap is two to three orders of magnitude." },
  { id: "shor-vs-grover-crypto", title: "Broken vs dented", lessons: ["p09-l14", "p14-l10"],
    caption: "Shor breaks public-key crypto. Grover only dents symmetric keys, and 256-bit keys fix that.",
    alt: "Two columns. Shor breaks RSA, Diffie-Hellman and elliptic-curve crypto. Grover only halves the security bits of symmetric crypto: AES-128 drops to 64-bit, AES-256 drops to 128-bit and stays safe. Fix for Grover: use 256-bit keys." },
  { id: "t1-t2-decay", title: "How long a qubit remembers", lessons: ["p10-l01"],
    caption: "Willow’s qubits keep their energy for about 68 μs and their phase for about 89 μs.",
    alt: "Two decay curves over 300 microseconds. Energy (T1 about 68 microseconds) and phase coherence (T2 about 89 microseconds) both fade exponentially. A two-qubit gate takes about 20 nanoseconds, a thin sliver at the left edge." },
  { id: "error-budget", title: "Small errors add up fast", lessons: ["p10-l05"],
    caption: "100 small errors plus 20 bigger ones add up to about a 20% chance of failure.",
    alt: "Stacked bar: 100 single-qubit gates at 0.1% error add 10%, and 20 two-qubit gates at 0.5% add another 10%, for roughly 20% total failure. This is why NISQ circuits top out around 100 gates." },
  { id: "zne-extrapolation", title: "Zero-noise extrapolation", lessons: ["p10-l08"],
    caption: "Turn the noise up, then draw the line back to zero. It’s an estimate, not a fix.",
    alt: "Three measured points at noise levels 1, 2 and 3: 0.80, 0.65 and 0.52. An exponential fit through them is extended back to zero noise, landing near 1.0. That is zero-noise extrapolation: a guess, not a correction." },
  { id: "logical-qubit-grid", title: "One good qubit, made of hundreds of noisy ones", lessons: ["p11-l07"],
    caption: "At distance 27, one logical qubit needs about 730 data qubits, plus about as many again to check them.",
    alt: "A grid of small dots, 27 by 27, grouped into one big yellow outline labelled one logical qubit. At code distance 27 that is about 730 data qubits, plus about as many again to check them. Roughly 6,000 logical qubits for RSA-2048 multiplies out to about 20 million physical qubits with overhead." },
  { id: "willow-error-vs-distance", title: "Bigger code, fewer errors (below threshold)", lessons: ["p11-l11"],
    caption: "Each step from distance 3 to 5 to 7 cuts the logical error by about 2.14×.",
    alt: "Log-scale chart of logical error per cycle against surface-code distance. Distance 7 measured at 0.143%. Each step of two in distance cuts the error by about 2.14 times, so distance 5 is about 0.31% and distance 3 about 0.65%. The line keeps falling: below threshold." },
  { id: "fridge-stages", title: "From 300 K to 20 mK in one tall can", lessons: ["p12-l04"],
    caption: "The electronics sit at room temperature, the amplifier at 4 K and the chip at 20 mK.",
    alt: "A dilution fridge drawn as stacked plates. Room temperature at 300 kelvin holds the pulse generators and FPGAs. The 4 kelvin plate holds the HEMT readout amplifier. The mixing chamber at 20 millikelvin holds the qubit chip. About 250 cables run down, with attenuators clamped at each stage." },
  { id: "platforms-gate-vs-coherence", title: "Fast gates or long memory? Pick a trade-off", lessons: ["p12-l11"],
    caption: "Fast gates or long memory: what matters is how many gates fit before the qubit forgets.",
    alt: "Log-log scatter of two-qubit gate time against coherence time T2. Superconducting: 20 ns and 70 microseconds. Trapped ion: 100 microseconds and 1 second. Neutral atom: 1 microsecond and about 1 second. Silicon spin: about 1 microsecond and 1 millisecond. Diagonal lines show how many gates fit in one coherence time." },
  { id: "qubit-count-timeline", title: "Qubit counts are not the scoreboard", lessons: ["p12-l13"],
    caption: "IBM went from 1,121 qubits back to 133. Fewer, better qubits won.",
    alt: "Log-scale timeline of qubit counts from the lesson: Google Sycamore 53 in 2019, IBM Eagle 127 in 2021, Osprey 433 in 2022, Condor 1,121 and Heron 133 in 2023, Google Willow 105 in 2024. Counts went up and down because quality, not count, became the goal." },
  { id: "compile-stack", title: "From your circuit to microwave pulses", lessons: ["p13-l07"],
    caption: "Layout, routing, optimization and synthesis, then pulses.",
    alt: "A downward stack: your circuit, then layout onto physical qubits, routing with SWAPs, optimization, synthesis into the native gate set, then microwave pulses, then the chip. Each layer turns the one above into something the hardware can actually run." },
  { id: "vqe-loop", title: "VQE: a quantum-classical loop", lessons: ["p13-l12"],
    caption: "The quantum part measures and the classical part steers.",
    alt: "A loop between two boxes. The quantum computer prepares a trial state with parameters theta and measures the energy. A classical optimizer reads the energy and suggests new theta. Repeat until the energy stops dropping." },
  { id: "hndl-timeline", title: "Harvest now, decrypt later", lessons: ["p14-l12"],
    caption: "The clock starts when the data is sent, not when the machine exists.",
    alt: "Timeline. Today an attacker records encrypted traffic and stores it for 10 to 30 years. Somewhere between 2035 and 2050 a large quantum computer may decrypt it. Data that must stay secret past that date, like medical records, is already at risk." },
  { id: "lwe-noisy-lattice", title: "Learning with errors: a lattice plus a little noise", lessons: ["p14-l13"],
    caption: "A lattice point plus a little noise. It’s easy to undo in 2D and hopeless in hundreds of dimensions.",
    alt: "A grid of lattice points. A target point sits a little off the grid because of small random noise. Finding the nearest lattice point is easy in two dimensions but in hundreds of dimensions nobody knows a fast way, classical or quantum." },
  { id: "pqc-standards-timeline", title: "The post-quantum calendar", lessons: ["p14-l15", "p14-l16"],
    caption: "Standards arrived in 2024. The weakest keys are deprecated in 2030 and all of today’s public-key crypto is disallowed in 2035.",
    alt: "Timeline of post-quantum milestones: August 2024 NIST publishes FIPS 203 ML-KEM, FIPS 204 ML-DSA and FIPS 205 SLH-DSA. March 2025 HQC is selected as a backup KEM. Per the NIST IR 8547 draft, RSA-2048 and other 112-bit keys are deprecated in 2030, and all RSA, ECDSA and ECDH are disallowed in 2035." },
  { id: "grover-n8-bars", title: "Grover on 8 items: stir twice, then stop", lessons: ["p15-l02"],
    caption: "With 8 items, two steps give about 94%. A third step cooks the answer away.",
    alt: "Bar chart of the chance of reading the marked item in a search over 8 items: 12.5% before any step, 78% after one Grover step, 94.5% after two, and down to 33% after three. Two steps is the sweet spot; a third overcooks it." },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const diagramsFor = (lessonId) => DIAGRAMS.filter((d) => d.lessons.includes(lessonId));

// One diagram as a figure. A tap opens the drawing full size.
export function diagramFigure(d, extra = '') {
  return `<figure class="qfs-figure qfs-diagram" data-fig="${d.id}"><a href="diagrams/${d.id}.svg" target="_blank" rel="noopener" aria-label="Open the diagram full size"><img src="diagrams/${d.id}.svg" alt="${esc(d.alt)}" width="800" height="480" loading="lazy"></a><figcaption>${d.caption}${extra}</figcaption></figure>`;
}

// Beginner mode: the Advanced diagrams of this lesson, shown after the text.
export function beginnerDiagramsHtml(lessonId) {
  const list = diagramsFor(lessonId);
  if (!list.length) return '';
  return `<section class="beginner-diagrams" aria-label="A closer look"><h3>A closer look</h3><p class="beginner-diagrams-note">${list.length > 1 ? 'These drawings come' : 'This drawing comes'} from the Advanced version of this lesson. No need to follow every label.</p>${list.map((d) => diagramFigure(d)).join('')}</section>`;
}
