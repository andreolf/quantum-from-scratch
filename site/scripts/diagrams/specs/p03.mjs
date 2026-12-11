// Phase 3: the qubit. See ../build.mjs for how these are drawn and placed.
const RAD = Math.PI / 180;

// A sphere seen from slightly above, with the x-axis coming towards the viewer
// on the left and the y-axis going right. to(v) gives screen coordinates.
function view(cx, cy, r, az = 25 * RAD, el = 22 * RAD) {
  const sa = Math.sin(az), ca = Math.cos(az), se = Math.sin(el), ce = Math.cos(el);
  return {
    az,
    to: ([x, y, z]) => [cx + r * (-sa * x + ca * y), cy - r * (-se * ca * x - se * sa * y + ce * z)],
  };
}
const dot = (d, [x, y], col, size = 11) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });
const sweep = (from, to, n, f) => Array.from({ length: n + 1 }, (_, i) => f(from + (to - from) * i / n));

export default [
  {
    id: 'bloch-two-angles',
    lesson: 'p03-l09',
    after: 'Parametrization',
    title: 'Two angles pin down a qubit',
    subtitle: 'theta says how far down the globe, phi how far round',
    footer: 'lesson p03-l09',
    caption: 'Theta is measured down from the north pole and sets the chances of reading 0 or 1. Phi is measured round the equator and sets the phase.',
    alt: 'A sphere with the state 0 at the north pole and 1 at the south pole. An arrow from the centre points to a state on the surface. The angle theta is marked from the north pole down to the arrow, and the angle phi is marked round the equator from the x-axis to the point below the arrow. The plus state sits on the equator on the x-axis.',
    draw(d) {
      const cx = 250, cy = 274, r = 136, v = view(cx, cy, r);
      const P = v.to, th = 58 * RAD, ph = 68 * RAD;
      d.circle(cx, cy, r * 2, { strokeWidth: 1.8 });
      // equator: front half solid, back half dashed
      const eq = (p) => P([Math.cos(p), Math.sin(p), 0]);
      d.curve(sweep(v.az - Math.PI / 2, v.az + Math.PI / 2, 24, eq), { stroke: d.c.dim, strokeWidth: 1.5 });
      d.curve(sweep(v.az + Math.PI / 2, v.az + 1.5 * Math.PI, 24, eq), { stroke: d.c.dim, strokeWidth: 1.2, strokeLineDash: [5, 7] });
      // axes
      const O = P([0, 0, 0]);
      for (const [a, label, dx, dy] of [[[1.42, 0, 0], 'x', -12, 14], [[0, 1.3, 0], 'y', 14, 8], [[0, 0, 1.3], 'z', -14, 8]]) {
        const [x, y] = P(a);
        d.arrow(O[0], O[1], x, y, { stroke: d.c.dim, strokeWidth: 1.4, head: 9 });
        d.text(x + dx, y + dy, label, { size: 16, fill: d.c.dim });
      }
      // the state, and the point on the equator below it
      const s = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
      const S = P(s), F = P([s[0], s[1], 0]);
      d.dashed(S[0], S[1], F[0], F[1]);
      d.dashed(O[0], O[1], F[0], F[1]);
      d.arrow(O[0], O[1], S[0], S[1], { strokeWidth: 2.6 });
      dot(d, S, d.c.ink);
      // theta: from the north pole down to the state
      d.curve(sweep(0, th, 10, (t) => P([0.55 * Math.sin(t) * Math.cos(ph), 0.55 * Math.sin(t) * Math.sin(ph), 0.55 * Math.cos(t)])), { stroke: d.c.hi, strokeWidth: 2.2, roughness: 0.5 });
      const T = P([0.72 * Math.sin(th / 2) * Math.cos(ph), 0.72 * Math.sin(th / 2) * Math.sin(ph), 0.72 * Math.cos(th / 2)]);
      d.text(T[0] + 6, T[1], 'theta', { size: 17, fill: d.c.hi });
      // phi: round the equator from the x-axis
      d.curve(sweep(0, ph, 10, (p) => P([0.5 * Math.cos(p), 0.5 * Math.sin(p), 0])), { stroke: d.c.no, strokeWidth: 2.2, roughness: 0.5 });
      const Fm = P([0.72 * Math.cos(ph * 0.42), 0.72 * Math.sin(ph * 0.42), 0]);
      d.text(Fm[0] + 4, Fm[1] + 32, 'phi', { size: 17, fill: d.c.no });
      // named states
      const N = P([0, 0, 1]), So = P([0, 0, -1]), Pl = P([1, 0, 0]);
      dot(d, N, d.c.ink); d.text(cx + 20, cy - r - 10, '0', { size: 22, anchor: 'start' });
      dot(d, So, d.c.ink); d.text(cx, cy + r + 26, '1', { size: 22 });
      dot(d, Pl, d.c.ink, 9); d.text(Pl[0] + 6, Pl[1] + 26, 'plus', { size: 16, anchor: 'start' });

      const tx = 500;
      d.arrow(tx, 136, tx + 34, 122, { strokeWidth: 2.2, head: 9 });
      d.text(tx + 46, 136, "the qubit's state", { size: 17, anchor: 'start' });
      d.text(tx, 200, 'theta', { size: 26, fill: d.c.hi, anchor: 'start' });
      d.lines(tx, 230, ['how far down from', 'the north pole'], { size: 18, anchor: 'start' });
      d.text(tx, 280, 'sets the chances of 0 and 1', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.text(tx, 340, 'phi', { size: 26, fill: d.c.no, anchor: 'start' });
      d.lines(tx, 370, ['how far round,', 'starting from the x-axis'], { size: 18, anchor: 'start' });
      d.text(tx, 420, 'sets the phase', { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
];
