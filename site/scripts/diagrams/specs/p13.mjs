// Phase 13: the tools. See ../build.mjs for how these are drawn and placed.
const TAU = Math.PI * 2;

const dot = (d, x, y, col, size = 12) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

// A box with one or more centred lines of text.
function box(d, x, y, w, h, lines, { stroke = d.c.ink, fill = stroke, size = 18, strokeWidth = 2 } = {}) {
  d.rect(x, y, w, h, { stroke, strokeWidth });
  const lead = size * 1.25;
  const y0 = y + h / 2 + size * 0.35 - ((lines.length - 1) * lead) / 2;
  lines.forEach((s, i) => d.text(x + w / 2, y0 + i * lead, s, { size, fill }));
}

// Small single-qubit gate box sitting on a wire.
const gate = (d, x, y) => d.rect(x - 13, y - 13, 26, 26, { stroke: d.c.dim, strokeWidth: 1.5, fill: '#000', fillStyle: 'solid' });

export default [
  {
    id: 'quantum-tool-picker',
    lesson: 'p13-l01',
    after: 'The honest ranking',
    title: 'Start with Qiskit, add tools by need',
    subtitle: 'pick up another tool only when the job asks for it',
    footer: 'lesson p13-l01',
    caption: 'Qiskit covers learning and real hardware. Each of the other tools answers one specific need.',
    alt: 'A map with Python plus Qiskit on the left, marked start here. Five arrows lead from it to five needs, each paired with a tool: structured exercises lead to Q sharp and the Katas, gradients for machine learning lead to PennyLane, Google hardware or noise models lead to Cirq, simulating 30 or more qubits on a GPU leads to CUDA-Q, and writing a compiler leads to Rust, C++ and LLVM.',
    draw(d) {
      box(d, 40, 225, 172, 90, ['Python', '+ Qiskit'], { stroke: d.c.hi, size: 24, strokeWidth: 2.4 });
      d.text(126, 345, 'start here', { size: 17, fill: d.c.hi });
      const rows = [
        ['structured exercises', 'Q# + the Katas'],
        ['gradients for machine learning', 'PennyLane'],
        ['Google hardware, noise models', 'Cirq'],
        ['30+ qubits on a GPU', 'CUDA-Q'],
        ['writing a compiler', 'Rust, C++, LLVM'],
      ];
      d.text(290, 128, 'when you need', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.text(610, 128, 'add', { size: 15, fill: d.c.dim, anchor: 'start' });
      rows.forEach(([need, tool], i) => {
        const y = 170 + i * 60;
        d.arrow(220, 270 + (i - 2) * 14, 278, y - 4, { stroke: d.c.dim, strokeWidth: 1.4, head: 9 });
        d.text(290, y, need, { size: 17, anchor: 'start' });
        d.arrow(560, y - 6, 598, y - 6, { stroke: d.c.dim, strokeWidth: 1.4, head: 8 });
        d.text(610, y, tool, { size: 19, anchor: 'start' });
      });
    },
  },
  {
    id: 'bell-counts-simulator-vs-chip',
    lesson: 'p13-l02',
    after: 'What you get back',
    title: 'Same circuit, simulator vs real chip',
    subtitle: 'a Bell state run for 1000 shots: how often each result came up',
    footer: 'lesson p13-l02',
    caption: 'The simulator only ever answers 00 or 11. The real chip also gives 01 and 10 on about 5% of shots, which is hardware noise.',
    alt: 'Two bar charts of the results of 1000 runs of a Bell state. On the simulator, 00 came up 503 times and 11 came up 497 times, with 01 and 10 never appearing. On a real IBM chip, 00 came up 482 times, 11 came up 468 times, 01 came up 29 times and 10 came up 21 times. The 50 wrong results are about 5 percent of the shots.',
    draw(d) {
      const base = 395, k = 220 / 503;
      const panel = (x0, name, data) => {
        d.text(x0 + 128, 132, name, { size: 20 });
        d.line(x0 - 14, base, x0 + 270, base, { stroke: d.c.dim, strokeWidth: 1.5 });
        data.forEach(([label, n, col], i) => {
          const x = x0 + i * 66, h = n * k;
          if (n) d.rect(x, base - h, 46, h, { stroke: col, fill: col, strokeWidth: 1.8 });
          d.text(x + 23, base - h - 10, String(n), { size: 18, fill: n ? col : d.c.dim });
          d.text(x + 23, base + 26, label, { size: 18, fill: d.c.dim });
        });
      };
      panel(70, 'simulator', [['00', 503, d.c.ink], ['11', 497, d.c.ink], ['01', 0, d.c.dim], ['10', 0, d.c.dim]]);
      panel(460, 'real IBM chip', [['00', 482, d.c.ink], ['11', 468, d.c.ink], ['01', 29, d.c.no], ['10', 21, d.c.no]]);
      d.lines(648, 265, ['50 of 1000', 'shots wrong:', 'about 5%'], { size: 18, fill: d.c.no });
      d.lines(228, 285, ['never', 'appear'], { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'sampler-vs-estimator-flow',
    lesson: 'p13-l03',
    after: 'Sampler vs Estimator',
    title: 'Sampler counts, Estimator averages',
    subtitle: 'the two ways Qiskit runs a circuit, shown for a Bell state',
    footer: 'lesson p13-l03',
    caption: 'Sampler hands back how often each result came up. Estimator takes a circuit plus a quantity to measure and hands back its average.',
    alt: 'Two rows. In the top row a circuit goes into the Sampler, which returns counts: 00 came up 503 times and 11 came up 497 times. It is used for Grover, QAOA and random sampling. In the bottom row a circuit together with a quantity to measure goes into the Estimator, which returns one number, 1, the average. It is used for VQE and quantum chemistry. A note says that on real hardware the circuit must be transpiled first.',
    draw(d) {
      const lane = (y, input, name, use) => {
        box(d, 45, y - 34, 175, 68, input, { size: 18 });
        d.arrow(228, y, 282, y, { stroke: d.c.dim, strokeWidth: 1.6 });
        box(d, 290, y - 34, 150, 68, [name], { size: 22 });
        d.arrow(448, y, 502, y, { stroke: d.c.dim, strokeWidth: 1.6 });
        d.text(365, y + 62, use, { size: 15, fill: d.c.dim });
      };
      lane(175, ['circuit'], 'Sampler', 'Grover, QAOA, random sampling');
      d.lines(520, 168, ['00: 503 times', '11: 497 times'], { size: 21, fill: d.c.hi, anchor: 'start', lead: 30 });
      d.text(520, 228, 'counts, you do the rest', { size: 15, fill: d.c.dim, anchor: 'start' });
      lane(325, ['circuit +', 'what to measure'], 'Estimator', 'VQE, quantum chemistry');
      d.text(520, 336, '1', { size: 34, fill: d.c.hi, anchor: 'start' });
      d.text(552, 332, 'one number', { size: 21, fill: d.c.hi, anchor: 'start' });
      d.text(520, 378, 'the average, done for you', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.text(400, 436, 'on real hardware, transpile the circuit first; the calls stay the same', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'cnot-ecr-vs-sqrt-iswap',
    lesson: 'p13-l04',
    after: "Cirq's native gates",
    title: 'One CNOT, two native recipes',
    subtitle: 'each chip rebuilds the gate from the moves it has',
    footer: 'lesson p13-l04',
    caption: "IBM's chips build a CNOT around one ECR gate. Google's build it around two square-root-of-iSWAP gates, so the same CNOT comes out longer.",
    alt: 'Two circuit drawings of the same CNOT gate on two qubits. On IBM hardware it becomes one two-qubit ECR gate with small single-qubit gates around it. On Google hardware it becomes two two-qubit square root of iSWAP gates with small single-qubit gates before, between and after them.',
    draw(d) {
      const strip = (y, name, note, twoQ, label, ones) => {
        d.text(40, y + 26, name, { size: 26, anchor: 'start' });
        d.text(40, y + 54, note, { size: 16, fill: d.c.hi, anchor: 'start' });
        for (const w of [y, y + 62]) d.line(215, w, 755, w, { stroke: d.c.dim, strokeWidth: 1.5 });
        for (const [x, w] of ones) gate(d, x, y + w * 62);
        for (const x of twoQ) {
          d.rect(x, y - 20, 104, 102, { stroke: d.c.hi, strokeWidth: 2.2, fill: '#000', fillStyle: 'solid' });
          label.forEach((s, i) => d.text(x + 52, y + 38 - (label.length - 1) * 12 + i * 24, s, { size: 19, fill: d.c.hi }));
        }
      };
      strip(150, 'IBM', '1 two-qubit gate', [432], ['ECR'], [[330, 1], [640, 1]]);
      strip(305, 'Google', '2 two-qubit gates', [300, 540], ['sqrt of', 'iSWAP'], [[252, 0], [252, 1], [472, 0], [472, 1], [700, 0], [700, 1]]);
      d.text(485, 432, 'small boxes are single-qubit gates', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'parameter-shift-two-runs',
    lesson: 'p13-l05',
    after: 'The parameter-shift rule',
    title: 'A slope from two runs',
    subtitle: 'the parameter-shift rule: shift one angle a quarter turn each way',
    footer: 'lesson p13-l05',
    caption: 'Run the circuit with one angle shifted a quarter turn forward and again a quarter turn back. Half the difference of the two outputs is the exact slope.',
    alt: 'A wavy curve of circuit output against one gate angle. A point on the curve marks the current angle, with a tangent line showing the slope there. Two more points mark the output when the angle is shifted a quarter turn back and a quarter turn forward. The vertical gap between those two outputs is marked, and half of it equals the slope. A note says this costs 2 runs per parameter, so 100 parameters need 200 circuits, or 200 thousand shots, per gradient step.',
    draw(d) {
      const X = (t) => 80 + (t / TAU) * 400, Y = (t) => 262 - 100 * Math.cos(t);
      d.arrow(70, 262, 500, 262, { stroke: d.c.dim, strokeWidth: 1.4 });
      d.arrow(80, 400, 80, 125, { stroke: d.c.dim, strokeWidth: 1.4 });
      d.text(92, 136, 'circuit output', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.text(496, 286, 'gate angle', { size: 15, fill: d.c.dim, anchor: 'end' });
      const pts = []; for (let i = 0; i <= 48; i++) pts.push([X((i / 48) * TAU), Y((i / 48) * TAU)]);
      d.curve(pts, { stroke: d.c.ink, strokeWidth: 2 });
      const t0 = 4.2, tm = t0 - TAU / 4, tp = t0 + TAU / 4;
      const sl = (100 * Math.sin(t0)) / (400 / TAU);
      d.line(X(t0) - 32, Y(t0) - 32 * sl, X(t0) + 32, Y(t0) + 32 * sl, { stroke: d.c.hi, strokeWidth: 2.4 });
      dot(d, X(t0), Y(t0), d.c.hi);
      d.text(X(t0) + 16, Y(t0) + 22, 'slope here', { size: 16, fill: d.c.hi, anchor: 'start' });
      dot(d, X(tm), Y(tm), d.c.no); dot(d, X(tp), Y(tp), d.c.no);
      d.lines(X(tm), Y(tm) + 28, ['run 1: a quarter', 'turn back'], { size: 15, fill: d.c.no });
      d.text(X(tp) - 14, Y(tp) - 14, 'run 2: a quarter turn on', { size: 15, fill: d.c.no, anchor: 'end' });
      d.dashed(X(tm) + 10, Y(tm), 528, Y(tm)); d.dashed(X(tp) + 10, Y(tp), 528, Y(tp));
      d.line(528, Y(tp) + 4, 528, Y(tm) - 4, { stroke: d.c.no, strokeWidth: 2 });
      d.lines(545, 252, ['slope = half', 'of this gap'], { size: 20, fill: d.c.hi, anchor: 'start', lead: 27 });
      d.lines(545, 352, ['2 runs per parameter:', '100 parameters', '= 200 circuits', '= 200k shots a step'], { size: 16, fill: d.c.dim, anchor: 'start', lead: 23 });
    },
  },
  {
    id: 'qsharp-kata-check-loop',
    lesson: 'p13-l06',
    title: 'How a Quantum Kata works',
    subtitle: 'short lesson, write the code, let the checker test it',
    footer: 'lesson p13-l06',
    caption: 'Each kata exercise is checked on the spot: a correct answer moves you on, a failed check tells you what went wrong.',
    alt: 'A loop of three boxes: read a short lesson, write Q sharp code, press Check. From Check an arrow labelled correct leads on to the next exercise. A second arrow labelled Check failed, it says what went wrong, curves back to the write code box. Underneath is the list of topics the Katas cover: superposition, single-qubit gates, multi-qubit gates, entanglement, Grover, teleportation, superdense coding, Deutsch-Jozsa and more.',
    draw(d) {
      const y = 150, h = 64;
      box(d, 40, y, 150, h, ['read a', 'short lesson'], { size: 17 });
      d.arrow(196, y + h / 2, 236, y + h / 2, { stroke: d.c.dim, strokeWidth: 1.6 });
      box(d, 244, y, 150, h, ['write', 'Q# code'], { size: 17 });
      d.arrow(400, y + h / 2, 440, y + h / 2, { stroke: d.c.dim, strokeWidth: 1.6 });
      box(d, 448, y, 130, h, ['press', 'Check'], { size: 17 });
      d.arrow(584, y + h / 2, 640, y + h / 2, { stroke: d.c.hi, strokeWidth: 2 });
      d.lines(652, y + 26, ['correct:', 'next exercise'], { size: 18, fill: d.c.hi, anchor: 'start', lead: 24 });
      const c = [[513, y + h + 6], [480, y + h + 44], [416, y + h + 58], [352, y + h + 44], [321, y + h + 10]];
      d.curve(c, { stroke: d.c.no, strokeWidth: 1.8 });
      d.arrow(326, y + h + 20, 319, y + h + 6, { stroke: d.c.no, strokeWidth: 1.8, head: 10 });
      d.text(416, y + h + 86, 'Check failed: it says what went wrong', { size: 16, fill: d.c.no });
      d.text(40, 362, 'what the Katas cover', { size: 16, fill: d.c.ink, anchor: 'start' });
      d.lines(40, 392, ['superposition, single-qubit gates, multi-qubit gates, entanglement,', "Grover's algorithm, teleportation, superdense coding, Deutsch-Jozsa ..."], { size: 16, fill: d.c.dim, anchor: 'start', lead: 26 });
    },
  },
  {
    id: 'chip-neighbours-swap-cost',
    lesson: 'p13-l08',
    after: 'Why connectivity matters',
    title: 'Fewer neighbours, more SWAPs',
    subtitle: 'four chip layouts running the same 5-qubit Fourier transform',
    footer: 'lesson p13-l08',
    caption: 'A two-qubit gate needs neighbours. On a chain the 5-qubit Fourier transform needs about 10 SWAPs to bring qubits together. When every qubit touches every other, it needs none.',
    alt: 'Four small drawings of how qubits are wired together. A linear chain, where each qubit has 2 neighbours, needs about 10 SWAPs for a 5-qubit Fourier transform. A 2D grid with 4 neighbours needs fewer than the chain. IBM heavy-hex with 2 to 3 neighbours is close to the chain. All-to-all wiring, as in ion traps, needs 0 SWAPs. A note says each SWAP costs 3 CNOTs, so 10 SWAPs add 30.',
    draw(d) {
      const cy = 205, edge = (a, b, o = {}) => d.line(a[0], a[1], b[0], b[1], { stroke: d.c.dim, strokeWidth: 1.5, ...o });
      const nodes = (list) => list.forEach(([x, y]) => dot(d, x, y, d.c.ink, 13));
      // chain
      const ch = [0, 1, 2, 3, 4].map((i) => [56 + i * 34, cy]);
      for (let i = 0; i < 4; i++) edge(ch[i], ch[i + 1]);
      nodes(ch);
      // grid
      const g = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g.push([268 + c * 44, cy - 44 + r * 44]);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { if (c < 2) edge(g[r * 3 + c], g[r * 3 + c + 1]); if (r < 2) edge(g[r * 3 + c], g[r * 3 + c + 3]); }
      nodes(g);
      // heavy-hex: a hexagon with an extra qubit on every side
      const hx = 500, R = 64, hex = [];
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + TAU / 12; hex.push([hx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      const hh = [];
      for (let i = 0; i < 6; i++) { const p = hex[i], q = hex[(i + 1) % 6]; edge(p, q); hh.push(p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]); edge(p, [hx + (R + 20) * Math.cos((i / 6) * TAU + TAU / 12), cy + (R + 20) * Math.sin((i / 6) * TAU + TAU / 12)], { strokeLineDash: [3, 5] }); }
      nodes(hh);
      // all-to-all
      const al = [0, 1, 2, 3, 4].map((i) => [690 + 62 * Math.cos((i / 5) * TAU - TAU / 4), cy + 6 + 62 * Math.sin((i / 5) * TAU - TAU / 4)]);
      for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) edge(al[i], al[j], { stroke: d.c.hi, strokeWidth: 1.3 });
      nodes(al);
      const cols = [[124, 'linear chain', '2 neighbours', 'about 10 SWAPs', d.c.no], [312, '2D grid', '4 neighbours', 'fewer than the chain', d.c.ink], [500, 'heavy-hex (IBM)', '2 to 3 neighbours', 'close to the chain', d.c.ink], [690, 'all-to-all (ions)', 'every other qubit', '0 SWAPs', d.c.hi]];
      for (const [x, name, nb, swaps, col] of cols) {
        d.text(x, 322, name, { size: 18 });
        d.text(x, 348, nb, { size: 15, fill: d.c.dim });
        d.text(x, 382, swaps, { size: 16, fill: col });
      }
      d.text(400, 432, 'each SWAP costs 3 CNOTs, so 10 SWAPs add 30 CNOTs', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'ir-three-in-between-languages',
    lesson: 'p13-l09',
    title: 'Three in-between languages',
    subtitle: 'which tools write each one, and where it can go',
    footer: 'lesson p13-l09',
    caption: 'An in-between language lets one program reach several machines. OpenQASM 3 is the one IBM uses, QIR is the one Azure Quantum accepts, and MLIR is a kit for building compilers.',
    alt: 'Three rows, each with a tool on the left, an in-between language in the middle and where it leads on the right. Qiskit exports OpenQASM 3, a readable text format, used by IBM and accepted by Amazon Braket. Q sharp compiles to QIR, which is LLVM bytecode, accepted by Azure Quantum, which routes to IonQ, Rigetti or Quantinuum. CUDA-Q and Catalyst use MLIR, a set of compiler building blocks, for programs that mix quantum and classical code.',
    draw(d) {
      d.text(118, 128, 'you write in', { size: 15, fill: d.c.dim });
      d.text(370, 128, 'in-between language', { size: 15, fill: d.c.dim });
      d.text(520, 128, 'where it goes', { size: 15, fill: d.c.dim, anchor: 'start' });
      const rows = [
        [['Qiskit'], 'OpenQASM 3', 'readable text', ['IBM,', 'Amazon Braket']],
        [['Q#'], 'QIR', 'LLVM bytecode', ['Azure Quantum, then IonQ,', 'Rigetti or Quantinuum']],
        [['CUDA-Q,', 'Catalyst'], 'MLIR', 'compiler building blocks', ['quantum + classical', 'code in one program']],
      ];
      rows.forEach(([from, ir, kind, to], i) => {
        const y = 180 + i * 96;
        box(d, 40, y - 30, 156, 60, from, { size: 18 });
        d.arrow(204, y, 276, y, { stroke: d.c.dim, strokeWidth: 1.6 });
        box(d, 285, y - 30, 170, 60, [ir], { stroke: d.c.hi, size: 21, strokeWidth: 2.4 });
        d.text(370, y + 50, kind, { size: 14, fill: d.c.dim });
        d.arrow(463, y, 508, y, { stroke: d.c.dim, strokeWidth: 1.6 });
        d.lines(520, y - 6, to, { size: 17, anchor: 'start', lead: 24 });
      });
    },
  },
  {
    id: 'statevector-memory-by-qubits',
    lesson: 'p13-l10',
    after: 'The simulation bottleneck',
    title: 'Every extra qubit doubles the memory',
    subtitle: 'memory to hold the full state of a simulated circuit, double precision',
    footer: 'lesson p13-l10',
    caption: 'Going from 20 to 40 qubits takes the memory from 16 MB to 16 TB. That is why simulators stop at a few dozen qubits.',
    alt: 'Five bars showing the memory a simulator needs to store the full state in double precision: 16 megabytes for 20 qubits, 512 megabytes for 25, 16 gigabytes for 30, 512 gigabytes for 35 and 16 terabytes for 40. The bars are not drawn to scale. A note says a laptop with 16 gigabytes of memory stops at about 29 qubits.',
    draw(d) {
      const base = 385;
      const data = [[20, '16 MB', d.c.ink], [25, '512 MB', d.c.ink], [30, '16 GB', d.c.hi], [35, '512 GB', d.c.no], [40, '16 TB', d.c.no]];
      d.line(70, base, 700, base, { stroke: d.c.dim, strokeWidth: 1.5 });
      data.forEach(([n, mem, col], i) => {
        const x = 110 + i * 120, h = (n - 15) * 10;
        d.rect(x, base - h, 72, h, { stroke: col, fill: col, strokeWidth: 1.8 });
        d.text(x + 36, base - h - 12, mem, { size: 20, fill: col });
        d.text(x + 36, base + 26, String(n), { size: 19 });
      });
      d.text(718, base + 26, 'qubits', { size: 16, fill: d.c.dim, anchor: 'start' });
      d.lines(60, 150, ['bars are not to scale:', 'the last one is a million', 'times the first'], { size: 15, fill: d.c.dim, anchor: 'start', lead: 21 });
      d.text(386, 438, 'a laptop with 16 GB of memory stops at about 29 qubits', { size: 15, fill: d.c.hi });
    },
  },
  {
    id: 'transpile-python-vs-rust-time',
    lesson: 'p13-l11',
    after: 'The speed gap',
    title: 'Same job, 50 times faster',
    subtitle: 'transpiling a 100-qubit circuit with 10,000 gates, drawn to scale',
    footer: 'lesson p13-l11',
    caption: "Qiskit's old Python transpiler took about 10 seconds for this circuit. The Rust core takes about 200 milliseconds, and you still call it from Python.",
    alt: 'Two horizontal bars drawn to scale. The long one is the Python transpiler, about 10 seconds. The very short one is the Rust transpiler core in Qiskit 1.0 and later, about 200 milliseconds, for the same 100-qubit circuit with 10,000 gates. A note says you still type Python and it calls the Rust underneath.',
    draw(d) {
      const x0 = 60, w = 640;
      d.text(x0, 148, 'Python transpiler', { size: 20, anchor: 'start' });
      d.rect(x0, 162, w, 54, { stroke: d.c.no, fill: d.c.no, strokeWidth: 2 });
      d.text(x0 + w, 148, 'about 10 seconds', { size: 20, fill: d.c.no, anchor: 'end' });
      d.text(x0, 276, 'Rust core (Qiskit 1.0+)', { size: 20, anchor: 'start' });
      d.rect(x0, 290, w * 0.02, 54, { stroke: d.c.hi, fill: d.c.hi, fillStyle: 'solid', strokeWidth: 2 });
      d.text(x0 + 30, 326, 'about 200 ms', { size: 22, fill: d.c.hi, anchor: 'start' });
      d.text(x0, 412, 'you still type Python: it calls the Rust underneath', { size: 17, fill: d.c.dim, anchor: 'start' });
    },
  },
  {
    id: 'qaoa-vs-classical-maxcut-score',
    lesson: 'p13-l13',
    after: 'Does it work?',
    title: 'QAOA has not caught the classical method',
    subtitle: 'MaxCut score as a fraction of the best possible cut',
    footer: 'lesson p13-l13 · Farhi et al. 2014 (arXiv:1411.4028)',
    caption: 'The classical Goemans-Williamson method guarantees 0.878 of the best cut. QAOA at depth 1 guarantees 0.6924 on 3-regular graphs, and runs on real chips have scored 0.6 to 0.8.',
    alt: 'Three horizontal bars on a scale from 0 to 1, where 1 is the best possible cut. The classical Goemans-Williamson method reaches 0.878. QAOA at depth 1 is guaranteed at least 0.6924 on 3-regular graphs. QAOA runs on real chips with 10 to 20 qubits scored between 0.6 and 0.8. A dashed line at 0.878 marks the score to beat, and both QAOA bars stop short of it.',
    draw(d) {
      const x0 = 270, w = 440, X = (v) => x0 + v * w, h = 40;
      const row = (y, name, note) => { d.text(x0 - 18, y + 20, name, { size: 18, anchor: 'end' }); d.text(x0 - 18, y + 42, note, { size: 14, fill: d.c.dim, anchor: 'end' }); };
      row(135, 'Goemans-Williamson', 'classical, guaranteed');
      d.rect(x0, 135, 0.878 * w, h, { stroke: d.c.ink, fill: d.c.ink, strokeWidth: 2 });
      d.text(X(0.878) + 12, 162, '0.878', { size: 21, anchor: 'start' });
      row(225, 'QAOA, depth 1', 'guaranteed, 3-regular graphs');
      d.rect(x0, 225, 0.6924 * w, h, { stroke: d.c.hi, fill: d.c.hi, strokeWidth: 2 });
      d.text(X(0.878) + 14, 252, '0.6924', { size: 21, fill: d.c.hi, anchor: 'start' });
      row(315, 'QAOA on real chips', '10 to 20 qubits');
      d.rect(x0, 315, 0.6 * w, h, { stroke: d.c.hi, fill: d.c.hi, strokeWidth: 2 });
      d.rect(X(0.6), 315, 0.2 * w, h, { stroke: d.c.hi, strokeWidth: 1.6, strokeLineDash: [5, 6] });
      d.text(X(0.878) + 14, 342, '0.6 to 0.8', { size: 19, fill: d.c.hi, anchor: 'start' });
      d.dashed(X(0.878), 180, X(0.878), 398, { stroke: d.c.no });
      d.line(x0, 398, X(1), 398, { stroke: d.c.dim, strokeWidth: 1.5 });
      for (const [v, s] of [[0, '0'], [0.5, '0.5'], [1, '1']]) { d.line(X(v), 392, X(v), 404, { stroke: d.c.dim, strokeWidth: 1.5 }); d.text(X(v), 426, s, { size: 15, fill: d.c.dim }); }
      d.text(X(0.878) - 10, 206, 'the score to beat', { size: 15, fill: d.c.no, anchor: 'end' });
    },
  },
  {
    id: 'quantum-vs-classical-hourly-cost',
    lesson: 'p13-l14',
    after: 'Costs (paid tier)',
    title: 'An hour of quantum time, to scale',
    subtitle: 'what one hour of each machine costs to rent in the cloud',
    footer: 'lesson p13-l14',
    caption: 'At $1.60 a second, an hour on an IBM quantum processor costs $5760. A big GPU server is $32 an hour and a 96-CPU server $4.',
    alt: 'Three horizontal bars drawn to scale showing the price of one hour. An IBM quantum processor costs 5760 dollars an hour and fills the width of the picture. An NVIDIA A100 GPU server on AWS costs 32 dollars an hour and is a thin sliver. A 96-CPU AWS server costs 4 dollars an hour and is too thin to see. A note says the quantum price is 1.60 dollars a second.',
    draw(d) {
      const x0 = 60, w = 660, k = w / 5760;
      d.text(x0, 142, 'IBM quantum processor', { size: 20, anchor: 'start' });
      d.text(x0 + w, 142, '$5760 an hour', { size: 22, fill: d.c.no, anchor: 'end' });
      d.rect(x0, 156, w, 48, { stroke: d.c.no, fill: d.c.no, strokeWidth: 2 });
      d.text(x0 + w, 228, 'that is $1.60 a second', { size: 15, fill: d.c.dim, anchor: 'end' });
      d.text(x0, 262, 'NVIDIA A100 GPU server', { size: 20, anchor: 'start' });
      d.rect(x0, 276, 32 * k, 44, { stroke: d.c.ink, fill: d.c.ink, fillStyle: 'solid', strokeWidth: 1.5 });
      d.text(x0 + 22, 306, '$32 an hour', { size: 20, anchor: 'start' });
      d.text(x0, 368, '96 CPUs', { size: 20, anchor: 'start' });
      d.line(x0, 382, x0, 426, { stroke: d.c.ink, strokeWidth: 1.5 });
      d.text(x0 + 22, 412, '$4 an hour', { size: 20, anchor: 'start' });
      d.lines(430, 330, ['at this scale the other two', 'bars are barely a line'], { size: 16, fill: d.c.hi, anchor: 'start', lead: 23 });
    },
  },
  {
    id: 'phase13-ten-exercises-map',
    lesson: 'p13-l15',
    title: 'Ten exercises, one pass through the tools',
    subtitle: 'what each one asks for and roughly how long it takes',
    footer: 'lesson p13-l15',
    caption: 'The ten exercises revisit every tool in the phase. Together they take about 5 to 6 hours, best spread over a few days.',
    alt: 'A grid of ten numbered cards, one per exercise, each with its expected time. 1: a GHZ state on three platforms, 30 minutes. 2: transpile a 5-qubit QFT, 20 minutes. 3: measure ZZ on a Bell state, 20 minutes. 4: train a 2-qubit classifier, 30 minutes. 5: time Qiskit against CUDA-Q on a 25-qubit circuit, 20 minutes. 6: OpenQASM 3 out and back in, 15 minutes. 7: the first 3 Quantum Katas, 1 to 2 hours. 8: the cost of a large VQE job, 5 minutes. 9: debug on real hardware, 30 minutes. 10: write a transpiler pass, 20 minutes. In total about 5 to 6 hours.',
    draw(d) {
      const cards = [
        ['GHZ state on', 'three platforms', '30 min'], ['transpile a', '5-qubit QFT', '20 min'], ['measure ZZ on', 'a Bell state', '20 min'], ['train a 2-qubit', 'classifier', '30 min'], ['time Qiskit', 'against CUDA-Q', '20 min'],
        ['OpenQASM 3', 'out and back in', '15 min'], ['the first 3', 'Quantum Katas', '1 to 2 hours'], ['cost of a', 'large VQE job', '5 min'], ['debug on', 'real hardware', '30 min'], ['write your own', 'transpiler pass', '20 min'],
      ];
      cards.forEach(([a, b, t], i) => {
        const x = 40 + (i % 5) * 146, y = 118 + Math.floor(i / 5) * 142, w = 136, h = 126;
        d.rect(x, y, w, h, { stroke: d.c.dim, strokeWidth: 1.6 });
        d.text(x + w / 2, y + 32, String(i + 1), { size: 24, fill: d.c.hi });
        d.text(x + w / 2, y + 62, a, { size: 15 });
        d.text(x + w / 2, y + 82, b, { size: 15 });
        d.text(x + w / 2, y + 110, t, { size: 14, fill: d.c.dim });
      });
      d.text(400, 436, 'about 5 to 6 hours in total, spread over a few days', { size: 16, fill: d.c.hi });
    },
  },
];
