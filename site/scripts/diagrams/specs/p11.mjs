// Phase 11: quantum error correction. See ../build.mjs for how these are drawn and placed.
const dot = (d, x, y, col, size = 14) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });
const qubit = (d, x, y, col, size = 46) => d.circle(x, y, size, { stroke: col, strokeWidth: 2 });

export default [
  {
    id: 'encode-dont-copy',
    lesson: 'p11-l02',
    after: 'What you *can* do',
    title: 'Spread the state, do not copy it',
    subtitle: 'why quantum codes use linked qubits and not three copies',
    footer: 'lesson p11-l02',
    caption: 'Three copies of an unknown qubit are impossible. One state shared by three entangled qubits is allowed, and it is what quantum codes use.',
    alt: 'Two panels. On the left, one qubit with a question mark is turned into three separate copies, and the copies are crossed out: the no-cloning theorem of 1982 forbids copying an unknown state. On the right, one qubit is turned into three qubits joined by lines inside one loop: the state is encoded in three entangled qubits and no single qubit holds a copy.',
    draw(d) {
      d.dashed(400, 118, 400, 432);
      // left: copying
      d.text(205, 140, 'three copies', { size: 22, fill: d.c.no });
      qubit(d, 82, 262, d.c.ink); d.text(82, 270, '?', { size: 24 });
      d.arrow(118, 262, 196, 262, { strokeWidth: 1.8 });
      for (const y of [186, 262, 338]) { qubit(d, 262, y, d.c.dim); d.text(262, y + 8, '?', { size: 24, fill: d.c.dim }); }
      d.line(214, 170, 318, 354, { stroke: d.c.no, strokeWidth: 3 });
      d.line(318, 170, 214, 354, { stroke: d.c.no, strokeWidth: 3 });
      d.lines(205, 398, ['not possible for an unknown state:', 'the no-cloning theorem, 1982'], { size: 15, fill: d.c.no });
      // right: encoding
      d.text(595, 140, 'one state across three', { size: 22, fill: d.c.hi });
      qubit(d, 472, 262, d.c.ink); d.text(472, 270, '?', { size: 24 });
      d.arrow(508, 262, 566, 262, { strokeWidth: 1.8 });
      const P = [[628, 200], [716, 262], [628, 324]];
      d.ellipse(662, 262, 176, 204, { stroke: d.c.dim, strokeWidth: 1.4, strokeLineDash: [5, 7] });
      for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
        const [x1, y1] = P[a], [x2, y2] = P[b], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
        d.line(x1 + ux * 27, y1 + uy * 27, x2 - ux * 27, y2 - uy * 27, { stroke: d.c.hi, strokeWidth: 2.2 });
      }
      for (const [x, y] of P) qubit(d, x, y, d.c.hi);
      d.text(660, 270, '?', { size: 26, fill: d.c.hi });
      d.lines(595, 398, ['encoded in three entangled qubits:', 'no single qubit holds a copy'], { size: 15, fill: d.c.hi });
    },
  },
  {
    id: 'shor-nine-qubit-checks',
    lesson: 'p11-l05',
    after: 'How it works',
    title: 'Nine qubits, eight checks',
    subtitle: "Shor's code, 1995: three blocks of three",
    footer: 'lesson p11-l05',
    caption: 'Six small checks, two inside each block, find a bit-flip. Two big checks compare neighbouring blocks and find a phase-flip.',
    alt: 'Nine qubits drawn as circles in three boxes of three. Inside each box, two small squares sit between neighbouring qubits: these are the six small checks that locate a bit-flip. A large yellow bracket above joins blocks one and two, and another below joins blocks two and three: these are the two big checks that locate a phase-flip. Six plus two makes eight checks.',
    draw(d) {
      const bx = [50, 290, 530], by = 212, bw = 220, bh = 100, cy = by + 62;
      bx.forEach((x, b) => {
        d.rect(x, by, bw, bh, { stroke: d.c.dim, strokeWidth: 1.5 });
        const cs = [x + 40, x + 110, x + 180];
        for (let i = 0; i < 2; i++) {
          d.line(cs[i] + 20, cy, cs[i + 1] - 20, cy, { strokeWidth: 1.5 });
          d.rect(cs[i] + 27, cy - 8, 16, 16, { stroke: d.c.ink, fill: d.c.ink, fillStyle: 'solid', strokeWidth: 1.2 });
        }
        for (const c of cs) qubit(d, c, cy, d.c.ink, 38);
        d.text(x + bw / 2, by + 24, `block ${b + 1}`, { size: 15, fill: d.c.dim });
      });
      // big checks
      const big = (x1, x2, y, dir) => {
        d.poly([[x1, y + dir * 26], [x1, y], [x2, y], [x2, y + dir * 26]], { stroke: d.c.hi, strokeWidth: 2.2 });
        d.rect((x1 + x2) / 2 - 10, y - 10, 20, 20, { stroke: d.c.hi, fill: d.c.hi, fillStyle: 'solid', strokeWidth: 1.2 });
      };
      big(60, 500, 182, 1);
      big(300, 740, 342, -1);
      d.text(280, 164, 'big check: blocks 1 and 2', { size: 16, fill: d.c.hi });
      d.text(520, 372, 'big check: blocks 2 and 3', { size: 16, fill: d.c.hi });
      d.text(40, 128, 'small squares: 6 checks inside the blocks find a bit-flip', { size: 17, anchor: 'start' });
      d.text(40, 412, 'yellow: 2 checks across the blocks find a phase-flip', { size: 17, fill: d.c.hi, anchor: 'start' });
      d.text(40, 438, '6 + 2 = 8 checks, and that covers any error on one qubit', { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
  {
    id: 'syndrome-helper-qubit',
    lesson: 'p11-l06',
    after: 'How to measure a stabilizer',
    title: 'Measure the helper, not the data',
    subtitle: 'how one "do you two match?" check is carried out',
    footer: 'lesson p11-l06',
    caption: 'Each data qubit that is 1 flips the helper once. Reading the helper tells you whether the two data qubits match, and nothing about what they are.',
    alt: 'A circuit with three horizontal wires: data qubit 1, data qubit 2 and a helper qubit that starts at 0. A controlled gate links data qubit 1 to the helper, then another links data qubit 2 to the helper. Only the helper is measured at the end. A reading of 0 means the two data qubits match and a reading of 1 means they differ. The data wires carry on unread.',
    draw(d) {
      const x1 = 215, x2 = 640, y1 = 160, y2 = 236, y3 = 326;
      d.text(x1 - 14, y1 + 6, 'data qubit 1', { size: 18, anchor: 'end' });
      d.text(x1 - 14, y2 + 6, 'data qubit 2', { size: 18, anchor: 'end' });
      d.text(x1 - 14, y3 - 4, 'helper', { size: 18, fill: d.c.hi, anchor: 'end' });
      d.text(x1 - 14, y3 + 16, 'starts at 0', { size: 14, fill: d.c.hi, anchor: 'end' });
      d.arrow(x1, y1, x2, y1, { strokeWidth: 1.8 });
      d.arrow(x1, y2, x2, y2, { strokeWidth: 1.8 });
      d.line(x1, y3, 520, y3, { stroke: d.c.hi, strokeWidth: 2 });
      for (const [x, y] of [[310, y1], [410, y2]]) {
        d.line(x, y, x, y3 + 15, { strokeWidth: 1.8 });
        dot(d, x, y, d.c.ink, 13);
        d.circle(x, y3, 30, { stroke: d.c.ink, strokeWidth: 1.8 });
      }
      d.text(360, y3 + 46, 'flip the helper if the data qubit is 1', { size: 15, fill: d.c.dim });
      // meter
      d.rect(520, y3 - 26, 62, 52, { stroke: d.c.hi, strokeWidth: 2 });
      d.arc(551, y3 + 14, 40, 40, Math.PI, 2 * Math.PI, { stroke: d.c.hi, strokeWidth: 1.6 });
      d.line(551, y3 + 12, 566, y3 - 14, { stroke: d.c.hi, strokeWidth: 1.6 });
      d.text(551, y3 - 36, 'measure', { size: 15, fill: d.c.hi });
      d.text(598, y3 - 4, '0: they match', { size: 18, fill: d.c.hi, anchor: 'start' });
      d.text(598, y3 + 22, '1: they differ', { size: 18, fill: d.c.no, anchor: 'start' });
      d.lines(656, y1 + 34, ['data is', 'never read'], { size: 17, fill: d.c.dim, anchor: 'start' });
      d.text(400, 426, 'two flips or no flips leave the helper at 0, so matching pairs always read 0', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'eth-vs-threshold',
    lesson: 'p11-l10',
    title: 'ETH 2022: just above the threshold',
    subtitle: 'two-qubit gate error on a line, further left is better',
    footer: 'lesson p11-l10 · Krinner et al., Nature 2022',
    caption: 'The ETH Zurich chip ran the full error-correction cycle with gates at about 1.5% error, just above the threshold. Willow got under it two years later.',
    alt: 'A number line of two-qubit gate error from 0 to 1.5 percent. A shaded band between 0.5 and 1 percent is labelled threshold. ETH Zurich in 2022 sits at 1.5 percent error, which is 98.5 percent fidelity, to the right of the band, with a logical error of about 3 percent per cycle. Google Willow in 2024, with 99.67 percent fidelity, sits to the left of the band, below threshold.',
    draw(d) {
      const X = (e) => 110 + e * 300, y = 272;
      d.rect(X(0.5), y - 34, X(1) - X(0.5), 68, { stroke: d.c.dim, strokeWidth: 1.4, fill: d.c.dim, hachureGap: 9 });
      d.arrow(X(0), y, X(1.9), y, { stroke: d.c.ink, strokeWidth: 1.8 });
      for (const [e, lab] of [[0, '0%'], [0.5, '0.5%'], [1, '1%'], [1.5, '1.5%']]) {
        d.line(X(e), y - 6, X(e), y + 6, { strokeWidth: 1.4 });
        d.text(X(e), y + 58, lab, { size: 16, fill: d.c.dim });
      }
      d.text(X(1.9), y + 58, 'error', { size: 16, fill: d.c.dim, anchor: 'end' });
      d.lines(X(0.75), 198, ['threshold', 'about 0.5% to 1%'], { size: 17, lead: 22 });
      // ETH
      dot(d, X(1.5), y, d.c.no, 20);
      d.lines(X(1.5), 176, ['ETH Zurich, 2022', '98.5% fidelity = 1.5% error'], { size: 18, fill: d.c.no, lead: 24 });
      d.lines(X(1.5), 366, ['logical error about 3% per cycle,', 'tracked for up to 16 cycles'], { size: 15, fill: d.c.dim });
      // Willow
      dot(d, X(0.33), y, d.c.hi, 20);
      d.lines(X(0.33) + 20, 366, ['Google Willow, 2024', '99.67% fidelity: below threshold'], { size: 16, fill: d.c.hi, lead: 22 });
      d.arrow(330, 132, 120, 132, { stroke: d.c.dim, strokeWidth: 1.4, head: 10 });
      d.text(225, 122, 'fewer errors', { size: 15, fill: d.c.dim });
      d.text(400, 434, 'the ETH chip: 17 qubits, 9 data and 8 helpers', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'phase11-practice-path',
    lesson: 'p11-l12',
    title: 'The road through Phase 11',
    subtitle: 'ten problems, in the order the ideas were built',
    footer: 'lesson p11-l12',
    caption: 'Each stop is one problem in the practice set, from the classical repeat-and-vote trick to the Willow result.',
    alt: 'A winding path with ten numbered stops, one for each practice problem: 1 repeat and vote, 2 no copying, 3 spread over three qubits, 4 read the syndrome, 5 the nine-qubit code, 6 stabilisers, 7 logical qubits, 8 code distance, 9 the threshold, 10 Willow.',
    draw(d) {
      const xs = [90, 245, 400, 555, 710], ya = 168, yb = 322;
      const stops = [['repeat', 'and vote'], ['no', 'copying'], ['spread over', 'three qubits'], ['read the', 'syndrome'], ["Shor's nine", 'qubits'], ['stabilisers', ''], ['logical', 'qubits'], ['code', 'distance'], ['the', 'threshold'], ['Willow', '']];
      const pos = (i) => (i < 5 ? [xs[i], ya] : [xs[9 - i], yb]);
      for (let i = 0; i < 9; i++) {
        const [x1, y1] = pos(i), [x2, y2] = pos(i + 1);
        if (i === 4) {
          d.curve([[x1 + 28, y1 + 6], [768, 205], [768, 285], [x2 + 34, y2 - 8]], { stroke: d.c.dim, strokeWidth: 1.6 });
          d.arrow(x2 + 44, y2 - 14, x2 + 32, y2 - 6, { stroke: d.c.dim, strokeWidth: 1.6, head: 10 });
        } else {
          const s = Math.sign(x2 - x1);
          d.arrow(x1 + s * 32, y1, x2 - s * 34, y2, { stroke: d.c.dim, strokeWidth: 1.6, head: 10 });
        }
      }
      stops.forEach(([a, b], i) => {
        const [x, y] = pos(i), last = i === 9, col = last ? d.c.hi : d.c.ink;
        d.circle(x, y, 52, { stroke: col, strokeWidth: 2 });
        d.text(x, y + 8, String(i + 1), { size: 24, fill: col });
        d.text(x, y + 52, a, { size: 16, fill: col });
        if (b) d.text(x, y + 72, b, { size: 16, fill: col });
      });
      d.text(40, 432, 'the number in each circle is the problem number', { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
];
