// Phase 9: the quantum Fourier transform and Shor's algorithm.
const TAU = Math.PI * 2;
const dot = (d, x, y, col, size = 12) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

export default [
  {
    id: 'period-sine-five-steps',
    lesson: 'p09-l01',
    after: 'Classical period finding',
    title: 'The period is the length of one repeat',
    subtitle: 'a wave that comes back to the same value every 5 steps',
    footer: 'lesson p09-l01',
    caption: 'This wave repeats every 5 steps, so its period is 5. Finding a period by checking value after value takes about as many checks as the period is long.',
    alt: 'A sine wave drawn over 15 steps, with a dot at each whole step. It completes three identical cycles. A bracket under the first cycle is labelled period r = 5 steps, and the dots at steps 1, 6 and 11 are highlighted and joined by a dashed line to show they have the same value. A note says that checking by hand takes about r checks, which is hopeless when r is near 2 to the power 512.',
    draw(d) {
      const x0 = 70, u = 44, cy = 215, amp = 62;
      const X = (x) => x0 + x * u, Y = (x) => cy - amp * Math.sin(TAU * x / 5);
      d.arrow(x0 - 20, cy, X(15) + 32, cy, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.text(X(15) + 30, cy + 24, 'x', { size: 16, fill: d.c.dim });
      const pts = []; for (let x = 0; x <= 15; x += 0.25) pts.push([X(x), Y(x)]);
      d.curve(pts, { stroke: d.c.ink, strokeWidth: 2 });
      d.dashed(X(1), Y(1), X(11), Y(1), { stroke: d.c.hi });
      for (let x = 0; x <= 15; x++) {
        const same = x % 5 === 1;
        dot(d, X(x), Y(x), same ? d.c.hi : d.c.ink, same ? 13 : 8);
      }
      d.text(X(13.4), Y(1) + 5, 'same value', { size: 16, fill: d.c.hi });
      // period brackets under each cycle
      const by = cy + amp + 26;
      for (let k = 0; k < 3; k++) {
        const col = k === 0 ? d.c.hi : d.c.dim, a = X(5 * k) + 4, b = X(5 * k + 5) - 4;
        d.poly([[a, by - 10], [a, by], [b, by], [b, by - 10]], { stroke: col, strokeWidth: k === 0 ? 2 : 1.4 });
      }
      d.text(X(2.5), by + 26, 'period r = 5 steps', { size: 20, fill: d.c.hi });
      d.text(X(7.5), by + 26, 'again', { size: 16, fill: d.c.dim });
      d.text(X(12.5), by + 26, 'and again', { size: 16, fill: d.c.dim });
      d.text(60, 398, 'by hand: check value after value, about r checks', { size: 18, anchor: 'start' });
      d.text(60, 428, 'if r is near 2^512, you are stuck', { size: 18, fill: d.c.no, anchor: 'start' });
    },
  },
  {
    id: 'qft-two-qubit-arrows',
    lesson: 'p09-l03',
    after: 'Example: 2-qubit QFT',
    title: 'The QFT turns a number into turning arrows',
    subtitle: '2 qubits: each input becomes four equal outputs with different phases',
    footer: 'lesson p09-l03',
    caption: 'Every output has the same size; only the direction of its arrow (the phase) differs. A bigger input makes the arrow turn faster from one output to the next.',
    alt: 'A grid of small clock faces for the 2-qubit quantum Fourier transform. Rows are the inputs 0, 1 and 2, columns are the outputs 0 to 3. For input 0 all four arrows point right, meaning phase 1. For input 1 the arrows point right, up, left, down, meaning 1, i, minus 1, minus i, a quarter turn per step. For input 2 the arrows point right, left, right, left, meaning 1, minus 1, 1, minus 1, a half turn per step.',
    draw(d) {
      const cols = [300, 420, 540, 660], rows = [185, 280, 375], r = 30;
      const names = ['1', 'i', '-1', '-i'];
      cols.forEach((x, k) => d.text(x + 12, 128, 'output ' + k, { size: 16, fill: d.c.dim }));
      const notes = ['no turning', 'quarter turn each step', 'half turn each step'];
      rows.forEach((y, j) => {
        d.text(50, y - 2, 'input ' + j, { size: 22, anchor: 'start' });
        d.text(50, y + 22, notes[j], { size: 15, fill: d.c.dim, anchor: 'start' });
        cols.forEach((x, k) => {
          const q = (j * k) % 4, a = -q * TAU / 4;
          d.circle(x, y, r * 2, { stroke: d.c.dim, strokeWidth: 1.3 });
          d.arrow(x, y, x + (r - 5) * Math.cos(a), y + (r - 5) * Math.sin(a), { stroke: d.c.hi, strokeWidth: 2.2, head: 9 });
          d.text(x + r + 10, y + 7, names[q], { size: 19, anchor: 'start' });
        });
      });
      d.text(480, 440, 'every arrow has the same length: 1/2', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'shor-four-myths',
    lesson: 'p09-l09',
    title: "Four myths about Shor's algorithm",
    subtitle: 'what people say, and what is actually true',
    footer: 'lesson p09-l09',
    caption: 'Shor breaks RSA and ECC only, needs a machine far bigger than any built so far, arrives gradually rather than on one day, and has already been run on tiny numbers.',
    alt: "Four cards, each with a myth and the truth. One: Shor breaks all encryption; in fact it breaks RSA and ECC, not AES, SHA or post-quantum schemes. Two: it can run on today's machines; in fact it needs under 1 million qubits and today's machines have about 1,000 noisy ones. Three: Q-day is a single date; in fact it is a gradual shift, so migrate ahead of time. Four: it is only a theory; in fact it factored 15 in 2001 and the gap is scale, not theory.",
    draw(d) {
      const cards = [
        ['Shor breaks all encryption', 'it breaks RSA and ECC,', 'not AES, SHA or post-quantum'],
        ["it runs on today's machines", 'needs under 1 million qubits;', 'today: about 1,000, and noisy'],
        ['Q-day is a single date', 'a gradual shift, so', 'migrate ahead of time'],
        ['it is only a theory', 'it factored 15 in 2001;', 'the gap is scale, not theory'],
      ];
      cards.forEach(([myth, t1, t2], i) => {
        const x = 36 + (i % 2) * 372, y = 112 + Math.floor(i / 2) * 164, w = 356, h = 148;
        d.rect(x, y, w, h, { stroke: d.c.dim, strokeWidth: 1.4 });
        d.text(x + 18, y + 30, 'myth ' + (i + 1), { size: 14, fill: d.c.dim, anchor: 'start' });
        d.text(x + 18, y + 60, '"' + myth + '"', { size: 19, fill: d.c.no, anchor: 'start' });
        d.text(x + 18, y + 98, 'true:', { size: 14, fill: d.c.dim, anchor: 'start' });
        d.text(x + 66, y + 98, t1, { size: 18, fill: d.c.hi, anchor: 'start' });
        d.text(x + 66, y + 124, t2, { size: 18, fill: d.c.hi, anchor: 'start' });
      });
    },
  },
  {
    id: 'convergents-31-over-13',
    lesson: 'p09-l10',
    after: 'Example: x = 31/13',
    title: 'Each guess lands closer to the target',
    subtitle: 'the convergents of 31/13, drawn to scale',
    footer: 'lesson p09-l10',
    caption: 'The guesses 2/1, 5/2, 7/3, 12/5 hop from one side of the target to the other, closer each time, until 31/13 hits it exactly.',
    alt: 'A chart of the five convergents of 31 over 13. A dashed horizontal line marks the target, 31 over 13, about 2.3846. The first guess 2 over 1 is well below the line, 5 over 2 is above it, 7 over 3 is slightly below, 12 over 5 is very slightly above, and the last, 31 over 13, sits exactly on the line.',
    draw(d) {
      const Y = (v) => 400 - (v - 2) * 520, xs = [170, 295, 420, 545, 670];
      const vals = [2, 5 / 2, 7 / 3, 12 / 5, 31 / 13], names = ['2/1', '5/2', '7/3', '12/5', '31/13'];
      d.arrow(90, 415, 90, 118, { stroke: d.c.dim, strokeWidth: 1.5 });
      for (const [v, s] of [[2, '2'], [2.5, '2.5']]) { d.line(84, Y(v), 96, Y(v), { stroke: d.c.dim, strokeWidth: 1.2 }); d.text(74, Y(v) + 6, s, { size: 16, fill: d.c.dim, anchor: 'end' }); }
      const ty = Y(31 / 13);
      d.dashed(100, ty, 745, ty, { stroke: d.c.hi });
      d.text(108, ty - 12, 'target: 2.3846...', { size: 16, fill: d.c.hi, anchor: 'start' });
      d.poly(xs.map((x, i) => [x, Y(vals[i])]), { stroke: d.c.dim, strokeWidth: 1.4 });
      xs.forEach((x, i) => {
        const last = i === 4;
        dot(d, x, Y(vals[i]), last ? d.c.hi : d.c.ink, last ? 15 : 12);
        d.text(x, 440, 'step ' + i, { size: 15, fill: d.c.dim });
      });
      d.text(xs[0] + 18, Y(2) - 8, '2/1', { size: 22, anchor: 'start' });
      d.text(xs[0] + 18, Y(2) + 14, 'too low', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.text(xs[1] + 18, Y(2.5) + 4, '5/2', { size: 22, anchor: 'start' });
      d.text(xs[1] + 72, Y(2.5) + 3, 'too high', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.text(xs[2], Y(7 / 3) + 34, '7/3', { size: 22 });
      d.text(xs[2], Y(7 / 3) + 56, 'a little low', { size: 15, fill: d.c.dim });
      d.text(xs[3], Y(12 / 5) - 40, '12/5', { size: 22 });
      d.text(xs[3], Y(12 / 5) - 18, 'a touch high', { size: 15, fill: d.c.dim });
      d.text(xs[4], ty + 36, '31/13', { size: 22, fill: d.c.hi });
      d.text(xs[4], ty + 58, 'exact', { size: 15, fill: d.c.hi });
    },
  },
  {
    id: 'nmr-2001-factor-15-steps',
    lesson: 'p09-l11',
    after: 'What the experiment did',
    title: 'What the 2001 experiment did',
    subtitle: 'factoring 15 with seven nuclear spins',
    footer: 'lesson p09-l11 · Vandersypen et al., Nature 414 (2001)',
    caption: 'Seven nuclear spins in one molecule, about 300 radio pulses, and a readout consistent with period 4. Ordinary arithmetic then gives 3 and 5. The pulse sequence was built for 15 only.',
    alt: 'Four boxes joined by arrows. First: 7 nuclear spins in one molecule, 5 fluorine and 2 carbon, shown as seven small circles with arrows. Second: about 300 radio pulses lasting up to 720 milliseconds. Third: the readout shows peaks consistent with period 4. Fourth: ordinary arithmetic gives 15 equals 3 times 5. A note underneath says the circuit was hard-coded for 15 with a equal to 7 and was not a general factoring machine.',
    draw(d) {
      const xs = [30, 218, 406, 594], w = 170, y = 135, h = 150, mid = (x) => x + w / 2;
      xs.forEach((x, i) => {
        d.rect(x, y, w, h, i === 3 ? { stroke: d.c.hi, strokeWidth: 2.6 } : {});
        if (i < 3) d.arrow(x + w + 3, y + h / 2, xs[i + 1] - 4, y + h / 2, { head: 9 });
      });
      // 1: seven spins, five fluorine and two carbon
      for (let k = 0; k < 7; k++) {
        const x = xs[0] + 25 + k * 20, carbon = k >= 5, col = carbon ? d.c.dim : d.c.ink;
        d.circle(x, y + 48, 13, { stroke: col, strokeWidth: 1.4 });
        d.arrow(x, y + 40, x, y + 16, { stroke: col, strokeWidth: 1.4, head: 6 });
      }
      d.lines(mid(xs[0]), y + 92, ['7 nuclear spins', 'in one molecule'], { size: 18, lead: 24 });
      // 2: a train of pulses
      const px = xs[1] + 22, py = y + 52;
      const pulse = [[px, py]]; for (let k = 0; k < 6; k++) { const a = px + 8 + k * 20; pulse.push([a, py], [a, py - 28], [a + 9, py - 28], [a + 9, py]); } pulse.push([px + 128, py]);
      d.poly(pulse, { strokeWidth: 1.5 });
      d.lines(mid(xs[1]), y + 92, ['about 300', 'radio pulses'], { size: 18, lead: 24 });
      // 3: peaks in the readout
      const bx = xs[2] + 24, by = y + 56;
      d.line(bx, by, bx + 124, by, { stroke: d.c.dim, strokeWidth: 1.3 });
      for (let k = 0; k < 2; k++) { const a = bx + 28 + k * 62; d.poly([[a - 9, by], [a, by - 36], [a + 9, by]], { strokeWidth: 1.8 }); }
      d.lines(mid(xs[2]), y + 92, ['peaks that fit', 'period 4'], { size: 18, lead: 24 });
      // 4: classical arithmetic
      d.text(mid(xs[3]), y + 50, '15 = 3 × 5', { size: 25, fill: d.c.hi });
      d.lines(mid(xs[3]), y + 92, ['ordinary maths', 'on the period'], { size: 18, fill: d.c.hi, lead: 24 });
      d.text(mid(xs[0]), y + h + 26, '5 fluorine, 2 carbon', { size: 15, fill: d.c.dim });
      d.text(mid(xs[1]), y + h + 26, 'up to about 720 ms', { size: 15, fill: d.c.dim });
      d.text(mid(xs[2]), y + h + 26, 'quantum readout', { size: 15, fill: d.c.dim });
      d.text(mid(xs[3]), y + h + 26, 'classical', { size: 15, fill: d.c.dim });
      d.text(400, 378, 'hard-coded for 15 with a = 7: not a general factoring machine', { size: 19, fill: d.c.no });
      d.text(400, 412, 'the paper itself: scaling up "is not implied by the present work"', { size: 16, fill: d.c.dim });
    },
  },
  {
    id: 'diffie-hellman-eavesdropper',
    lesson: 'p09-l12',
    after: 'Diffie-Hellman key exchange',
    title: 'Diffie-Hellman rests on a discrete logarithm',
    subtitle: 'two secrets stay home, two public numbers cross the wire',
    footer: 'lesson p09-l12',
    caption: 'Alice and Bob swap A and B in the open and end up with the same shared secret. An eavesdropper who could undo A back to a would have it too, and that is exactly what Shor does.',
    alt: 'Alice on the left keeps a secret number a, Bob on the right keeps a secret number b. Both know the public prime p and generator g. Alice sends A, which is g to the power a mod p, to Bob. Bob sends B, which is g to the power b mod p, to Alice. Both then compute the same shared secret. An eavesdropper in the middle sees p, g, A and B. Getting a back from A is a discrete logarithm: hard classically, easy with Shor.',
    draw(d) {
      const bw = 170, bh = 150, by = 150, ax = 36, bx = 594;
      for (const [x, who, sec, calc] of [[ax, 'Alice', 'secret: a', 'B^a'], [bx, 'Bob', 'secret: b', 'A^b']]) {
        d.rect(x, by, bw, bh);
        d.text(x + bw / 2, by + 36, who, { size: 24 });
        d.text(x + bw / 2, by + 72, sec, { size: 19, fill: d.c.hi });
        d.text(x + bw / 2, by + 108, 'computes ' + calc, { size: 16, fill: d.c.dim });
        d.text(x + bw / 2, by + 130, '= shared secret', { size: 16, fill: d.c.dim });
      }
      d.text(400, 128, 'public: prime p, generator g', { size: 16, fill: d.c.dim });
      d.arrow(ax + bw + 12, 190, bx - 12, 190, { strokeWidth: 2 });
      d.text(400, 178, 'A = g^a mod p', { size: 20 });
      d.arrow(bx - 12, 258, ax + bw + 12, 258, { strokeWidth: 2 });
      d.text(400, 246, 'B = g^b mod p', { size: 20 });
      // the eavesdropper
      d.dashed(400, 266, 400, 318, { stroke: d.c.no });
      d.rect(170, 322, 460, 108, { stroke: d.c.no, strokeWidth: 1.8 });
      d.text(400, 350, 'eavesdropper sees p, g, A and B', { size: 18, fill: d.c.no });
      d.text(400, 380, 'getting a back from A is a discrete logarithm', { size: 18 });
      d.text(400, 410, 'hard classically, easy with Shor', { size: 18, fill: d.c.hi });
    },
  },
  {
    id: 'phase9-practice-map',
    lesson: 'p09-l15',
    title: 'Ten problems, one for each idea',
    subtitle: 'the practice set walks back through all of Phase 9',
    footer: 'lesson p09-l15',
    caption: 'Each problem drills one piece of the phase, from finding a period by hand to the 2001 experiment that factored 15.',
    alt: 'A map of the ten practice problems as numbered circles in two rows. 1: a period by hand. 2: the QFT on 1 qubit. 3: factoring 21 from the order. 4: continued fractions. 5: a discrete logarithm. 6: resource estimates. 7: Grover against AES-128. 8: which schemes are post-quantum. 9: QFT circuit gates. 10: factoring 15 in the lab.',
    draw(d) {
      const items = [
        ['a period', 'by hand'], ['QFT on', '1 qubit'], ['factoring 21', 'from the order'], ['continued', 'fractions'], ['discrete', 'logarithm'],
        ['resource', 'estimates'], ['Grover vs', 'AES-128'], ['post-quantum', 'or not'], ['QFT circuit', 'gates'], ['factoring 15', 'in the lab'],
      ];
      const xs = [110, 255, 400, 545, 690], ys = [165, 325];
      items.forEach(([a, b], i) => {
        const x = xs[i % 5], y = ys[Math.floor(i / 5)];
        if (i % 5 < 4) d.line(x + 36, y, xs[i % 5 + 1] - 36, y, { stroke: d.c.dim, strokeWidth: 1.2 });
        d.circle(x, y, 58, { stroke: d.c.hi, strokeWidth: 2 });
        d.text(x, y + 9, String(i + 1), { size: 26, fill: d.c.hi });
        d.lines(x, y + 56, [a, b], { size: 17, lead: 22 });
      });
    },
  },
];
