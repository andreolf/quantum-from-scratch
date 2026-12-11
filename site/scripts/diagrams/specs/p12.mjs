// Phase 12: hardware. See ../build.mjs for how these are drawn and placed.
const dot = (d, x, y, col, size = 14) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

export default [
  {
    id: 'coherence-ratio-gates',
    lesson: 'p12-l01',
    after: '3. Long coherence times',
    title: 'How many gates fit before it forgets',
    subtitle: 'memory time divided by the time one gate takes, 2024 figures',
    footer: 'lesson p12-l01',
    caption: 'A superconducting chip is fast but forgets quickly. An ion is slow but remembers for a second. Both end up within reach of the roughly 10,000 gates a useful circuit needs.',
    alt: 'Two horizontal bars drawn to scale. The superconducting bar reaches about 3,500 gates: the qubit remembers for 70 microseconds and a gate takes 20 nanoseconds. The trapped-ion bar reaches about 10,000 gates: the qubit remembers for 1 second and a gate takes 100 microseconds. A dashed line marks the target of roughly 10,000 gates, which the ion bar just reaches.',
    draw(d) {
      const x0 = 60, full = 620, xT = x0 + full;
      d.dashed(xT, 138, xT, 372, { stroke: d.c.hi });
      d.text(xT + 30, 126, 'needed: roughly 10,000 gates', { size: 16, fill: d.c.hi, anchor: 'end' });
      // superconducting
      d.text(x0, 160, 'superconducting chip', { size: 20, anchor: 'start' });
      d.rect(x0, 172, full * 0.35, 44, { stroke: d.c.no, fill: d.c.no });
      d.text(x0 + full * 0.35 + 16, 202, 'about 3,500 gates', { size: 21, fill: d.c.no, anchor: 'start' });
      d.text(x0, 240, 'remembers 70 microseconds, one gate takes 20 nanoseconds', { size: 14, fill: d.c.dim, anchor: 'start' });
      // trapped ion
      d.text(x0, 292, 'trapped ion', { size: 20, anchor: 'start' });
      d.text(xT - 14, 292, 'about 10,000 gates', { size: 21, anchor: 'end' });
      d.rect(x0, 304, full, 44, { stroke: d.c.ink, fill: d.c.ink });
      d.text(x0, 372, 'remembers 1 second, one gate takes 100 microseconds', { size: 14, fill: d.c.dim, anchor: 'start' });
      d.text(400, 424, 'fast with a short memory, or slow with a long one', { size: 17, fill: d.c.dim });
    },
  },
  {
    id: 'transmon-uneven-ladder',
    lesson: 'p12-l02',
    after: 'How they work',
    title: "A transmon's energy steps are uneven",
    subtitle: 'so a microwave pulse can pick out the first step only',
    footer: 'lesson p12-l02',
    caption: 'In a plain circuit every step is the same size, so one pulse would climb them all. The junction makes the second step about 300 MHz smaller, and the pulse tuned to the first step misses it.',
    alt: 'Two energy ladders side by side. On the left, a plain circuit has equally spaced levels, so a single pulse climbs every step. On the right, a transmon has a first step of about 5 gigahertz between levels 0 and 1, which is the qubit, and a second step about 300 megahertz smaller, so the same pulse does not lift the qubit from level 1 to level 2. The gaps are not drawn to scale.',
    draw(d) {
      // plain circuit
      const lx = 50, lw = 150;
      d.text(lx + lw / 2, 132, 'plain circuit', { size: 19, fill: d.c.dim });
      const eq = [380, 310, 240, 170];
      for (const y of eq) d.line(lx, y, lx + lw, y, { stroke: d.c.dim, strokeWidth: 2 });
      for (let k = 0; k < 3; k++) d.arrow(lx + lw / 2, eq[k] - 6, lx + lw / 2, eq[k + 1] + 6, { stroke: d.c.no, strokeWidth: 1.8, head: 9 });
      d.lines(lx + lw / 2, 412, ['equal steps: one', 'pulse climbs them all'], { size: 15, fill: d.c.no });
      // transmon
      const tx = 330, tw = 170;
      d.text(tx + tw / 2, 132, 'transmon', { size: 19 });
      const lv = [380, 292, 220, 164];
      d.rect(tx, lv[1], tw, lv[0] - lv[1], { stroke: 'none', fill: d.c.hi, hachureGap: 9, fillWeight: 0.8 });
      lv.forEach((y, k) => {
        d.line(tx, y, tx + tw, y, { stroke: k < 2 ? d.c.hi : d.c.ink, strokeWidth: k < 2 ? 2.6 : 2 });
        d.text(tx - 14, y + 7, String(k), { size: 20, fill: k < 2 ? d.c.hi : d.c.ink, anchor: 'end' });
      });
      const bx = tx + tw + 18;
      d.arrow(bx, lv[0] - 4, bx, lv[1] + 4, { stroke: d.c.hi, strokeWidth: 2, head: 9 });
      d.arrow(bx, lv[1] + 4, bx, lv[0] - 4, { stroke: d.c.hi, strokeWidth: 2, head: 9 });
      d.lines(bx + 16, 328, ['about 5 GHz:', 'this step is the qubit'], { size: 17, fill: d.c.hi, anchor: 'start' });
      d.arrow(bx, lv[1] - 4, bx, lv[2] + 4, { stroke: d.c.no, strokeWidth: 2, head: 9 });
      d.arrow(bx, lv[2] + 4, bx, lv[1] - 4, { stroke: d.c.no, strokeWidth: 2, head: 9 });
      d.lines(bx + 16, 250, ['about 300 MHz smaller:', 'the same pulse misses it'], { size: 17, fill: d.c.no, anchor: 'start' });
      d.text(tx + tw / 2, 418, 'gaps not to scale', { size: 14, fill: d.c.dim });
    },
  },
  {
    id: 'fridge-cooling-power',
    lesson: 'p12-l03',
    after: 'Wiring and attenuation',
    title: 'The coldest stage is also the weakest',
    subtitle: 'how much heat each stage can carry away (bars not to scale)',
    footer: 'lesson p12-l03 · Bluefors LD400 figures',
    caption: 'The 4 K stage can remove about 1.5 watts, the mixing chamber only millionths of a watt. That is why attenuators are spread over the stages and the warm amplifier sits at 4 K.',
    alt: 'Three bars getting much shorter from top to bottom. The 4 kelvin stage can remove about 1.5 watts of heat. The still, at 600 to 900 millikelvin, removes tens of milliwatts. The mixing chamber at 20 millikelvin, where the qubit chip sits, removes just over 14 microwatts. A note says an amplifier gives off several milliwatts, which is fine at 4 kelvin and far too much at 20 millikelvin. The bars are not to scale.',
    draw(d) {
      const bx = 280;
      const rows = [
        [132, '4 K stage', '', 300, 'about 1.5 watts', d.c.ink],
        [217, 'still', '600 to 900 mK', 90, 'tens of milliwatts', d.c.ink],
        [302, 'mixing chamber', '20 mK, the chip is here', 12, 'just over 14 microwatts', d.c.hi],
      ];
      for (const [y, name, sub, w, val, col] of rows) {
        d.text(bx - 20, y + (sub ? 20 : 30), name, { size: 20, fill: col, anchor: 'end' });
        if (sub) d.text(bx - 20, y + 42, sub, { size: 14, fill: d.c.dim, anchor: 'end' });
        d.rect(bx, y, w, 44, { stroke: col, fill: col, ...(w < 20 ? { fillStyle: 'solid' } : {}) });
        d.text(bx + w + 18, y + 30, val, { size: 20, fill: col, anchor: 'start' });
      }
      d.lines(400, 398, ['an amplifier gives off several milliwatts:', 'fine at 4 K, far too much at 20 mK'], { size: 17, fill: d.c.no, lead: 26 });
    },
  },
  {
    id: 'eth-qudev-timeline',
    lesson: 'p12-l05',
    title: 'Methods from the Wallraff lab',
    subtitle: 'superconducting qubit techniques, 2004 to 2022',
    footer: 'lesson p12-l05',
    caption: 'The readout method came first, at Yale. At ETH the lab added one-line readout of many qubits and fast reset, then used them to detect and finally correct errors on a running chip.',
    alt: 'A timeline from 2004 to 2022. In 2004, at Yale, strong coupling and gentle readout of a superconducting qubit through a resonator. In 2006 Andreas Wallraff brings the approach to ETH Zurich. In 2018, many qubits read down one line, and a reset in under 500 nanoseconds. In 2020, repeated error detection in a distance-2 surface code. In 2022, repeated error correction in a distance-3 surface code.',
    draw(d) {
      const y0 = 292, X = (yr) => 70 + (yr - 2004) * 36;
      d.arrow(50, y0, 760, y0, { stroke: d.c.dim, strokeWidth: 1.6 });
      d.line(X(2006), y0 + 5, X(2022), y0 + 5, { stroke: d.c.ink, strokeWidth: 2.4 });
      d.text((X(2006) + X(2018)) / 2 + 10, y0 - 14, 'at ETH Zurich from 2006', { size: 15, fill: d.c.dim });
      const ev = (yr, col) => { dot(d, X(yr), y0, col); };
      // 2004, above
      d.dashed(X(2004), y0 - 10, X(2004), 218); ev(2004, d.c.ink);
      d.text(56, 164, '2004', { size: 22, anchor: 'start' });
      d.lines(56, 188, ['qubit coupled to a resonator', 'and read out gently (at Yale)'], { size: 15, anchor: 'start', lead: 20 });
      // 2006, below
      d.dashed(X(2006), y0 + 12, X(2006), 334); ev(2006, d.c.ink);
      d.text(X(2006) - 14, 358, '2006', { size: 22, anchor: 'start' });
      d.text(X(2006) - 14, 382, 'Wallraff brings it to ETH', { size: 15, anchor: 'start' });
      // 2018, above
      d.dashed(X(2018), y0 - 10, X(2018), 218); ev(2018, d.c.ink);
      d.text(X(2018) + 14, 164, '2018', { size: 22, anchor: 'end' });
      d.lines(X(2018) + 14, 188, ['many qubits read down one line', 'reset in under 500 ns'], { size: 15, anchor: 'end', lead: 20 });
      // 2020, below
      d.dashed(X(2020), y0 + 12, X(2020), 334); ev(2020, d.c.ink);
      d.text(X(2020) + 14, 358, '2020', { size: 22, anchor: 'end' });
      d.lines(X(2020) + 14, 382, ['errors detected,', 'distance-2 code'], { size: 15, anchor: 'end', lead: 20 });
      // 2022, above right
      d.dashed(X(2022), y0 - 10, X(2022), 252); ev(2022, d.c.hi);
      d.text(X(2022) + 40, 204, '2022', { size: 22, fill: d.c.hi, anchor: 'end' });
      d.lines(X(2022) + 40, 226, ['errors corrected,', 'distance-3 code'], { size: 15, fill: d.c.hi, anchor: 'end', lead: 20 });
    },
  },
  {
    id: 'ion-chain-all-to-all',
    lesson: 'p12-l06',
    after: 'All-to-all connectivity',
    title: 'Any ion can pair with any other',
    subtitle: 'the whole row shares one wobble, so no pair is out of reach',
    footer: 'lesson p12-l06',
    caption: 'Ions in one chain share their motion, so a gate can link any two of them directly. On a chip with fixed wiring only neighbours are connected.',
    alt: 'Top: a row of five trapped ions about 5 micrometres apart, with arcs joining every possible pair, and the arc between the two end ions highlighted. Bottom: five qubits on a chip with fixed wiring, where lines join only next-door neighbours, so far-apart pairs need extra swap steps.',
    draw(d) {
      const xs = [90, 200, 310, 420, 530], yi = 250, yc = 372;
      for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
        const far = i === 0 && j === 4;
        if (far) continue;
        const h = 30 * (j - i), m = (xs[i] + xs[j]) / 2;
        d.curve([[xs[i], yi - 12], [m - (xs[j] - xs[i]) * 0.25, yi - 12 - h * 0.78], [m, yi - 12 - h], [m + (xs[j] - xs[i]) * 0.25, yi - 12 - h * 0.78], [xs[j], yi - 12]], { stroke: d.c.dim, strokeWidth: 1.2 });
      }
      { const h = 122, m = 310, w = 440;
        d.curve([[xs[0], yi - 12], [m - w * 0.25, yi - 12 - h * 0.78], [m, yi - 12 - h], [m + w * 0.25, yi - 12 - h * 0.78], [xs[4], yi - 12]], { stroke: d.c.hi, strokeWidth: 2.4 }); }
      for (const x of xs) dot(d, x, yi, d.c.ink, 20);
      d.line(xs[0], yi + 22, xs[1], yi + 22, { stroke: d.c.dim, strokeWidth: 1.2 });
      d.line(xs[0], yi + 16, xs[0], yi + 28, { stroke: d.c.dim, strokeWidth: 1.2 });
      d.line(xs[1], yi + 16, xs[1], yi + 28, { stroke: d.c.dim, strokeWidth: 1.2 });
      d.text(xs[1] + 14, yi + 28, 'about 5 micrometres apart', { size: 14, fill: d.c.dim, anchor: 'start' });
      d.lines(672, 190, ['trapped ions:', 'any two can be', 'linked directly'], { size: 18, fill: d.c.hi, lead: 25 });
      // chip
      for (let k = 0; k < 4; k++) d.line(xs[k] + 16, yc, xs[k + 1] - 16, yc, { stroke: d.c.ink, strokeWidth: 2 });
      for (const x of xs) d.rect(x - 15, yc - 15, 30, 30, { stroke: d.c.ink });
      d.lines(672, 352, ['fixed wiring:', 'only neighbours', 'are linked'], { size: 18, lead: 25 });
      d.text(310, 428, 'far-apart pairs need extra swap steps', { size: 16, fill: d.c.no });
    },
  },
  {
    id: 'ion-scaling-two-routes',
    lesson: 'p12-l07',
    title: 'Two ways past fifty ions',
    subtitle: 'one long row gets crowded, so the ions have to be spread out',
    footer: 'lesson p12-l07',
    caption: 'One route shuttles ions between small trap zones. The ETH route is a trap that uses a magnet, so ions can be moved freely across a flat grid.',
    alt: 'On the left, a single trap holding one long crowded row of ions, labelled crowded past about 50 ions. Two arrows lead to two alternatives. Top: several small trap zones with ions shuttled between them, an idea from NIST in 2002 that was first run as a full computer by Honeywell, now Quantinuum. Bottom: the ETH route, a Penning micro-trap from 2024 where a strong magnet replaces the radio-frequency field so ions can move in two dimensions, with the spin-off ZuriQ.',
    draw(d) {
      // the crowded row
      d.text(125, 232, 'one trap, one row', { size: 17 });
      d.rect(36, 246, 178, 44, { stroke: d.c.dim });
      for (let k = 0; k < 15; k++) dot(d, 48 + k * 11, 268, d.c.no, 8);
      d.lines(125, 316, ['crowded past', 'about 50 ions'], { size: 16, fill: d.c.no, lead: 21 });
      d.arrow(226, 252, 290, 196, { stroke: d.c.dim, strokeWidth: 1.6 });
      d.arrow(226, 286, 290, 338, { stroke: d.c.dim, strokeWidth: 1.6 });
      // QCCD
      const zx = [310, 440, 570];
      d.text(310, 134, 'shuttle ions between small zones', { size: 19, anchor: 'start' });
      d.line(zx[0] + 90, 174, zx[1], 174, { stroke: d.c.dim, strokeWidth: 1.4 });
      d.line(zx[1] + 90, 174, zx[2], 174, { stroke: d.c.dim, strokeWidth: 1.4 });
      for (const x of zx) d.rect(x, 152, 90, 44, { stroke: d.c.ink });
      for (const [x, n] of [[zx[0], 4], [zx[1], 3], [zx[2], 3]]) for (let k = 0; k < n; k++) dot(d, x + 16 + k * 19, 174, d.c.ink, 10);
      dot(d, 540, 174, d.c.ink, 10);
      d.arrow(536, 162, 556, 162, { stroke: d.c.ink, strokeWidth: 1.4, head: 6 });
      d.lines(310, 222, ['idea from NIST in 2002, first run as a', 'full computer by Honeywell (now Quantinuum)'], { size: 14, fill: d.c.dim, anchor: 'start', lead: 19 });
      // Penning micro-trap
      d.text(310, 300, "ETH's route: the Penning micro-trap", { size: 19, fill: d.c.hi, anchor: 'start' });
      const full = new Set(['0,0', '2,0', '1,1', '3,1', '0,2', '3,2']);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        const x = 326 + c * 46, y = 330 + r * 36;
        d.circle(x, y, 22, { stroke: d.c.dim, strokeWidth: 1.1 });
        if (full.has(`${c},${r}`)) dot(d, x, y, d.c.hi, 10);
      }
      d.arrow(382, 366, 406, 366, { stroke: d.c.hi, strokeWidth: 1.6, head: 7 });
      d.arrow(418, 378, 418, 392, { stroke: d.c.hi, strokeWidth: 1.6, head: 7 });
      d.lines(520, 336, ['a strong magnet replaces', 'the radio-frequency field,', 'so ions can move in 2D'], { size: 15, anchor: 'start', lead: 21 });
      d.text(520, 414, '2024, spin-off: ZuriQ', { size: 14, fill: d.c.dim, anchor: 'start' });
    },
  },
  {
    id: 'photon-loss-curve',
    lesson: 'p12-l08',
    after: 'Why photonics is different',
    title: 'One per cent loss, again and again',
    subtitle: 'share of photons still there after each optical part',
    footer: 'lesson p12-l08',
    caption: 'If every mirror, splitter and fibre loses 1% of the light, about 40% of the photons are gone after 50 parts and half after 70.',
    alt: 'A falling curve of the share of photons that survive against the number of optical parts they pass, when each part loses 1 per cent. It starts at 100 per cent, is down by about 40 per cent after 50 parts, and reaches one half after 70 parts.',
    draw(d) {
      const x0 = 120, y0 = 384, sx = 7.2, sy = 2.5;
      const P = (n) => [x0 + n * sx, y0 - 100 * Math.pow(0.99, n) * sy];
      d.arrow(x0, y0, x0 + 86 * sx, y0, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.arrow(x0, y0, x0, y0 - 100 * sy - 22, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.text(x0 - 12, y0 - 100 * sy + 6, '100%', { size: 15, fill: d.c.dim, anchor: 'end' });
      d.text(x0 - 12, y0 - 50 * sy + 6, '50%', { size: 15, fill: d.c.hi, anchor: 'end' });
      d.text(x0 - 12, y0 + 6, '0%', { size: 15, fill: d.c.dim, anchor: 'end' });
      d.dashed(x0, y0 - 50 * sy, P(70)[0], y0 - 50 * sy, { stroke: d.c.hi });
      for (const n of [50, 70]) { d.line(P(n)[0], y0 - 5, P(n)[0], y0 + 5, { stroke: d.c.dim, strokeWidth: 1.2 }); d.text(P(n)[0], y0 + 24, String(n), { size: 16, fill: n === 70 ? d.c.hi : d.c.ink }); }
      d.text(x0, y0 + 24, '0', { size: 16, fill: d.c.dim });
      d.text(x0 + 43 * sx, y0 + 50, 'optical parts passed (mirrors, splitters, fibre)', { size: 15, fill: d.c.dim });
      const pts = []; for (let n = 0; n <= 80; n += 5) pts.push(P(n));
      d.curve(pts, { stroke: d.c.ink, strokeWidth: 2.4 });
      dot(d, ...P(50), d.c.no); dot(d, ...P(70), d.c.hi);
      d.lines(P(50)[0] + 4, P(50)[1] - 44, ['after 50 parts:', 'about 40% gone'], { size: 17, fill: d.c.no, anchor: 'start', lead: 22 });
      d.lines(P(70)[0] + 4, P(70)[1] + 40, ['after 70 parts:', 'half gone'], { size: 17, fill: d.c.hi, anchor: 'start', lead: 22 });
    },
  },
  {
    id: 'rydberg-blockade-two-atoms',
    lesson: 'p12-l09',
    after: 'Two-qubit gates',
    title: 'A swollen atom blocks its neighbour',
    subtitle: 'the Rydberg blockade, which makes a two-qubit gate possible',
    footer: 'lesson p12-l09',
    caption: 'What the laser does to atom 2 depends on the state of atom 1. That "it depends" is what a two-qubit gate needs.',
    alt: 'Two rows, each with two atoms and a laser aimed at atom 2. In the top row atom 1 is resting, and the laser swells atom 2 into a giant Rydberg state. In the bottom row atom 1 is already swollen, the two atoms interact strongly, and the laser cannot excite atom 2, which stays small. A note says a swollen Rydberg atom is about 1 micrometre across.',
    draw(d) {
      const x1 = 290, x2 = 490, ya = 200, yb = 348, R = 88;
      d.text(x1, 134, 'atom 1', { size: 16, fill: d.c.dim });
      d.text(x2, 134, 'atom 2', { size: 16, fill: d.c.dim });
      // row 1
      d.lines(40, ya - 4, ['if atom 1', 'is resting'], { size: 18, anchor: 'start', lead: 24 });
      dot(d, x1, ya, d.c.ink, 16);
      d.circle(x2, ya, R, { stroke: d.c.hi, fill: d.c.hi, hachureGap: 8, fillWeight: 0.8 });
      dot(d, x2, ya, d.c.hi, 16);
      d.arrow(610, 126, 538, 170, { stroke: d.c.hi, strokeWidth: 2.2 });
      d.text(622, 128, 'laser', { size: 16, fill: d.c.hi, anchor: 'start' });
      d.lines(566, ya + 8, ['atom 2 swells', 'into a giant'], { size: 18, fill: d.c.hi, anchor: 'start', lead: 24 });
      d.dashed(40, 268, 760, 268, { strokeWidth: 1 });
      // row 2
      d.lines(40, yb - 4, ['if atom 1 is', 'already swollen'], { size: 18, anchor: 'start', lead: 24 });
      d.circle(x1, yb, R, { stroke: d.c.ink, fill: d.c.ink, hachureGap: 8, fillWeight: 0.8 });
      dot(d, x1, yb, d.c.ink, 16);
      dot(d, x2, yb, d.c.no, 16);
      d.dashed(x1 + R / 2 + 8, yb, x2 - 16, yb, { stroke: d.c.no });
      d.text((x1 + R / 2 + x2) / 2, yb + 24, 'strong interaction', { size: 14, fill: d.c.no });
      d.arrow(632, 288, 516, 338, { stroke: d.c.hi, strokeWidth: 2.2 });
      d.line(586, 300, 566, 324, { stroke: d.c.no, strokeWidth: 3 });
      d.line(565, 301, 587, 323, { stroke: d.c.no, strokeWidth: 3 });
      d.lines(580, yb + 14, ['blocked: atom 2', 'stays small'], { size: 18, fill: d.c.no, anchor: 'start', lead: 24 });
      d.text(400, 432, 'swollen = a Rydberg state, about 1 micrometre across', { size: 14, fill: d.c.dim });
    },
  },
  {
    id: 'alt-qubits-progress',
    lesson: 'p12-l10',
    title: 'How far the other designs have got',
    subtitle: 'four alternatives to the main platforms',
    footer: 'lesson p12-l10',
    caption: 'Spin qubits lead this group with about a dozen qubits on one chip. A topological qubit has not yet been shown in work that other scientists accept.',
    alt: 'Four rows. Spin qubits in silicon, one electron in a tiny dot made in chip factories: about a dozen qubits on the largest chips, shown as twelve circles. Fluxonium, a superconducting cousin of the transmon: only few-qubit devices so far, shown as three circles. NV centres in diamond, a defect in the crystal: used as sensors and hard to link up, shown as a diamond. Topological Majorana qubits, protected from noise by design: no qubit shown yet and the evidence is contested, shown as an empty dashed circle.',
    draw(d) {
      const ys = [146, 226, 306, 386], mx = 430;
      const row = (y, name, desc, status, col) => {
        d.text(40, y, name, { size: 20, anchor: 'start', fill: col });
        d.text(40, y + 23, desc, { size: 14, fill: d.c.dim, anchor: 'start' });
        d.text(mx, y + 23, status, { size: 16, fill: col, anchor: 'start' });
      };
      row(ys[0], 'spin qubits in silicon', 'one electron in a tiny dot, from a chip factory', 'about a dozen qubits on one chip', d.c.hi);
      for (let k = 0; k < 12; k++) dot(d, mx + 8 + k * 21, ys[0] - 8, d.c.hi, 13);
      row(ys[1], 'fluxonium', 'a superconducting cousin of the transmon', 'only few-qubit devices so far', d.c.ink);
      for (let k = 0; k < 3; k++) dot(d, mx + 8 + k * 21, ys[1] - 8, d.c.ink, 13);
      row(ys[2], 'NV centres in diamond', 'a defect in the crystal lattice', 'used as sensors, hard to link up', d.c.ink);
      d.polygon([[mx + 2, ys[2] - 12], [mx + 9, ys[2] - 19], [mx + 27, ys[2] - 19], [mx + 34, ys[2] - 12], [mx + 18, ys[2] + 4]], { stroke: d.c.ink, strokeWidth: 1.6 });
      row(ys[3], 'topological (Majorana)', 'would be protected from noise by design', 'no qubit shown yet, evidence contested', d.c.no);
      d.circle(mx + 10, ys[3] - 8, 16, { stroke: d.c.no, strokeWidth: 1.4, strokeLineDash: [3, 4] });
      for (const y of ys.slice(0, 3)) d.dashed(40, y + 44, 760, y + 44, { strokeWidth: 0.9 });
    },
  },
  {
    id: 'swiss-quantum-map',
    lesson: 'p12-l12',
    title: 'Who does what in Swiss quantum',
    subtitle: 'a rough map, not to scale',
    footer: 'lesson p12-l12',
    caption: 'ETH and IBM Research sit about 10 km apart in the Zurich area. Basel, Lausanne, Geneva and St. Gallen each add a speciality of their own.',
    alt: 'A rough outline of Switzerland with five places marked. Zurich area: ETH Zurich and IBM Research, about 10 kilometres apart, plus Zurich Instruments, an ETH spin-off. Basel: the university works on spin qubits and NV sensing. Lausanne: EPFL, quantum photonics. Geneva: ID Quantique, quantum key distribution. St. Gallen: Terra Quantum, quantum algorithms.',
    draw(d) {
      d.polygon([[78, 398], [118, 340], [150, 292], [296, 168], [380, 160], [452, 146], [520, 166], [612, 166], [664, 190], [684, 240], [738, 276], [722, 334], [650, 334], [566, 418], [524, 428], [500, 366], [400, 402], [300, 420], [222, 400], [172, 382], [112, 418]], { stroke: d.c.dim, strokeWidth: 1.5 });
      // Zurich
      dot(d, 470, 208, d.c.hi, 16);
      d.text(488, 200, 'Zurich area', { size: 20, fill: d.c.hi, anchor: 'start' });
      d.lines(468, 244, ['ETH Zurich + IBM Research,', 'about 10 km apart', 'Zurich Instruments (ETH spin-off)'], { size: 15, lead: 21 });
      // Basel
      dot(d, 300, 186, d.c.ink, 12);
      d.lines(262, 128, ['University of Basel:', 'spin qubits, NV sensing'], { size: 15, anchor: 'end', lead: 20 });
      d.dashed(256, 152, 292, 178, { strokeWidth: 1 });
      // St. Gallen
      dot(d, 628, 196, d.c.ink, 12);
      d.text(770, 128, 'St. Gallen: Terra Quantum,', { size: 15, anchor: 'end' });
      d.text(770, 148, 'quantum algorithms', { size: 15, anchor: 'end' });
      d.dashed(690, 156, 636, 188, { strokeWidth: 1 });
      // Lausanne
      dot(d, 180, 346, d.c.ink, 12);
      d.lines(198, 340, ['Lausanne: EPFL,', 'quantum photonics'], { size: 15, anchor: 'start', lead: 20 });
      // Geneva
      dot(d, 92, 392, d.c.ink, 12);
      d.text(40, 444, 'Geneva: ID Quantique, quantum key distribution', { size: 15, anchor: 'start' });
      d.dashed(88, 402, 80, 428, { strokeWidth: 1 });
    },
  },
  {
    id: 'hardware-phase-map',
    lesson: 'p12-l14',
    title: 'Phase 12 on one page',
    subtitle: 'what the ten practice problems cover',
    footer: 'lesson p12-l14',
    caption: 'One checklist, five ways of meeting it, and two habits: compare platforms on the same measures, and ask for the error rate behind any qubit count.',
    alt: 'A map of the hardware phase. At the top, the checklist every machine must meet: qubits, reset, time, gates, readout. Below it five platforms: transmons, cold circuits with the fastest gates, which need a fridge and control electronics; trapped ions, most accurate with slow gates; neutral atoms, held by lasers and rearrangeable; photons, which rarely go wrong but whose gates are hard; and spin qubits, made in chip factories. At the bottom: compare them, nobody has won yet, and for roadmaps ask for the error rate.',
    draw(d) {
      d.rect(170, 112, 460, 42, { stroke: d.c.ink });
      d.text(400, 139, 'the checklist: qubits, reset, time, gates, readout', { size: 16 });
      const bw = 142, xs = [36, 181, 326, 471, 616], by = 196, bh = 92;
      const boxes = [
        ['transmons', 'cold circuits,', 'fastest gates'],
        ['trapped ions', 'most accurate,', 'slow gates'],
        ['neutral atoms', 'held by lasers,', 'rearrangeable'],
        ['photons', 'rarely go wrong,', 'gates are hard'],
        ['spin qubits', 'made in chip', 'factories'],
      ];
      boxes.forEach(([name, a, b], k) => {
        const x = xs[k], m = x + bw / 2;
        d.line(400 + (k - 2) * 60, 156, m, by - 4, { stroke: d.c.dim, strokeWidth: 1.2 });
        d.rect(x, by, bw, bh, { stroke: d.c.ink });
        d.text(m, by + 28, name, { size: 17 });
        d.text(m, by + 54, a, { size: 14, fill: d.c.dim });
        d.text(m, by + 74, b, { size: 14, fill: d.c.dim });
        d.line(m, k === 0 ? 338 : by + bh + 4, m, 352, { stroke: d.c.dim, strokeWidth: 1.2 });
      });
      d.lines(xs[0] + bw / 2, 310, ['needs a fridge and', 'control electronics'], { size: 14, fill: d.c.dim, lead: 19 });
      d.line(xs[0] + bw / 2, 352, xs[4] + bw / 2, 352, { stroke: d.c.dim, strokeWidth: 1.2 });
      d.arrow(300, 352, 300, 372, { stroke: d.c.dim, strokeWidth: 1.5, head: 8 });
      d.rect(196, 376, 208, 56, { stroke: d.c.ink });
      d.lines(300, 400, ['compare them:', 'nobody has won yet'], { size: 15, lead: 20 });
      d.arrow(410, 404, 456, 404, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.rect(464, 376, 250, 56, { stroke: d.c.hi });
      d.lines(589, 400, ['reading a roadmap:', 'ask for the error rate'], { size: 15, fill: d.c.hi, lead: 20 });
    },
  },
];
