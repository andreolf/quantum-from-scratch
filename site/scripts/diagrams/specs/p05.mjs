// Phase 5: circuits. See ../build.mjs for how these are drawn and placed.

// A gate box that sits on a wire and hides the wire behind it.
function gate(d, x, y, label) {
  d.rect(x - 18, y - 18, 36, 36, { fill: d.c.bg, fillStyle: 'solid', strokeWidth: 1.8 });
  d.text(x, y + 7, label, { size: 20 });
}
function cnot(d, x, yControl, yTarget) {
  d.line(x, yControl, x, yTarget + 12, { strokeWidth: 1.8 });
  d.circle(x, yControl, 11, { fill: d.c.ink, fillStyle: 'solid' });
  d.circle(x, yTarget, 24, { strokeWidth: 1.8 });
  d.line(x - 12, yTarget, x + 12, yTarget, { strokeWidth: 1.8 });
}
// Two equal bars: each outcome turns up half the time.
function halves(d, y, a, b) {
  [a, b].forEach((label, i) => {
    const yy = y + i * 34;
    d.text(652, yy + 6, label, { size: 19, anchor: 'end' });
    d.rect(662, yy - 10, 56, 20, { stroke: d.c.hi, fill: d.c.hi, strokeWidth: 1.5, hachureGap: 5 });
    d.text(728, yy + 6, '50%', { size: 17, fill: d.c.hi, anchor: 'start' });
  });
}

export default [
  {
    id: 'first-three-circuits',
    lesson: 'p05-l11',
    after: 'Try these circuits',
    title: 'Three first circuits to build',
    subtitle: 'place the gates left to right, then press Run',
    footer: 'lesson p05-l11',
    caption: 'The Bell circuit, the three-qubit GHZ circuit and X then H, each with the two outcomes you should see about half the time.',
    alt: 'Three small circuits with their results. The Bell state circuit has two qubits: H on q0, then a CNOT from q0 to q1, giving 00 half the time and 11 half the time. The GHZ circuit has three qubits: H on q0, a CNOT from q0 to q1 and a CNOT from q0 to q2, giving 000 half the time and 111 half the time. The third circuit has one qubit with X then H, giving 0 half the time and 1 half the time.',
    draw(d) {
      const x0 = 250, x1 = 540;
      const wires = (ys) => ys.forEach((y, i) => { d.line(x0, y, x1, y, { strokeWidth: 1.6 }); d.text(x0 - 12, y + 6, 'q' + i, { size: 16, fill: d.c.dim, anchor: 'end' }); });
      const name = (y, title, sub) => { d.text(40, y, title, { size: 22, anchor: 'start' }); d.text(40, y + 24, sub, { size: 15, fill: d.c.dim, anchor: 'start' }); };
      const run = (y) => d.arrow(556, y, 590, y, { stroke: d.c.dim, strokeWidth: 1.5, head: 9 });

      // 1. Bell state
      wires([135, 180]);
      gate(d, 310, 135, 'H'); cnot(d, 390, 135, 180);
      name(152, '1  Bell state', '2 qubits'); run(157); halves(d, 140, '00', '11');

      // 2. GHZ state
      wires([240, 282, 324]);
      gate(d, 310, 240, 'H'); cnot(d, 390, 240, 282); cnot(d, 460, 240, 324);
      name(276, '2  GHZ state', '3 qubits'); run(282); halves(d, 265, '000', '111');

      // 3. X then H
      wires([398]);
      gate(d, 310, 398, 'X'); gate(d, 390, 398, 'H');
      name(394, '3  X then H', '1 qubit'); run(398); halves(d, 381, '0', '1');
    },
  },
];
