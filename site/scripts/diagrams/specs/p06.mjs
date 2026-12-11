// Phase 6: entanglement. See ../build.mjs for how these are drawn and placed.
const dot = (d, x, y, col, size = 12) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

// A gate box that sits on a wire and hides the wire behind it.
function gate(d, x, y, label, col) {
  d.rect(x - 19, y - 19, 38, 38, { fill: d.c.bg, fillStyle: 'solid', strokeWidth: 1.8, stroke: col || d.c.ink });
  d.text(x, y + 7, label, { size: 20, fill: col || d.c.ink });
}
// A measurement: a box with a dial in it.
function meter(d, x, y) {
  d.rect(x - 22, y - 19, 44, 38, { fill: d.c.bg, fillStyle: 'solid', strokeWidth: 1.8 });
  d.arc(x, y + 10, 30, 30, Math.PI, 2 * Math.PI, { strokeWidth: 1.5, roughness: 0.5 });
  d.line(x, y + 10, x + 10, y - 10, { strokeWidth: 1.5 });
}

export default [
  {
    id: 'chsh-four-cards',
    lesson: 'p06-l06',
    after: 'Classical strategy',
    title: 'Why the ordinary plan stops at 75%',
    subtitle: 'the four card combinations when both players always say 0',
    footer: 'lesson p06-l06',
    caption: 'Always saying 0 wins whenever the answers have to match, which is three of the four card combinations. It loses the one case where they have to differ.',
    alt: 'A two by two grid of the four possible card combinations in the CHSH game. Alice gets card 0 or 1 and Bob gets card 0 or 1. In three cells the answers must match, and both saying 0 wins. In the cell where both cards are 1 the answers must differ, so both saying 0 loses. Three wins out of four is 75 percent. Entangled qubits reach about 85 percent.',
    draw(d) {
      const gx = 175, gy = 170, w = 150, h = 105;
      d.text(gx + w, 122, "Bob's card", { size: 18, fill: d.c.dim });
      d.text(gx + w / 2, 154, '0', { size: 24 }); d.text(gx + 1.5 * w, 154, '1', { size: 24 });
      d.lines(72, gy + h - 6, ["Alice's", 'card'], { size: 18, fill: d.c.dim });
      d.text(gx - 22, gy + h / 2 + 8, '0', { size: 24 }); d.text(gx - 22, gy + 1.5 * h + 8, '1', { size: 24 });
      for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
        const x = gx + j * w, y = gy + i * h, lose = i === 1 && j === 1;
        if (!lose) d.rect(x, y, w, h, { strokeWidth: 1.6 });
        d.text(x + w / 2, y + 38, lose ? 'must differ' : 'must match', { size: 17, fill: lose ? d.c.no : d.c.dim });
        d.text(x + w / 2, y + 74, lose ? 'lose' : 'win', { size: 28, fill: lose ? d.c.no : d.c.ink });
      }
      d.rect(gx + w + 5, gy + h + 5, w - 10, h - 10, { stroke: d.c.no, strokeWidth: 2.6 });
      const tx = 535;
      d.text(tx, 170, 'the plan', { size: 16, fill: d.c.dim, anchor: 'start' });
      d.text(tx, 200, 'both always say 0', { size: 22, anchor: 'start' });
      d.text(tx, 268, '3 wins out of 4', { size: 24, fill: d.c.hi, anchor: 'start' });
      d.text(tx, 304, '= 75%', { size: 30, fill: d.c.hi, anchor: 'start' });
      d.lines(tx, 356, ['with entangled qubits:', 'about 85%'], { size: 17, fill: d.c.dim, anchor: 'start', lead: 24 });
    },
  },
  {
    id: 'teleport-circuit-steps',
    lesson: 'p06-l10',
    after: 'Protocol',
    title: 'Teleportation as a circuit',
    subtitle: 'three qubits, two plain bits, read left to right',
    footer: 'lesson p06-l10',
    caption: 'Alice measures her two qubits and sends the two results to Bob. He applies X if the second bit is 1 and Z if the first bit is 1, and his qubit becomes the state Alice started with.',
    alt: 'A circuit with three qubit lines. The top line is the data qubit and the middle line is the half of the entangled pair held by Alice. A CNOT links them, then an H gate acts on the data qubit, then both are measured. Two classical bits run from the measurements down to the bottom line, the half of the pair held by Bob. Bit 2 controls an X gate and bit 1 controls a Z gate. After these corrections the qubit Bob holds is in the state Alice started with, and her original is destroyed.',
    draw(d) {
      const y1 = 168, y2 = 238, y3 = 362, x0 = 190, xm = 425;
      // qubit lines
      d.line(x0, y1, xm, y1, { strokeWidth: 1.6 }); d.line(x0, y2, xm, y2, { strokeWidth: 1.6 }); d.line(x0, y3, 745, y3, { strokeWidth: 1.6 });
      d.text(x0 - 22, y1 + 6, 'data qubit', { size: 17, anchor: 'end' });
      d.text(x0 - 22, y2 + 6, "Alice's half", { size: 17, anchor: 'end' });
      d.text(x0 - 22, y3 + 6, "Bob's half", { size: 17, anchor: 'end' });
      d.curve([[x0 - 6, y2 + 8], [x0 - 16, (y2 + y3) / 2], [x0 - 6, y3 - 8]], { stroke: d.c.dim, strokeWidth: 1.5, strokeLineDash: [5, 6] });
      d.text(x0 - 26, (y2 + y3) / 2 + 5, 'entangled pair', { size: 14, fill: d.c.dim, anchor: 'end' });
      // step 1: Alice's Bell measurement
      d.line(265, y1, 265, y2 + 12, { strokeWidth: 1.8 });
      dot(d, 265, y1, d.c.ink, 11);
      d.circle(265, y2, 24, { strokeWidth: 1.8 }); d.line(253, y2, 277, y2, { strokeWidth: 1.8 });
      gate(d, 340, y1, 'H');
      // step 2: two plain bits to Bob
      const xX = 540, xZ = 665;
      d.poly([[xm, y2], [xX, y2], [xX, y3 - 19]], { stroke: d.c.hi, strokeWidth: 2.2 });
      d.poly([[xm, y1], [xZ, y1], [xZ, y3 - 19]], { stroke: d.c.hi, strokeWidth: 2.2 });
      meter(d, xm, y1); meter(d, xm, y2);
      d.text(xX + 10, y2 + 44, 'bit 2', { size: 16, fill: d.c.hi, anchor: 'start' });
      d.text(xZ + 10, y2 + 44, 'bit 1', { size: 16, fill: d.c.hi, anchor: 'start' });
      d.text(460, y1 + 40, "Alice's original is destroyed", { size: 14, fill: d.c.no, anchor: 'start' });
      // step 3: Bob's correction
      gate(d, xX, y3, 'X'); gate(d, xZ, y3, 'Z');
      d.text(xX, y3 + 42, 'if bit 2 is 1', { size: 14, fill: d.c.dim });
      d.text(xZ, y3 + 42, 'if bit 1 is 1', { size: 14, fill: d.c.dim });
      // step labels
      d.text(345, 128, '1  Alice measures', { size: 17 });
      d.text(600, 128, '2  two plain bits go to Bob', { size: 17, fill: d.c.hi });
      d.text(345, y3 + 42, '3  Bob corrects his qubit', { size: 17 });
      d.text(760, y3 + 76, "Bob's qubit is now the state Alice started with", { size: 16, fill: d.c.ink, anchor: 'end' });
    },
  },
  {
    id: 'fibre-loss-vs-repeaters',
    lesson: 'p06-l11',
    after: 'Entanglement distribution',
    title: 'Why long links need repeaters',
    subtitle: 'sending half of an entangled pair down a fibre',
    footer: 'lesson p06-l11',
    caption: 'Over 100 km of standard fibre about 99% of the photons are lost. A repeater chain shares entanglement over short stretches and joins them end to end.',
    alt: 'Two ways to share entanglement between Alice and Bob. Top: one long fibre of 100 km, with photons thinning out along the way until about 99 percent are lost. Bottom: the same distance split into four short links by three repeaters. Entanglement is shared over each short link and entanglement swapping joins them into one long link from Alice to Bob.',
    draw(d) {
      const xa = 95, xb = 705;
      const ends = (y) => {
        dot(d, xa, y, d.c.ink, 14); dot(d, xb, y, d.c.ink, 14);
        d.text(xa, y + 30, 'Alice', { size: 16 }); d.text(xb, y + 30, 'Bob', { size: 16 });
      };
      // direct
      const ya = 172;
      d.text(40, 128, 'direct', { size: 21, anchor: 'start' });
      d.text(112, 128, 'one long fibre', { size: 16, fill: d.c.dim, anchor: 'start' });
      d.line(xa, ya, xb, ya, { stroke: d.c.dim, strokeWidth: 1.4 });
      // each dot is where one photon is lost: the survivors fall by a factor of 100 over the fibre
      const n = 48;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n * 0.99, t = -Math.log(1 - u) / Math.log(100);
        const x = xa + 16 + (xb - xa - 32) * t, y = ya + 9 * Math.sin(i * 2.4);
        d.circle(x, y, 5, { stroke: d.c.no, fill: d.c.no, fillStyle: 'solid', strokeWidth: 1, roughness: 0.4 });
      }
      d.text(400, ya + 44, '100 km of fibre: about 99% of the photons are lost', { size: 18, fill: d.c.no });
      // repeaters
      const yb = 322, nodes = [xa, 247.5, 400, 552.5, xb];
      d.text(40, 276, 'with repeaters', { size: 21, anchor: 'start' });
      d.text(214, 276, 'short links, joined end to end', { size: 16, fill: d.c.dim, anchor: 'start' });
      for (let i = 0; i < 4; i++) d.line(nodes[i] + 16, yb, nodes[i + 1] - 16, yb, { stroke: d.c.hi, strokeWidth: 2.6 });
      for (const x of nodes.slice(1, 4)) d.rect(x - 13, yb - 13, 26, 26, { strokeWidth: 1.8 });
      d.text(400, yb - 24, 'repeater', { size: 14, fill: d.c.dim });
      ends(ya); ends(yb);
      d.curve([[xa + 34, yb + 36], [250, yb + 62], [400, yb + 68], [550, yb + 62], [xb - 30, yb + 36]], { stroke: d.c.hi, strokeWidth: 1.8, strokeLineDash: [7, 7] });
      d.text(400, yb + 96, 'entanglement swapping joins them into one long link', { size: 18, fill: d.c.hi });
    },
  },
  {
    id: 'bb84-sifting-numbers',
    lesson: 'p06-l13',
    after: 'Problem 8: BB84',
    title: 'Problem 8: is this key safe to use?',
    subtitle: 'from 1000 qubits sent to an error rate',
    footer: 'lesson p06-l13',
    caption: 'Half of the 1000 bits survive sifting. Comparing 50 of them shows 2 errors, a rate of 4%, which is below the limit of about 11%.',
    alt: 'Three bars drawn to scale. Alice sends 1000 qubits. 500 bits are kept because Alice and Bob chose the same basis. 50 of those are compared in public and 2 are wrong, an error rate of 4 percent. A gauge below shows 4 percent sitting well under the limit of about 11 percent, so they carry on.',
    draw(d) {
      const x0 = 215, k = 0.4, h = 30;
      const rows = [[130, 1000, 'Alice sends', '1000 qubits'], [190, 500, 'same basis: kept', '500 bits'], [250, 50, 'compared in public', '50 bits']];
      for (const [y, n, left, right] of rows) {
        d.rect(x0, y, n * k, h, { strokeWidth: 1.8, fill: d.c.dim, hachureGap: 8, fillWeight: 0.8 });
        d.text(x0 - 14, y + 21, left, { size: 17, anchor: 'end' });
        d.text(x0 + n * k + 14, y + 21, right, { size: 18, anchor: 'start' });
      }
      d.text(520, 211, 'the rest used different bases', { size: 14, fill: d.c.dim, anchor: 'start' });
      d.text(330, 271, '2 of them wrong:  2 / 50 = 4%', { size: 18, fill: d.c.hi, anchor: 'start' });
      // error-rate gauge, 22 px for each percent
      const gy = 345, s = 22;
      d.text(x0 - 14, gy + 20, 'error rate', { size: 17, anchor: 'end' });
      d.line(x0, gy + h, x0 + 15 * s, gy + h, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.rect(x0, gy, 4 * s, h, { stroke: d.c.hi, fill: d.c.hi, strokeWidth: 1.8, hachureGap: 5 });
      d.text(x0 + 4 * s + 10, gy + 21, '4%', { size: 19, fill: d.c.hi, anchor: 'start' });
      d.line(x0 + 11 * s, gy - 14, x0 + 11 * s, gy + h + 6, { stroke: d.c.no, strokeWidth: 2.2, strokeLineDash: [6, 5] });
      d.text(x0 + 11 * s + 12, gy - 2, 'limit: about 11%', { size: 17, fill: d.c.no, anchor: 'start' });
      d.text(x0 + 11 * s + 12, gy + 19, 'above this, abort', { size: 14, fill: d.c.dim, anchor: 'start' });
      d.text(x0, gy + 76, '4% is below the limit, so they carry on', { size: 18, anchor: 'start' });
    },
  },
];
