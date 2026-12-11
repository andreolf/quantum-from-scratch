// Phase 7: interference and the first algorithms. See ../build.mjs for how these are drawn and placed.
const TAU = Math.PI * 2;
const dot = (d, x, y, col, size = 12) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

export default [
  {
    id: 'hh-two-paths',
    lesson: 'p07-l01',
    after: 'Two-path picture',
    title: 'Two paths to each answer',
    subtitle: 'the H gate twice, starting from 0: add up the paths, then square',
    footer: 'lesson p07-l01',
    caption: 'Both paths into 0 carry a plus sign, so they add up to 1. One path into 1 carries a minus sign, so the two cancel and you never read 1.',
    alt: 'A diagram of the H gate applied twice to a qubit that starts at 0. From the start the qubit can pass through 0 or through 1, and from each of those it can end at 0 or at 1. The two paths that end at 0 each contribute plus one half, giving a total of 1 and a chance of 100 percent. The two paths that end at 1 contribute plus one half and minus one half, giving a total of 0 and a chance of 0 percent.',
    draw(d) {
      const sx = 90, mx = 290, ex = 490, top = 190, bot = 350, mid = 270, r = 29;
      d.text(sx, 132, 'start', { size: 16, fill: d.c.dim });
      d.text(mx, 132, 'after one H', { size: 16, fill: d.c.dim });
      d.text(ex, 132, 'after two', { size: 16, fill: d.c.dim });
      const edge = (x1, y1, x2, y2, col, w = 2) => {
        const a = Math.atan2(y2 - y1, x2 - x1);
        d.arrow(x1 + (r + 5) * Math.cos(a), y1 + (r + 5) * Math.sin(a), x2 - (r + 7) * Math.cos(a), y2 - (r + 7) * Math.sin(a), { stroke: col, strokeWidth: w, head: 11 });
      };
      edge(sx, mid, mx, top, d.c.ink); edge(sx, mid, mx, bot, d.c.ink);
      edge(mx, top, ex, top, d.c.ink); edge(mx, top, ex, bot, d.c.ink);
      edge(mx, bot, ex, top, d.c.ink); edge(mx, bot, ex, bot, d.c.no, 2.6);
      d.text((mx + ex) / 2, bot + 28, 'minus sign', { size: 17, fill: d.c.no });
      const node = (x, y, s, col) => { d.circle(x, y, r * 2, { stroke: col, strokeWidth: 2.2 }); d.text(x, y + 9, s, { size: 26, fill: col }); };
      node(sx, mid, '0', d.c.ink); node(mx, top, '0', d.c.ink); node(mx, bot, '1', d.c.ink);
      node(ex, top, '0', d.c.hi); node(ex, bot, '1', d.c.no);
      const tx = 548;
      d.text(tx, top - 8, '1/2 + 1/2 = 1', { size: 24, fill: d.c.hi, anchor: 'start' });
      d.text(tx, top + 22, 'chance 100%', { size: 18, fill: d.c.hi, anchor: 'start' });
      d.text(tx, bot - 8, '1/2 - 1/2 = 0', { size: 24, fill: d.c.no, anchor: 'start' });
      d.text(tx, bot + 22, 'chance 0%', { size: 18, fill: d.c.no, anchor: 'start' });
      d.text(40, 432, 'each arrow is worth 1/sqrt(2), so a path of two arrows is worth 1/2', { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
  {
    id: 'mach-zehnder-phase-curve',
    lesson: 'p07-l02',
    after: 'Math',
    title: 'Turn the phase, swap the detectors',
    subtitle: 'chance of a click at each detector as the phase goes round once',
    footer: 'lesson p07-l02',
    caption: 'At phase 0 every photon reaches detector A. At phase pi every photon reaches detector B. Halfway between, at pi/2, the clicks split evenly.',
    alt: 'A graph of the chance that each detector of a Mach-Zehnder interferometer clicks, as the phase goes from 0 to 2 pi. The curve for detector A starts at 100 percent, falls to 0 at phase pi and returns to 100 percent at 2 pi. The curve for detector B is the mirror image: 0, then 100 percent at pi, then 0. The curves cross at 50 percent when the phase is pi over 2.',
    draw(d) {
      const x0 = 110, x1 = 670, y0 = 372, y1 = 172;
      const X = (p) => x0 + (x1 - x0) * p / TAU, Y = (v) => y0 - (y0 - y1) * v;
      d.arrow(x0, y0, x1 + 34, y0, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.line(x0, y0, x0, y1 - 22, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.text(x1 + 42, y0 + 6, 'phase', { size: 15, fill: d.c.dim, anchor: 'start' });
      for (const [v, s] of [[0, '0%'], [0.5, '50%'], [1, '100%']]) d.text(x0 - 12, Y(v) + 5, s, { size: 15, fill: d.c.dim, anchor: 'end' });
      d.dashed(x0, Y(0.5), x1, Y(0.5), { strokeWidth: 1 });
      const pts = (f) => Array.from({ length: 41 }, (_, k) => { const p = TAU * k / 40; return [X(p), Y(f(p))]; });
      d.curve(pts((p) => (1 - Math.cos(p)) / 2), { stroke: d.c.no, strokeWidth: 2.4 });
      d.curve(pts((p) => (1 + Math.cos(p)) / 2), { stroke: d.c.hi, strokeWidth: 2.4 });
      const ticks = [[0, '0', 'all to A', d.c.hi], [TAU / 4, 'pi/2', 'half each', d.c.ink], [TAU / 2, 'pi', 'all to B', d.c.no], [TAU, '2 pi', 'all to A again', d.c.hi]];
      for (const [p, s, note, col] of ticks) {
        d.line(X(p), y0 - 5, X(p), y0 + 5, { stroke: d.c.dim, strokeWidth: 1.2 });
        d.text(X(p), y0 + 26, s, { size: 17, fill: d.c.dim });
        d.text(X(p), y0 + 52, note, { size: 17, fill: col });
      }
      dot(d, X(0), Y(1), d.c.hi); dot(d, X(TAU / 2), Y(1), d.c.no); dot(d, X(TAU), Y(1), d.c.hi); dot(d, X(TAU / 4), Y(0.5), d.c.ink);
      d.text(X(0) + 16, Y(1) - 16, 'detector A', { size: 19, fill: d.c.hi, anchor: 'start' });
      d.text(X(TAU / 2), Y(1) - 18, 'detector B', { size: 19, fill: d.c.no });
    },
  },
  {
    id: 'simon-partner-pairs',
    lesson: 'p07-l07',
    after: 'The problem',
    title: "Simon's box answers in pairs",
    subtitle: 'secret pattern 101: flip the first and last bit to get the partner',
    footer: 'lesson p07-l07',
    caption: 'With the secret pattern 101, the eight 3-bit inputs fall into four pairs. Both inputs of a pair get the same answer, and the job is to find the pattern.',
    alt: 'Eight 3-bit inputs arranged as four pairs, one above the other: 000 with 101, 001 with 100, 010 with 111, and 011 with 110. In each pair the lower input is the upper one with its first and last bit flipped, which is the secret pattern 101. A line joining each pair is labelled same answer. A note says that classically you keep asking until two answers match.',
    draw(d) {
      const xs = [130, 310, 490, 670], yt = 150, yb = 300, w = 116, h = 54;
      const tops = ['000', '001', '010', '011'];
      const flip = (s) => [...s].map((b, i) => (i === 1 ? b : b === '0' ? '1' : '0')).join('');
      const bits = (x, y, s, cols) => [...s].forEach((b, i) => d.text(x + (i - 1) * 24, y, b, { size: 28, fill: cols[i] }));
      xs.forEach((x, k) => {
        const first = k === 0, edge = first ? d.c.hi : d.c.ink;
        d.rect(x - w / 2, yt, w, h, { stroke: edge });
        d.rect(x - w / 2, yb, w, h, { stroke: edge });
        bits(x, yt + 37, tops[k], [d.c.ink, d.c.ink, d.c.ink]);
        bits(x, yb + 37, flip(tops[k]), [d.c.no, d.c.ink, d.c.no]);
        d.line(x, yt + h + 6, x, yb - 6, { stroke: first ? d.c.hi : d.c.dim, strokeWidth: first ? 2.2 : 1.6 });
        d.text(x + 12, (yt + h + yb) / 2 - 4, 'same', { size: 16, fill: first ? d.c.hi : d.c.dim, anchor: 'start' });
        d.text(x + 12, (yt + h + yb) / 2 + 16, 'answer', { size: 16, fill: first ? d.c.hi : d.c.dim, anchor: 'start' });
      });
      d.text(40, 396, 'coral bits are the flipped ones: first and last, where the pattern has a 1', { size: 16, fill: d.c.no, anchor: 'start' });
      d.text(40, 426, 'classically you keep asking until two answers match', { size: 16, fill: d.c.dim, anchor: 'start' });
    },
  },
  {
    id: 'query-count-table',
    lesson: 'p07-l08',
    after: "Examples we've seen",
    title: 'Counting questions, problem by problem',
    subtitle: 'questions put to the black box, for n input bits or N items',
    footer: 'lesson p07-l08',
    caption: "The same four problems, scored only by how many times the black box is asked. The gap is small for Deutsch, exponential for Simon's and quadratic for search.",
    alt: "A table with four rows comparing how many questions a classical and a quantum method must ask a black box. Deutsch: 2 classical, 1 quantum, a gap of 2 times. Bernstein-Vazirani: n classical, 1 quantum, a gap of n times. Simon's: about 2 to the power n over 2 classical, about n quantum, an exponential gap. Unstructured search: N classical, about the square root of N quantum, a quadratic gap.",
    draw(d) {
      const cols = [40, 286, 456, 632], top = 150, row = 70;
      d.text(cols[1], 132, 'classical', { size: 17, fill: d.c.dim, anchor: 'start' });
      d.text(cols[2], 132, 'quantum', { size: 17, fill: d.c.dim, anchor: 'start' });
      d.text(cols[3], 132, 'gap', { size: 17, fill: d.c.dim, anchor: 'start' });
      d.line(40, 144, 760, 144, { stroke: d.c.dim, strokeWidth: 1.4 });
      const rows = [
        ['Deutsch', '2', '1', '2 times', d.c.ink],
        ['Bernstein-Vazirani', 'n', '1', 'n times', d.c.ink],
        ["Simon's", 'about 2^(n/2)', 'about n', 'exponential', d.c.hi],
        ['unstructured search', 'N', 'about sqrt(N)', 'quadratic', d.c.ink],
      ];
      rows.forEach(([name, cl, qu, gap, col], k) => {
        const y = top + k * row + 40;
        d.text(cols[0], y, name, { size: 22, fill: col, anchor: 'start' });
        d.text(cols[1], y, cl, { size: 21, fill: col, anchor: 'start' });
        d.text(cols[2], y, qu, { size: 21, fill: col, anchor: 'start' });
        d.text(cols[3], y, gap, { size: 21, fill: col, anchor: 'start' });
        if (k < rows.length - 1) d.dashed(40, top + (k + 1) * row, 760, top + (k + 1) * row, { strokeWidth: 1 });
      });
      d.rect(30, top + 2 * row + 5, 740, row - 10, { stroke: d.c.hi, strokeWidth: 1.6 });
    },
  },
  {
    id: 'interference-practice-map',
    lesson: 'p07-l10',
    title: 'Phase 7 in ten problems',
    subtitle: 'what each problem in this practice set checks',
    footer: 'lesson p07-l10',
    caption: 'The ten problems follow the phase in order: how amplitudes behave, the first algorithms built on that, and how their speedups are counted.',
    alt: 'A map of the ten practice problems in three groups. How amplitudes behave: problem 1 interference, 2 Mach-Zehnder, 3 phase kickback. The first algorithms: 4 Deutsch, 5 Deutsch-Jozsa, 6 Bernstein-Vazirani, 7 Simon. Keeping score: 8 query complexity, 9 speedup types. Problem 10, connecting the pieces, sits underneath all three groups.',
    draw(d) {
      const xs = [40, 265, 540], ws = [200, 250, 210], top = 150, h = 190;
      const groups = [
        ['how amplitudes behave', ['1  Interference', '2  Mach-Zehnder', '3  Phase kickback']],
        ['the first algorithms', ['4  Deutsch', '5  Deutsch-Jozsa', '6  Bernstein-Vazirani', "7  Simon's problem"]],
        ['keeping score', ['8  Query complexity', '9  Speedup types']],
      ];
      groups.forEach(([head, items], k) => {
        const x = xs[k], w = ws[k];
        d.text(x + w / 2, top - 14, head, { size: 17, fill: d.c.dim });
        d.rect(x, top, w, h, { stroke: d.c.ink });
        d.lines(x + 14, top + 42, items, { size: 18, lead: 40, anchor: 'start' });
        if (k < 2) d.arrow(x + w + 5, top + h / 2, xs[k + 1] - 6, top + h / 2, { stroke: d.c.dim, strokeWidth: 1.6, head: 9 });
      });
      d.rect(40, 366, 710, 54, { stroke: d.c.hi, strokeWidth: 2.2 });
      d.text(395, 401, '10  Connecting the pieces', { size: 21, fill: d.c.hi });
    },
  },
];
