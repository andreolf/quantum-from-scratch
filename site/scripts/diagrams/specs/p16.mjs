// Phase 16: applications and outlook. See ../build.mjs for how these are drawn and placed.

function box(d, x, y, w, h, lines, { stroke = d.c.ink, size = 17, fill = stroke, lead = size * 1.25 } = {}) {
  d.rect(x, y, w, h, { stroke });
  const y0 = y + h / 2 - ((lines.length - 1) * lead) / 2 + size * 0.35;
  lines.forEach((s, i) => d.text(x + w / 2, y0 + i * lead, s, { size, fill }));
}
const dot = (d, x, y, col, size = 12) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

export default [
  {
    id: 'grover-break-even',
    lesson: 'p16-l01',
    after: 'Why a quadratic speedup may not be enough',
    title: 'Grover only wins on very large problems',
    subtitle: 'time to search as the problem grows (sketch, not to scale)',
    footer: 'lesson p16-l01',
    caption: 'Grover needs far fewer steps, but each error-corrected step is slow. Below the break-even size the ordinary computer still finishes first.',
    alt: 'A sketch graph of search time against problem size. A straight line for ordinary search rises steadily. A curve for Grover starts higher, because each quantum step is slow, but flattens and crosses below the straight line at a point marked break-even. Left of that point Grover is slower, right of it Grover is faster. A note gives the illustration from the lesson: if a quantum step is a million times slower, break-even is at 10 to the 12 items.',
    draw(d) {
      const ox = 90, oy = 395, wx = 630, hy = 265, us = 0.4;
      const P = (u, c) => [ox + wx * u, oy - hy * c];
      d.arrow(ox, oy, ox + wx + 25, oy, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.arrow(ox, oy, ox, oy - hy - 25, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.text(62, 265, 'time', { size: 16, fill: d.c.dim, rotate: -90 });
      d.line(...P(0, 0), ...P(1, 1), { strokeWidth: 2 });
      const us2 = [0, 0.01, 0.03, 0.07, 0.13, 0.22, 0.34, 0.48, 0.64, 0.82, 1];
      d.curve(us2.map((u) => P(u, Math.sqrt(u * us))), { stroke: d.c.hi, strokeWidth: 2.4 });
      const [bx, by] = P(us, us);
      d.dashed(bx, by, bx, oy);
      dot(d, bx, by, d.c.hi);
      d.text(bx + 16, by + 30, 'break-even', { size: 18, fill: d.c.hi, anchor: 'start' });
      d.text(ox + wx - 8, oy - hy - 4, 'ordinary search', { size: 17, anchor: 'end' });
      d.text(ox + wx + 5, oy - hy * Math.sqrt(us) + 34, 'Grover', { size: 19, fill: d.c.hi, anchor: 'end' });
      d.text((ox + bx) / 2, oy + 26, 'Grover is slower', { size: 16, fill: d.c.no });
      d.text((bx + ox + wx) / 2, oy + 26, 'Grover is faster', { size: 16, fill: d.c.hi });
      d.text(ox + wx + 25, oy + 26, 'bigger problem →', { size: 14, fill: d.c.dim, anchor: 'end' });
      d.lines(112, 132, ['illustration: if a quantum step is', 'a million times slower, break-even', 'is at 10^12 items'], { size: 16, anchor: 'start', lead: 22 });
    },
  },
  {
    id: 'trotter-steps',
    lesson: 'p16-l02',
    after: 'Trotter steps in outline',
    title: 'Simulating in small steps',
    subtitle: 'swap the smooth evolution for many short, easy pieces',
    footer: 'lesson p16-l02',
    caption: 'A sketch of the idea. The true evolution applies every piece of the energy at once. The circuit takes turns: a little of piece A, a little of piece B. More steps stay closer to the true path and make the circuit longer.',
    alt: 'Two panels, each with a dashed diagonal line from a start point to an end point labelled the true evolution. In the left panel a staircase of 2 large steps strays far from the diagonal and is labelled 2 steps: rough. Its horizontal runs are labelled piece A and its vertical rises piece B. In the right panel a staircase of 8 small steps hugs the diagonal and is labelled 8 steps: closer, longer circuit.',
    draw(d) {
      const panel = (x0, r, labels) => {
        const y0 = 368, w = 270, h = 215;
        d.dashed(x0, y0, x0 + w, y0 - h, { strokeWidth: 1.6 });
        const pts = [[x0, y0]];
        for (let k = 1; k <= r; k++) { pts.push([x0 + (w * k) / r, y0 - (h * (k - 1)) / r]); pts.push([x0 + (w * k) / r, y0 - (h * k) / r]); }
        d.poly(pts, { stroke: d.c.hi, strokeWidth: 2.4 });
        dot(d, x0, y0, d.c.ink); dot(d, x0 + w, y0 - h, d.c.ink);
        d.text(x0 - 4, y0 + 26, 'start', { size: 15, fill: d.c.dim });
        d.text(x0 + w, y0 - h - 16, 'end', { size: 15, fill: d.c.dim });
        if (labels) {
          d.text(x0 + w / 4 + 10, y0 - 12, 'piece A', { size: 15, fill: d.c.hi });
          d.text(x0 + w / 2 + 12, y0 - h / 4 + 5, 'piece B', { size: 15, fill: d.c.hi, anchor: 'start' });
        }
        return [x0 + w / 2, y0];
      };
      panel(70, 2, true);
      panel(460, 8, false);
      d.text(150, 222, 'true evolution', { size: 15, fill: d.c.dim, rotate: -38.5 });
      d.text(205, 432, '2 steps: rough', { size: 19, fill: d.c.no });
      d.text(595, 432, '8 steps: closer, longer circuit', { size: 19, fill: d.c.hi });
    },
  },
  {
    id: 'hhl-fine-print',
    lesson: 'p16-l03',
    after: 'Machine learning',
    title: 'The fine print of a quantum speedup',
    subtitle: 'the HHL algorithm for solving large systems of equations',
    footer: 'lesson p16-l03 · caveats from Aaronson 2015',
    caption: 'On paper HHL is exponentially faster. In practice all four conditions must hold, from loading the data to reading the answer.',
    alt: 'A pipeline of three boxes: your data, the HHL solver, and the answer, joined by arrows. Under them are four numbered conditions. One, input: loading the data can cost as much as solving it the classical way. Two, structure: the matrix must be sparse. Three, conditioning: the condition number must stay small. Four, output: you get a quantum state, not the numbers, so only a summary can be read. A final line says that if any one of the four fails, the exponential speedup disappears.',
    draw(d) {
      box(d, 55, 130, 160, 62, ['your data'], { size: 20 });
      box(d, 310, 130, 180, 62, ['HHL solver'], { size: 20, stroke: d.c.hi });
      box(d, 585, 130, 160, 62, ['the answer'], { size: 20 });
      d.arrow(222, 161, 302, 161, { stroke: d.c.dim, strokeWidth: 1.8 });
      d.arrow(497, 161, 577, 161, { stroke: d.c.dim, strokeWidth: 1.8 });
      const note = (x, y, head, lines) => {
        d.text(x, y, head, { size: 18, fill: d.c.no });
        d.lines(x, y + 24, lines, { size: 15, lead: 20 });
      };
      note(135, 238, '1  input', ['loading it can cost', 'as much as solving', 'the classical way']);
      note(400, 238, '2  structure', ['the matrix must be sparse']);
      note(400, 312, '3  conditioning', ['the condition number', 'must stay small']);
      note(665, 238, '4  output', ['a quantum state,', 'not the numbers:', 'you read a summary']);
      d.text(400, 430, 'if any one of the four fails, the exponential speedup disappears', { size: 17, fill: d.c.hi });
    },
  },
  {
    id: 'complexity-classes-map',
    lesson: 'p16-l04',
    after: 'What is known',
    title: 'Where quantum computers sit',
    subtitle: 'problem classes as most researchers believe them to be',
    footer: 'lesson p16-l04',
    caption: 'BQP, the problems a quantum computer solves quickly, overlaps NP without swallowing it. Factoring is in both. The NP-complete problems are believed to stay out of reach. BPP, ordinary computers with coin flips, sits between P and BQP.',
    alt: 'A map of complexity classes drawn as overlapping shapes. A large outer ellipse is PSPACE. Inside it two ellipses overlap: NP on the left, problems that are quick to check, and BQP on the right, problems that are quick on a quantum computer. P sits in the overlap. A dot for factoring is in the overlap but outside P. A dot for the NP-complete problems is in NP outside BQP. A side note says it is proven that everything sits inside PSPACE, and not proven that any two of the classes really differ.',
    draw(d) {
      const cy = 278;
      d.ellipse(330, cy, 600, 310, { stroke: d.c.dim, strokeWidth: 1.6 });
      d.ellipse(245, cy, 330, 210, { stroke: d.c.ink, strokeWidth: 1.8 });
      d.ellipse(415, cy, 330, 210, { stroke: d.c.hi, strokeWidth: 2.2 });
      d.ellipse(330, 312, 64, 54, { stroke: d.c.ink, strokeWidth: 1.6 });
      d.text(330, 320, 'P', { size: 22 });
      dot(d, 330, 222, d.c.hi, 11);
      d.text(330, 252, 'factoring', { size: 15, fill: d.c.hi });
      d.text(330, 150, 'PSPACE', { size: 18, fill: d.c.dim });
      d.text(160, 248, 'NP', { size: 26 });
      d.text(160, 272, 'quick to check', { size: 14, fill: d.c.dim });
      dot(d, 180, 310, d.c.no, 11);
      d.text(180, 338, 'NP-complete', { size: 15, fill: d.c.no });
      d.text(498, 248, 'BQP', { size: 26, fill: d.c.hi });
      d.lines(498, 272, ['quick on a', 'quantum computer'], { size: 14, fill: d.c.dim, lead: 18 });
      d.lines(648, 190, ['proven:', 'everything', 'here sits inside', 'PSPACE'], { size: 14, anchor: 'start', lead: 19 });
      d.lines(648, 300, ['not proven:', 'that any two', 'of these really', 'differ'], { size: 14, fill: d.c.no, anchor: 'start', lead: 19 });
    },
  },
  {
    id: 'adiabatic-gap',
    lesson: 'p16-l05',
    after: 'The gap decides everything',
    title: 'The gap sets the speed limit',
    subtitle: 'energy levels while the easy problem is turned into yours (sketch)',
    footer: 'lesson p16-l05',
    caption: 'The system must stay on the lowest level. Where the next level comes close it can jump up by mistake, so the change has to be slow there. The smaller the gap, the longer the run.',
    alt: 'A sketch of two energy levels plotted from the start of an anneal, the easy problem, to the end, your problem. The lower curve is labelled lowest energy, stay here. The upper curve, the next level up, dips towards the lower one at one point. The narrow space between them there is marked smallest gap, go slowly here. A note says a smaller gap means a much longer run.',
    draw(d) {
      const ox = 90, oy = 400;
      d.arrow(ox, oy, 745, oy, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.arrow(ox, oy, ox, 120, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.text(62, 270, 'energy', { size: 16, fill: d.c.dim, rotate: -90 });
      d.curve([[92, 350], [240, 340], [380, 326], [480, 314], [580, 326], [720, 345]], { stroke: d.c.hi, strokeWidth: 2.6 });
      d.curve([[92, 205], [240, 215], [380, 245], [480, 276], [580, 248], [720, 205]], { stroke: d.c.ink, strokeWidth: 2 });
      d.line(480, 282, 480, 308, { stroke: d.c.no, strokeWidth: 3 });
      d.arrow(480, 200, 480, 262, { stroke: d.c.no, strokeWidth: 1.6, head: 9 });
      d.lines(480, 160, ['smallest gap:', 'go slowly here'], { size: 18, fill: d.c.no, lead: 23 });
      d.text(110, 185, 'next level up', { size: 16, anchor: 'start' });
      d.text(110, 380, 'lowest energy: stay here', { size: 16, fill: d.c.hi, anchor: 'start' });
      d.text(ox, oy + 26, 'start: easy problem', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.text(735, oy + 26, 'end: your problem', { size: 15, fill: d.c.dim, anchor: 'end' });
      d.lines(660, 130, ['smaller gap,', 'much longer run'], { size: 15, fill: d.c.dim, lead: 19 });
    },
  },
  {
    id: 'magic-state-distillation',
    lesson: 'p16-l06',
    after: 'Distillation and its cost',
    title: 'Fifteen noisy states make one good one',
    subtitle: 'magic state distillation, the 15-to-1 protocol',
    footer: 'lesson p16-l06 · Bravyi & Kitaev 2005',
    caption: 'Fifteen noisy magic states are checked against each other and one much cleaner state comes out. Every T gate uses one up, so large machines set aside whole regions, called factories, to make them.',
    alt: 'Fifteen small circles on the left, labelled 15 noisy states with error 1 in 1,000, feed an arrow into a box that reads compare them, keep the result only if every check passes. An arrow leads out to a single highlighted circle labelled 1 better state, error 3.5 in 100 million. Below, a line says a second round uses 15 times 15, 225 noisy states, and gives an error of about 1.5 times 10 to the minus 21.',
    draw(d) {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) d.circle(62 + c * 34, 168 + r * 34, 24, { stroke: d.c.no, strokeWidth: 1.6 });
      d.arrow(222, 202, 282, 202, { stroke: d.c.dim, strokeWidth: 1.8 });
      box(d, 292, 152, 230, 100, ['compare them,', 'keep the result only if', 'every check passes'], { size: 16, lead: 23 });
      d.arrow(532, 202, 592, 202, { stroke: d.c.dim, strokeWidth: 1.8 });
      d.circle(640, 202, 50, { stroke: d.c.hi, strokeWidth: 2.4, fill: d.c.hi });
      d.text(130, 282, '15 noisy states', { size: 18, fill: d.c.no });
      d.text(130, 306, 'error: 1 in 1,000', { size: 15 });
      d.text(640, 282, '1 better state', { size: 18, fill: d.c.hi });
      d.text(640, 306, 'error: 3.5 in 100 million', { size: 15 });
      d.dashed(40, 340, 760, 340);
      d.text(400, 378, 'second round: 15 × 15 = 225 noisy states in, error about 1.5 × 10^-21 out', { size: 17 });
      d.text(400, 418, 'an algorithm with billions of T gates needs states this good', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'gross-code-vs-surface',
    lesson: 'p16-l07',
    after: 'The gross code',
    title: 'Twelve logical qubits, two ways',
    subtitle: 'physical qubits needed, areas drawn to scale',
    footer: 'lesson p16-l07 · Bravyi et al. 2024',
    caption: 'Twelve distance-11 surface-code patches need 2,892 physical qubits. The gross code stores the same twelve logical qubits in 288, about ten times fewer, but some of its connections must be long-range.',
    alt: 'On the left, twelve equal squares in a grid, each with one dot for one logical qubit, labelled surface code: 12 patches times 241 equals 2,892 physical qubits. On the right, a single highlighted square only slightly larger than one of the twelve, containing twelve dots, labelled gross code: 144 data plus 144 check equals 288 physical qubits, about ten times fewer. A note at the bottom says the catch is that some connections must be long-range.',
    draw(d) {
      const s = 58, g = 10, x0 = 70, y0 = 128;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        const x = x0 + c * (s + g), y = y0 + r * (s + g);
        d.rect(x, y, s, s, { stroke: d.c.ink, strokeWidth: 1.6 });
        dot(d, x + s / 2, y + s / 2, d.c.ink, 8);
      }
      const lx = x0 + (4 * s + 3 * g) / 2;
      d.text(lx, 356, 'surface code: 12 patches × 241', { size: 16 });
      d.text(lx, 382, '= 2,892 physical qubits', { size: 19, fill: d.c.no });
      const S = Math.sqrt(288 / 241) * s, gx = 560, gy = y0 + (3 * s + 2 * g - S) / 2;
      d.rect(gx - S / 2, gy, S, S, { stroke: d.c.hi, strokeWidth: 2.4 });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) dot(d, gx - S / 2 + 11 + c * ((S - 22) / 3), gy + 13 + r * ((S - 26) / 2), d.c.hi, 6);
      d.text(gx, gy - 34, 'about ten times fewer', { size: 18, fill: d.c.hi });
      d.text(gx, 316, 'gross code: one block', { size: 16 });
      d.text(gx, 338, '144 data + 144 check', { size: 15, fill: d.c.dim });
      d.text(gx, 382, '= 288 physical qubits', { size: 19, fill: d.c.hi });
      d.text(400, 430, 'each dot is one logical qubit · the catch: some connections must be long-range', { size: 14, fill: d.c.dim });
    },
  },
  {
    id: 'fibre-photon-loss',
    lesson: 'p16-l08',
    after: 'Loss, and why you cannot amplify',
    title: 'Photons do not survive long fibres',
    subtitle: 'share of single photons that arrive, bars drawn to scale',
    footer: 'lesson p16-l08 · fibre loss 0.2 dB per km',
    caption: 'Every 50 km of fibre loses nine photons in ten. After 100 km the bar is barely visible, and at 1,000 km almost nothing arrives. A qubit cannot be copied, so an ordinary amplifier cannot help.',
    alt: 'A bar chart of the share of single photons that survive a length of optical fibre. At the start the bar is full height, labelled all. At 50 km it is one tenth as tall, labelled 1 in 10. At 100 km it is a thin sliver, 1 in 100. At 200 km and at 1,000 km no bar is visible; the labels read 1 in 10,000 and 1 in a hundred billion billion. A note says an amplifier would have to copy the photon, and a qubit cannot be copied.',
    draw(d) {
      const base = 362, full = 215, bw = 72;
      const cols = [
        [105, 'start', 1, ['all'], d.c.ink],
        [250, '50 km', 0.1, ['1 in 10'], d.c.ink],
        [395, '100 km', 0.01, ['1 in 100'], d.c.ink],
        [540, '200 km', 0, ['1 in 10,000'], d.c.no],
        [690, '1,000 km', 0, ['1 in a hundred', 'billion billion'], d.c.no],
      ];
      d.line(45, base, 760, base, { stroke: d.c.dim, strokeWidth: 1.6 });
      for (const [x, km, share, label, col] of cols) {
        const h = full * share;
        if (h >= 4) d.rect(x - bw / 2, base - h, bw, h, { stroke: d.c.hi, fill: d.c.hi });
        else if (h > 0) d.line(x - bw / 2, base - h, x + bw / 2, base - h, { stroke: d.c.hi, strokeWidth: 2.4 });
        const n = label.length;
        label.forEach((s, i) => d.text(x, base - h - 14 - (n - 1 - i) * 20, s, { size: 17, fill: col }));
        d.text(x, base + 26, km, { size: 16, fill: d.c.dim });
      }
      d.text(400, 430, 'an amplifier would have to copy the photon, and a qubit cannot be copied', { size: 16, fill: d.c.no });
    },
  },
  {
    id: 'sensing-sql-vs-heisenberg',
    lesson: 'p16-l09',
    after: 'Two limits',
    title: 'Two limits on a quantum sensor',
    subtitle: 'uncertainty against number of particles, each tick is 100 times',
    footer: 'lesson p16-l09',
    caption: 'With independent particles, the uncertainty falls as 1 over the square root of their number. Entangled particles could in principle do much better, but those states are fragile and with real noise most of the gain is lost.',
    alt: 'A graph of measurement uncertainty against the number of particles, with both axes in steps of 100 times. Two straight lines start together at one particle. The upper line, independent particles, the standard quantum limit, reaches 0.01 at 10,000 particles. The lower, steeper line, entangled particles, the Heisenberg limit, reaches 0.0001 at 10,000 particles. At a million particles the two are marked as 1,000 times apart.',
    draw(d) {
      const ox = 120, top = 128, dx = 84, dy = 43, oy = top + 6 * dy + 8;
      const X = (e) => ox + dx * e, Y = (e) => top + dy * e;
      d.arrow(ox, oy, X(6) + 30, oy, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.line(ox, oy, ox, top - 14, { stroke: d.c.dim, strokeWidth: 1.5 });
      for (const [e, s] of [[0, '1'], [2, '100'], [4, '10,000'], [6, '1,000,000']]) {
        d.line(X(e), oy - 5, X(e), oy + 5, { stroke: d.c.dim, strokeWidth: 1.2 });
        d.text(X(e), oy + 24, s, { size: 15, fill: d.c.dim });
      }
      for (const [e, s] of [[0, '1'], [2, '0.01'], [4, '0.0001']]) {
        d.line(ox - 5, Y(e), ox + 5, Y(e), { stroke: d.c.dim, strokeWidth: 1.2 });
        d.text(ox - 12, Y(e) + 5, s, { size: 15, fill: d.c.dim, anchor: 'end' });
      }
      d.text(36, 262, 'uncertainty', { size: 15, fill: d.c.dim, rotate: -90 });
      d.text(X(3), oy + 46, 'number of particles', { size: 15, fill: d.c.dim });
      d.line(X(0), Y(0), X(6), Y(3), { strokeWidth: 2.2 });
      d.line(X(0), Y(0), X(6), Y(6), { stroke: d.c.hi, strokeWidth: 2.4 });
      d.dashed(X(4), Y(2), X(4), oy);
      dot(d, X(4), Y(2), d.c.ink, 10); dot(d, X(4), Y(4), d.c.hi, 10);
      d.text(X(4) + 10, Y(2) - 12, '0.01', { size: 17, anchor: 'start' });
      d.text(X(4) + 14, Y(4) - 2, '0.0001', { size: 17, fill: d.c.hi, anchor: 'start' });
      d.text(X(1.2), Y(0) + 10, 'independent particles', { size: 17, anchor: 'start' });
      d.lines(ox + 16, Y(4.6), ['entangled particles:', 'the best physics allows'], { size: 16, fill: d.c.hi, anchor: 'start', lead: 21 });
      const bx = X(6) + 14;
      d.line(bx, Y(3), bx, Y(6), { stroke: d.c.no, strokeWidth: 1.6 });
      d.line(bx - 5, Y(3), bx + 5, Y(3), { stroke: d.c.no, strokeWidth: 1.6 });
      d.line(bx - 5, Y(6), bx + 5, Y(6), { stroke: d.c.no, strokeWidth: 1.6 });
      d.lines(bx + 12, Y(4.4), ['1,000 times', 'apart'], { size: 16, fill: d.c.no, anchor: 'start', lead: 20 });
    },
  },
];
