// Phase 10: noise and decoherence. See ../build.mjs for how these are drawn and placed.
const dot = (d, x, y, col, size = 14) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

// A 2 x 2 table of numbers with its top-left corner at (x, y).
function grid(d, x, y, s) {
  d.rect(x, y, 2 * s, 2 * s, { strokeWidth: 2 });
  d.line(x + s, y, x + s, y + 2 * s, { strokeWidth: 1.5 });
  d.line(x, y + s, x + 2 * s, y + s, { strokeWidth: 1.5 });
}

export default [
  {
    id: 'density-matrix-corners',
    lesson: 'p10-l03',
    after: 'Density matrix for a mixed state',
    title: 'Decoherence empties the corners',
    subtitle: 'the density matrix: a small table that records what is left',
    footer: 'lesson p10-l03',
    caption: 'Both tables give 0 with a 60% chance and 1 with a 40% chance. Only the left one still has the two corner entries that make interference possible.',
    alt: 'Two tables of two by two numbers. Both have 0.6 and 0.4 on the diagonal. In the left table, labelled a pure state, the other two corners are filled in yellow and labelled coherence. An arrow labelled decoherence leads to the right table, labelled a mixture, where those two corners are 0. The chances are the same, but the right-hand state can no longer interfere.',
    draw(d) {
      const s = 88, y = 158, xl = 92, xr = 532;
      for (const x of [xl, xr]) {
        grid(d, x, y, s);
        d.text(x + s / 2, y + s / 2 + 11, '0.6', { size: 32 });
        d.text(x + 1.5 * s, y + 1.5 * s + 11, '0.4', { size: 32 });
      }
      for (const [cx, cy] of [[xl + s, y], [xl, y + s]]) d.rect(cx + 9, cy + 9, s - 18, s - 18, { stroke: d.c.hi, strokeWidth: 1.6, fill: d.c.hi, hachureGap: 9 });
      d.text(xr + 1.5 * s, y + s / 2 + 11, '0', { size: 32, fill: d.c.no });
      d.text(xr + s / 2, y + 1.5 * s + 11, '0', { size: 32, fill: d.c.no });
      d.text(xl + s, 140, 'spinning: a pure state', { size: 19 });
      d.text(xr + s, 140, 'landed: a mixture', { size: 19 });
      d.arrow(310, y + s, 490, y + s, { stroke: d.c.no, strokeWidth: 2.2 });
      d.text(400, y + s - 16, 'decoherence', { size: 19, fill: d.c.no });
      d.lines(400, y + s + 34, ['same chances,', 'corners gone'], { size: 15, fill: d.c.dim });
      d.lines(xl + s, 364, ['yellow corners: coherence,', 'so it can still interfere'], { size: 16, fill: d.c.hi });
      d.lines(xr + s, 364, ['corners are 0:', 'no interference left'], { size: 16, fill: d.c.no });
      d.text(400, 432, 'the diagonal holds the chances: 60% for 0 and 40% for 1', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'gate-fidelity-one-vs-two-qubit',
    lesson: 'p10-l06',
    after: 'Real-world fidelities (2024)',
    title: 'Two-qubit gates are the weak spot',
    subtitle: 'bar length = error rate, the gap between fidelity and 100%',
    footer: 'lesson p10-l06 · Google Willow blog 2024, IBM Quantum Summit 2023, IonQ Forte specs 2024',
    caption: 'On all three machines a two-qubit gate fails roughly ten to twenty times more often than a one-qubit gate. Bars are drawn to scale.',
    alt: 'A bar chart of gate error for three machines, drawn to scale. Google Willow: one-qubit gate fidelity 99.965 percent, two-qubit 99.67 percent. IBM Heron: 99.97 percent and 99.4 percent. IonQ Forte: 99.98 percent and 99.6 percent. In every case the two-qubit error bar is many times longer than the one-qubit bar. A note says 99.67 percent fidelity means a 0.33 percent error rate.',
    draw(d) {
      const x0 = 235, k = 660; // pixels per 1% of error
      const rows = [['Google Willow', 99.965, '99.965%', 99.67, '99.67%'], ['IBM Heron', 99.97, '99.97%', 99.4, '99.4%'], ['IonQ Forte', 99.98, '99.98%', 99.6, '99.6%']];
      rows.forEach(([name, f1, l1, f2, l2], i) => {
        const y = 128 + i * 88;
        d.text(40, y + 36, name, { size: 21, anchor: 'start' });
        const w1 = (100 - f1) * k, w2 = (100 - f2) * k;
        d.rect(x0, y, w1, 22, { stroke: d.c.dim, fill: d.c.dim, fillStyle: 'solid', strokeWidth: 1.2 });
        d.text(x0 + w1 + 12, y + 17, l1, { size: 17, fill: d.c.dim, anchor: 'start' });
        d.rect(x0, y + 32, w2, 26, { stroke: d.c.no, fill: d.c.no, strokeWidth: 1.8, hachureGap: 6 });
        d.text(x0 + w2 + 12, y + 52, l2, { size: 20, fill: d.c.no, anchor: 'start' });
      });
      d.line(x0, 116, x0, 386, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.text(x0, 408, 'no error', { size: 14, fill: d.c.dim });
      d.rect(40, 418, 16, 12, { stroke: d.c.dim, fill: d.c.dim, fillStyle: 'solid', strokeWidth: 1 });
      d.text(64, 430, 'one-qubit gate', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.rect(196, 418, 16, 12, { stroke: d.c.no, fill: d.c.no, strokeWidth: 1.2, hachureGap: 4 });
      d.text(220, 430, 'two-qubit gate', { size: 15, fill: d.c.no, anchor: 'start' });
      d.text(760, 430, '99.67% fidelity = 0.33% error', { size: 18, fill: d.c.hi, anchor: 'end' });
    },
  },
  {
    id: 'nisq-depth-limit',
    lesson: 'p10-l07',
    after: 'The NISQ limit',
    title: 'Noise sets a depth limit',
    subtitle: 'chance that a whole circuit runs clean, at 0.5% error per gate',
    footer: 'lesson p10-l07',
    caption: 'Each gate multiplies the chance of a clean run by 0.995. After 200 gates only 37% is left, which is why NISQ circuits stop at about 100 to 300 gates.',
    alt: 'A falling curve of circuit fidelity against the number of gates, for a gate error rate of 0.5 percent. It starts at 100 percent and drops steadily. A marked point shows that after 200 gates the fidelity is 37 percent. Two dashed lines at 100 and 300 gates mark the NISQ limit, and the tail of the curve is labelled mostly noise.',
    draw(d) {
      const x0 = 120, y0 = 398, kx = 1.5, ky = 262;
      const X = (g) => x0 + g * kx, Y = (f) => y0 - f * ky;
      d.arrow(x0, y0, X(400) + 20, y0, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.arrow(x0, y0, x0, Y(1) - 22, { stroke: d.c.dim, strokeWidth: 1.5 });
      for (const g of [100, 200, 300]) { d.line(X(g), y0 - 5, X(g), y0 + 5, { stroke: d.c.dim, strokeWidth: 1.2 }); d.text(X(g), y0 + 24, String(g), { size: 16, fill: d.c.dim }); }
      d.text(x0, y0 + 24, '0', { size: 16, fill: d.c.dim });
      d.text(X(400) + 20, y0 + 24, 'gates', { size: 16, fill: d.c.dim, anchor: 'end' });
      d.line(x0 - 5, Y(1), x0 + 5, Y(1), { stroke: d.c.dim, strokeWidth: 1.2 });
      d.text(x0 - 12, Y(1) + 6, '100%', { size: 16, fill: d.c.dim, anchor: 'end' });
      d.text(x0 - 12, Y(0.37) + 6, '37%', { size: 16, fill: d.c.hi, anchor: 'end' });
      // the NISQ band
      d.poly([[X(100), 172], [X(100), 152], [X(300), 152], [X(300), 172]], { stroke: d.c.ink, strokeWidth: 1.6 });
      d.text(X(200), 138, 'NISQ circuits end here: about 100 to 300 gates', { size: 16 });
      // the curve
      const pts = [];
      for (let g = 0; g <= 400; g += 20) pts.push([X(g), Y(Math.pow(0.995, g))]);
      d.curve(pts, { stroke: d.c.ink, strokeWidth: 2.6 });
      d.dashed(x0, Y(0.37), X(200), Y(0.37), { stroke: d.c.hi });
      d.dashed(X(200), Y(0.37), X(200), y0, { stroke: d.c.hi });
      dot(d, X(200), Y(0.37), d.c.hi);
      d.text(X(200) + 16, Y(0.37) - 14, 'after 200 gates: 37%', { size: 19, fill: d.c.hi, anchor: 'start' });
      d.text(X(350), Y(0.17) - 34, 'mostly noise', { size: 18, fill: d.c.no });
    },
  },
  {
    id: 'sycamore-classical-catchup',
    lesson: 'p10-l09',
    after: "Google's 2019 claim",
    title: 'The classical side caught up',
    subtitle: "time an ordinary computer needs for Sycamore's 2019 sampling task",
    footer: 'lesson p10-l09 · Google 2019, IBM 2019, Pan, Chen and Zhang 2021, Zhao et al. 2024',
    caption: 'The first estimate was 10,000 years. Better classical methods cut it to days, then hours, and by 2024 to less than the 200 seconds Sycamore took.',
    alt: 'A chart on a logarithmic time scale showing four estimates of how long an ordinary computer needs for the Sycamore task. Google in 2019: 10,000 years. IBM in 2019: 2.5 days. A 512-GPU cluster in 2021: about 15 hours. 1432 GPUs in 2024: about seven times faster than Sycamore. A vertical line marks the 200 seconds Sycamore itself took, and only the 2024 point is to the left of it.',
    draw(d) {
      const X = (sec) => 250 + (Math.log10(sec) - 1) * 46.2;
      const YEAR = 365.25 * 86400, y0 = 404;
      d.line(250, y0, 750, y0, { stroke: d.c.dim, strokeWidth: 1.5 });
      for (const [sec, lab] of [[60, '1 minute'], [3600, '1 hour'], [86400, '1 day'], [YEAR, '1 year'], [1e4 * YEAR, '10,000 years']]) {
        d.line(X(sec), y0 - 5, X(sec), y0 + 5, { stroke: d.c.dim, strokeWidth: 1.2 });
        d.text(Math.min(X(sec), 716), y0 + 24, lab, { size: 14, fill: d.c.dim });
      }
      d.text(236, y0 + 5, 'log scale', { size: 14, fill: d.c.dim, anchor: 'end' });
      const xs = X(200);
      d.line(xs, 142, xs, y0, { stroke: d.c.hi, strokeWidth: 2 });
      d.text(xs + 10, 136, 'Sycamore itself: 200 seconds', { size: 18, fill: d.c.hi, anchor: 'start' });
      const rows = [
        ['2019', 'Google estimate', 1e4 * YEAR, '10,000 years', d.c.no, 'end'],
        ['2019', 'IBM reply', 2.5 * 86400, '2.5 days', d.c.ink, 'start'],
        ['2021', '512 GPUs', 15 * 3600, 'about 15 hours', d.c.ink, 'start'],
        ['2024', '1432 GPUs', 200 / 7, '7 times faster than Sycamore', d.c.hi, 'far'],
      ];
      rows.forEach(([year, who, sec, lab, col, side], i) => {
        const y = 182 + i * 60, x = X(sec);
        d.text(40, y + 7, year, { size: 21, anchor: 'start' });
        d.text(112, y + 6, who, { size: 16, fill: d.c.dim, anchor: 'start' });
        d.dashed(250, y, 750, y, { strokeWidth: 1, strokeLineDash: [2, 9] });
        dot(d, x, y, col, 16);
        if (side === 'end') d.text(x - 6, y - 16, lab, { size: 20, fill: col, anchor: 'end' });
        else if (side === 'start') d.text(x + 18, y - 12, lab, { size: 20, fill: col, anchor: 'start' });
        else d.text(xs + 16, y - 12, lab, { size: 20, fill: col, anchor: 'start' });
      });
    },
  },
  {
    id: 'phase10-practice-map',
    lesson: 'p10-l10',
    title: 'What the ten problems cover',
    subtitle: 'the story of noise, in the order Phase 10 told it',
    footer: 'lesson p10-l10',
    caption: 'The practice set follows the phase: how a qubit fades, how errors get in, how they pile up, what can be done, and how machines are scored.',
    alt: 'A flow of five boxes joined by arrows. How a qubit fades: T1, T2 and dephasing, problems 1, 2 and 3. How errors get in: bit-flips, readout and leakage, problems 4, 6 and 9. How errors pile up: circuit fidelity and the depth limit, problems 5 and 7. What we do about it: zero-noise extrapolation, problem 8. How we keep score: quantum volume, problem 10.',
    draw(d) {
      const w = 214, h = 112;
      const boxes = [
        [40, 122, 'how a qubit fades', 'T1, T2, dephasing', [1, 2, 3]],
        [293, 122, 'how errors get in', 'bit-flip, readout, leakage', [4, 6, 9]],
        [546, 122, 'how errors pile up', 'circuit fidelity, depth limit', [5, 7]],
        [546, 300, 'what we can do', 'zero-noise extrapolation', [8]],
        [293, 300, 'how we keep score', 'quantum volume', [10]],
      ];
      for (const [x, y, head, sub, nums] of boxes) {
        d.rect(x, y, w, h, { strokeWidth: 1.8 });
        d.text(x + w / 2, y + 30, head, { size: 20 });
        d.text(x + w / 2, y + 54, sub, { size: 14, fill: d.c.dim });
        nums.forEach((n, i) => {
          const cx = x + w / 2 + (i - (nums.length - 1) / 2) * 46, cy = y + 84;
          d.circle(cx, cy, 30, { stroke: d.c.hi, strokeWidth: 1.6 });
          d.text(cx, cy + 6, String(n), { size: 17, fill: d.c.hi });
        });
      }
      d.arrow(258, 178, 289, 178, { strokeWidth: 1.8, head: 10 });
      d.arrow(511, 178, 542, 178, { strokeWidth: 1.8, head: 10 });
      d.arrow(653, 238, 653, 296, { strokeWidth: 1.8, head: 10 });
      d.arrow(542, 356, 511, 356, { strokeWidth: 1.8, head: 10 });
      d.circle(74, 340, 30, { stroke: d.c.hi, strokeWidth: 1.6 });
      d.text(74, 346, '1', { size: 17, fill: d.c.hi });
      d.lines(100, 338, ['= problem number', 'in the practice set'], { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
];
