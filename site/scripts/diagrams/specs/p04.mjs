// Phase 4: single-qubit gates. See ../build.mjs for how these are drawn and placed.
const RAD = Math.PI / 180;

// A sphere seen from slightly above, with the x-axis coming towards the viewer
// on the left and the y-axis going right. to(v) gives screen coordinates.
function view(cx, cy, r, az = 60 * RAD, el = 22 * RAD) {
  const sa = Math.sin(az), ca = Math.cos(az), se = Math.sin(el), ce = Math.cos(el);
  return {
    az,
    to: ([x, y, z]) => [cx + r * (-sa * x + ca * y), cy - r * (-se * ca * x - se * sa * y + ce * z)],
  };
}
const dot = (d, [x, y], col, size = 11) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });
const sweep = (from, to, n, f) => Array.from({ length: n + 1 }, (_, i) => f(from + (to - from) * i / n));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// Turn v about the unit axis n by angle t.
function turn(v, n, t) {
  const k = n[0] * v[0] + n[1] * v[1] + n[2] * v[2], c = cross(n, v);
  return v.map((vi, i) => vi * Math.cos(t) + c[i] * Math.sin(t) + n[i] * k * (1 - Math.cos(t)));
}

// One globe: the axis it turns about (coral), the path of the state (yellow).
function globe(d, cx, cy, r, { axis, axisLabel, from, angle, fromLabel, toLabel, refs = [] }) {
  const v = view(cx, cy, r), P = v.to, O = P([0, 0, 0]);
  d.circle(cx, cy, r * 2, { strokeWidth: 1.6 });
  const eq = (p) => P([Math.cos(p), Math.sin(p), 0]);
  d.curve(sweep(v.az - Math.PI / 2, v.az + Math.PI / 2, 20, eq), { stroke: d.c.dim, strokeWidth: 1.2 });
  d.curve(sweep(v.az + Math.PI / 2, v.az + 1.5 * Math.PI, 20, eq), { stroke: d.c.dim, strokeWidth: 1, strokeLineDash: [4, 6] });
  for (const [a, label, dx, dy] of refs) {
    const [x, y] = P(a.map((c) => c * 1.3));
    d.line(O[0], O[1], x, y, { stroke: d.c.dim, strokeWidth: 1.2 });
    if (label) d.text(x + dx, y + dy, label, { size: 15, fill: d.c.dim });
  }
  const A = P(axis.map((c) => c * 1.28)), B = P(axis.map((c) => c * -1.28));
  d.line(B[0], B[1], A[0], A[1], { stroke: d.c.no, strokeWidth: 2, strokeLineDash: [7, 6] });
  d.text(A[0] + axisLabel[1], A[1] + axisLabel[2], axisLabel[0], { size: 15, fill: d.c.no });
  const path = sweep(0, angle, 16, (t) => P(turn(from, axis, t)));
  d.curve(path.slice(0, 16), { stroke: d.c.hi, strokeWidth: 2.6, roughness: 0.6 });
  const [x1, y1] = path[14], [x2, y2] = path[16];
  d.arrow(x1, y1, x2, y2, { stroke: d.c.hi, strokeWidth: 2.6, head: 11, roughness: 0.6 });
  const label = (p, [text, dx, dy, anchor = 'middle'], fill) => { if (text) d.text(p[0] + dx, p[1] + dy, text, { size: 19, fill, anchor }); };
  dot(d, path[0], d.c.ink); label(path[0], fromLabel, d.c.ink);
  dot(d, path[16], d.c.hi); label(path[16], toLabel, d.c.hi);
}

const S2 = Math.SQRT1_2;

export default [
  {
    id: 'gate-turns-x-h-s',
    lesson: 'p04-l08',
    after: 'Visualizing on the Bloch sphere',
    title: 'Three gates, three turns of the globe',
    subtitle: 'each gate picks a line to turn about and how far to turn',
    footer: 'lesson p04-l08',
    caption: 'X is a half turn about the x-axis and carries 0 to 1. H is a half turn about the diagonal between x and z and carries 0 to plus. S is a quarter turn about the z-axis.',
    alt: 'Three Bloch spheres side by side. On the first, the X gate turns the state half way round the x-axis, from the north pole, 0, to the south pole, 1. On the second, the H gate turns the state half way round a diagonal axis between x and z, from the north pole to the plus state on the equator. On the third, the S gate turns the plus state a quarter of the way round the z-axis, from the x-axis to the y-axis.',
    draw(d) {
      const cy = 236, r = 88, xs = [160, 405, 650];
      globe(d, xs[0], cy, r, {
        axis: [-1, 0, 0], axisLabel: ['x-axis', 26, -8], from: [0, 0, 1], angle: Math.PI,
        fromLabel: ['0', -14, -18], toLabel: ['1', -14, 30],
      });
      globe(d, xs[1], cy, r, {
        axis: [S2, 0, S2], axisLabel: ['diagonal', -18, -22], from: [0, 0, 1], angle: -Math.PI,
        fromLabel: ['0', 14, -18], toLabel: ['plus', -14, 6, 'end'],
      });
      globe(d, xs[2], cy, r, {
        axis: [0, 0, 1], axisLabel: ['z-axis', 34, 6], from: [1, 0, 0], angle: Math.PI / 2,
        fromLabel: ['plus', -14, 6, 'end'], toLabel: ['y-axis', 6, -20],
        refs: [[[0, 1, 0], '', 0, 0]],
      });
      const notes = [['X', 'half turn about x', '0 goes to 1'], ['H', 'half turn about the diagonal', '0 goes to plus'], ['S', 'quarter turn about z', 'plus goes to the y-axis']];
      notes.forEach(([g, how, what], i) => {
        d.text(xs[i], 386, g, { size: 30, fill: d.c.hi });
        d.text(xs[i], 412, how, { size: 17 });
        d.text(xs[i], 435, what, { size: 15, fill: d.c.dim });
      });
    },
  },
];
