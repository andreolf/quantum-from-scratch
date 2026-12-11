// Phase 1: complex numbers. See ../build.mjs for how these are drawn and placed.
const TAU = Math.PI * 2;

// Axes of a complex plane centred on (cx, cy).
function plane(d, cx, cy, rx, ry, down = ry) {
  d.arrow(cx - rx, cy, cx + rx, cy, { stroke: d.c.dim, strokeWidth: 1.5 });
  d.arrow(cx, cy + down, cx, cy - ry, { stroke: d.c.dim, strokeWidth: 1.5 });
  d.text(cx + rx - 4, cy - 12, 'real', { size: 15, fill: d.c.dim, anchor: 'end' });
  d.text(cx + 10, cy - ry + 6, 'imaginary', { size: 15, fill: d.c.dim, anchor: 'start' });
}
const dot = (d, x, y, col) => d.circle(x, y, 12, { stroke: col, fill: col, fillStyle: 'solid' });

export default [
  {
    id: 'i-quarter-turn',
    lesson: 'p01-l02',
    after: 'The intuition: rotation',
    title: 'Multiplying by i is a quarter turn',
    subtitle: 'start at 1 and keep multiplying by i',
    footer: 'lesson p01-l02',
    caption: 'Two quarter turns take 1 to -1. That is all i × i = -1 means.',
    alt: 'A circle on the complex plane with four points: 1 on the right, i at the top, minus 1 on the left and minus i at the bottom. Arrows go round anticlockwise, each labelled times i. Two quarter turns take 1 to minus 1, which is why i times i equals minus 1.',
    draw(d) {
      const cx = 270, cy = 268, r = 120;
      plane(d, cx, cy, 175, 160);
      d.circle(cx, cy, r * 2, { stroke: d.c.dim, strokeWidth: 1.2, strokeLineDash: [5, 7] });
      const pts = [['1', cx + r, cy, 22, 26, d.c.ink], ['i', cx, cy - r, 18, -12, d.c.hi], ['-1', cx - r, cy, -26, 26, d.c.no], ['-i', cx, cy + r, 20, 24, d.c.ink]];
      for (const [label, x, y, dx, dy, col] of pts) { dot(d, x, y, col); d.text(x + dx, y + dy, label, { size: 24, fill: col }); }
      // quarter-turn arrows just outside the circle
      for (let k = 0; k < 4; k++) {
        const a0 = -k * TAU / 4 - 0.28, a1 = -(k + 1) * TAU / 4 + 0.28, R = r + 26;
        const p = (a) => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
        const steps = [0, 0.25, 0.5, 0.75, 1].map((t) => p(a0 + (a1 - a0) * t));
        d.curve(steps, { stroke: d.c.hi, strokeWidth: 1.8 });
        const [x2, y2] = steps[4], [x1, y1] = steps[3];
        d.arrow(x1, y1, x2, y2, { stroke: d.c.hi, strokeWidth: 1.8, head: 10 });
        const [tx, ty] = [cx + (R + 30) * Math.cos((a0 + a1) / 2), cy + (R + 30) * Math.sin((a0 + a1) / 2)];
        d.text(tx, ty + 6, '× i', { size: 21, fill: d.c.hi });
      }
      d.lines(630, 190, ['1 × i = i', 'i × i = -1', '-1 × i = -i', '-i × i = 1'], { size: 22, lead: 40 });
      d.lines(630, 372, ['four quarter turns', 'and you are home'], { size: 16, fill: d.c.dim });
    },
  },
  {
    id: 'complex-plane-points',
    lesson: 'p01-l03',
    after: 'Examples',
    title: 'Every complex number is a point',
    subtitle: 'go a steps along the real axis, then b steps up',
    footer: 'lesson p01-l03',
    caption: 'The number 3 + 2i sits 3 to the right and 2 up. Its distance from the centre is its size, its angle is its phase.',
    alt: 'The complex plane with a horizontal real axis and a vertical imaginary axis. Four points are marked: 3 plus 2i at three right and two up, minus 1 on the real axis, 4i on the imaginary axis, and 0 at the centre. An arrow from the centre to 3 plus 2i is labelled size, and the angle it makes with the real axis is labelled phase.',
    draw(d) {
      const cx = 330, cy = 330, u = 52;
      plane(d, cx, cy, 300, 232, 70);
      for (let k = -5; k <= 5; k++) if (k) d.line(cx + k * u, cy - 5, cx + k * u, cy + 5, { stroke: d.c.dim, strokeWidth: 1 });
      for (let k = 1; k <= 4; k++) d.line(cx - 5, cy - k * u, cx + 5, cy - k * u, { stroke: d.c.dim, strokeWidth: 1 });
      const X = cx + 3 * u, Y = cy - 2 * u;
      d.dashed(X, cy, X, Y); d.dashed(cx, Y, X, Y);
      d.arrow(cx, cy, X - 6, Y + 4, { stroke: d.c.hi, strokeWidth: 2.4 });
      d.arc(cx, cy, 120, 120, -Math.atan2(2, 3), 0, { stroke: d.c.no, strokeWidth: 1.8 });
      dot(d, X, Y, d.c.hi); d.text(X + 14, Y - 12, '3 + 2i', { size: 24, fill: d.c.hi, anchor: 'start' });
      d.text(cx + 1.5 * u - 22, cy - u - 22, 'size', { size: 16, fill: d.c.hi, rotate: -33.7 });
      d.text(cx + 96, cy - 14, 'phase', { size: 16, fill: d.c.no });
      d.text(cx + 1.5 * u, cy + 26, '3 across', { size: 15, fill: d.c.dim });
      d.text(X + 12, cy - u + 6, '2 up', { size: 15, fill: d.c.dim, anchor: 'start' });
      dot(d, cx - u, cy, d.c.ink); d.text(cx - u, cy - 16, '-1', { size: 22 });
      dot(d, cx, cy - 4 * u, d.c.ink); d.text(cx - 16, cy - 4 * u + 7, '4i', { size: 22, anchor: 'end' });
      dot(d, cx, cy, d.c.ink); d.text(cx - 12, cy + 26, '0', { size: 22, anchor: 'end' });
    },
  },
  {
    id: 'euler-unit-circle',
    lesson: 'p01-l07',
    after: 'Special cases',
    title: "Euler's formula is a point on a circle",
    subtitle: 'turn by an angle: go cos across and sin up',
    footer: 'lesson p01-l07',
    caption: 'A half turn lands on -1, a quarter turn on i, and a full turn brings you back to 1.',
    alt: 'A unit circle on the complex plane. A point on the circle at an angle from the real axis is labelled e to the i theta. Its horizontal distance is cos theta and its vertical distance is sin theta. Three special points are marked: a quarter turn gives i, a half turn gives minus 1, and a full turn gives 1.',
    draw(d) {
      const cx = 250, cy = 275, r = 130, th = 0.9;
      plane(d, cx, cy, 185, 165);
      d.circle(cx, cy, r * 2, { stroke: d.c.ink, strokeWidth: 1.6 });
      const X = cx + r * Math.cos(th), Y = cy - r * Math.sin(th);
      d.line(cx, cy, X, Y, { stroke: d.c.hi, strokeWidth: 2.4 });
      d.dashed(X, Y, X, cy, { stroke: d.c.no }); d.line(cx, cy + 1, X, cy + 1, { stroke: d.c.no, strokeWidth: 2.4 });
      d.arc(cx, cy, 70, 70, -th, 0, { stroke: d.c.hi, strokeWidth: 1.6 });
      d.text(cx + 42, cy - 20, 'angle', { size: 14, fill: d.c.hi, anchor: 'start' });
      dot(d, X, Y, d.c.hi);
      d.text((cx + X) / 2, cy + 24, 'cos', { size: 18, fill: d.c.no });
      d.text(X - 10, (cy + Y) / 2 + 6, 'sin', { size: 18, fill: d.c.no, anchor: 'end' });
      for (const [x, y, s, dx, dy] of [[cx + r, cy, '1', 16, -12], [cx, cy - r, 'i', 16, -10], [cx - r, cy, '-1', -22, -12]]) { dot(d, x, y, d.c.ink); d.text(x + dx, y + dy, s, { size: 22 }); }
      const tx = 480;
      d.text(tx, 150, 'the point at that angle is', { size: 16, fill: d.c.dim, anchor: 'start' });
      d.text(tx, 186, 'cos(angle) + i sin(angle)', { size: 24, fill: d.c.hi, anchor: 'start' });
      d.lines(tx, 250, ['quarter turn  →  i', 'half turn  →  -1', 'full turn  →  1'], { size: 21, lead: 40, anchor: 'start' });
      d.lines(tx, 386, ['half turn: e^(i pi) = -1,', "Euler's identity"], { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
];
