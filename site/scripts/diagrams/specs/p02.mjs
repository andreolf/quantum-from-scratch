// Phase 2: linear algebra. See ../build.mjs for how these are drawn and placed.

export default [
  {
    id: 'linalg-practice-map',
    lesson: 'p02-l15',
    after: 'Practice problems',
    title: 'Ten problems, one for every tool',
    subtitle: 'which idea from Phase 2 each practice problem checks',
    footer: 'lesson p02-l15',
    caption: 'The ten problems walk through the phase in order: vectors, inner products, matrices, eigenvalues, Dirac notation, tensor products and projectors.',
    alt: 'A row of ten numbered circles, one per practice problem, grouped by topic. Problem 1 is vectors, problem 2 the inner product, problems 3 to 5 matrices, problem 6 eigenvalues, problem 7 Dirac notation, problem 8 the tensor product, and problems 9 and 10 projectors. A note says to try each one before looking at the answers further down the page.',
    draw(d) {
      const X = (n) => 90 + 70 * (n - 1), cy = 262, R = 23;
      for (let n = 1; n <= 10; n++) {
        d.circle(X(n), cy, R * 2, { strokeWidth: 1.8 });
        d.text(X(n), cy + 7, String(n), { size: 21 });
      }
      // [first problem, last problem, name, plain words, above?]
      const groups = [
        [1, 1, 'vectors', 'arrows', true],
        [2, 2, 'inner product', 'same direction or not', false],
        [3, 5, 'matrices', 'machines that turn vectors', true],
        [6, 6, 'eigenvalues', 'possible readings', false, -16],
        [7, 7, 'Dirac notation', 'kets and bras', true],
        [8, 8, 'tensor product', 'combining qubits', false, 16],
        [9, 10, 'projectors', 'keep one direction', true],
      ];
      for (const [a, b, name, plain, up, dx = 0] of groups) {
        const x1 = X(a) - R + 2, x2 = X(b) + R - 2, mid = (X(a) + X(b)) / 2, s = up ? -1 : 1;
        const yb = cy + s * (R + 16);
        d.poly([[x1, yb - s * 8], [x1, yb], [x2, yb], [x2, yb - s * 8]], { stroke: d.c.dim, strokeWidth: 1.5 });
        d.line(mid, yb, mid, yb + s * 14, { stroke: d.c.dim, strokeWidth: 1.5 });
        if (up) {
          d.text(mid, yb - 48, name, { size: 20 });
          d.text(mid, yb - 25, plain, { size: 14, fill: d.c.dim });
        } else {
          d.text(mid + dx, yb + 38, name, { size: 20 });
          d.text(mid + dx, yb + 60, plain, { size: 14, fill: d.c.dim });
        }
      }
      d.text(400, 428, 'try each one first: the answers are further down the page', { size: 18, fill: d.c.hi });
    },
  },
];
