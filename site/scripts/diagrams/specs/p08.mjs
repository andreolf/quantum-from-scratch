// Phase 8: Grover's search. See ../build.mjs for how these are drawn and placed.
const dot = (d, x, y, col, size = 13) => d.circle(x, y, size, { stroke: col, fill: col, fillStyle: 'solid' });

export default [
  {
    id: 'grover-n4-mean-flip',
    lesson: 'p08-l03',
    after: 'Example',
    title: 'Four items: one flip finds it',
    subtitle: 'the four amplitudes before the oracle, after it, and after the flip',
    footer: 'lesson p08-l03',
    caption: 'The oracle turns the marked amplitude from 1/2 to -1/2, which pulls the mean down to 1/4. Reflecting every bar about that mean sends the other three to 0 and the marked one to 1.',
    alt: 'Three bar charts of the four amplitudes in Grover search on four items. First, all four bars are at one half. Second, after the oracle, three bars are at one half and the marked bar is at minus one half, with a dashed line showing the mean at one quarter. Third, after reflecting about the mean, three bars are at 0 and the marked bar is at 1.',
    draw(d) {
      const base = 318, unit = 140, bw = 32, gap = 12, px = [58, 308, 558];
      const Y = (v) => base - unit * v;
      const bx = (p, k) => px[p] + k * (bw + gap);
      const span = 4 * bw + 3 * gap;
      const heads = ['1. start', '2. oracle marks one', '3. flip about the mean'];
      const sets = [[0.5, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, -0.5], [0, 0, 0, 1]];
      sets.forEach((vals, p) => {
        d.text(px[p] + span / 2, 126, heads[p], { size: 18, fill: d.c.ink });
        d.line(px[p] - 14, base, px[p] + span + 14, base, { stroke: d.c.dim, strokeWidth: 1.5 });
        vals.forEach((v, k) => {
          const marked = k === 3 && p > 0, col = marked ? (v < 0 ? d.c.no : d.c.hi) : d.c.ink;
          if (v === 0) return d.line(bx(p, k), base, bx(p, k) + bw, base, { stroke: d.c.ink, strokeWidth: 3 });
          d.rect(bx(p, k), Math.min(Y(v), base), bw, Math.abs(unit * v), { stroke: col, fill: col, hachureGap: 6 });
        });
        if (p < 2) d.arrow(px[p] + span + 26, 250, px[p + 1] - 26, 250, { stroke: d.c.dim, strokeWidth: 1.6, head: 10 });
      });
      d.text(px[0] + span / 2, Y(0.5) - 14, 'all at 1/2', { size: 18 });
      d.text(px[1] + (3 * bw + 2 * gap) / 2, Y(0.5) - 14, '1/2', { size: 18 });
      d.text(bx(1, 3) + bw / 2, Y(-0.5) + 26, '-1/2', { size: 18, fill: d.c.no });
      d.dashed(px[1] - 14, Y(0.25), px[1] + span + 14, Y(0.25), { stroke: d.c.hi });
      d.text(px[1] - 20, Y(0.25) + 5, 'mean', { size: 15, fill: d.c.hi, anchor: 'end' });
      d.text(px[1] + 10, base + 30, 'mean = 1/4', { size: 16, fill: d.c.hi, anchor: 'start' });
      d.text(bx(2, 1) + bw / 2, base - 14, '0    0    0', { size: 18 });
      d.text(bx(2, 3) + bw / 2, Y(1) - 10, '1', { size: 24, fill: d.c.hi });
      d.text(px[2] - 10, 372, 'new = 2 × mean - old', { size: 17, fill: d.c.dim, anchor: 'start' });
      d.text(px[2] - 10, 404, '2 × 1/4 - (-1/2) = 1', { size: 19, fill: d.c.hi, anchor: 'start' });
      d.text(px[0] - 14, 404, 'the marked item is the last bar', { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
  {
    id: 'grover-n4-overshoot-cycle',
    lesson: 'p08-l06',
    after: 'Example',
    title: 'Four items: one round, then stop',
    subtitle: 'chance of reading the marked item after each Grover round',
    footer: 'lesson p08-l06',
    caption: 'With four items the chance starts at 25%, reaches 100% after one round and is back to 25% after a second. Extra rounds do not help: the chance keeps swinging down and up.',
    alt: 'A graph of the chance of finding the marked item among four against the number of Grover rounds. The curve is a wave. Dots mark whole rounds: 25 percent with no rounds, 100 percent after one round, 25 percent after two rounds and 25 percent after three rounds. Between two and three rounds the curve touches zero before rising again.',
    draw(d) {
      const x0 = 150, step = 165, y0 = 382, y1 = 172;
      const X = (k) => x0 + step * k, Y = (v) => y0 - (y0 - y1) * v;
      const P = (k) => Math.sin((k + 0.5) * Math.PI / 3) ** 2;
      d.line(80, y0, 760, y0, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.line(80, y0, 80, y1 - 20, { stroke: d.c.dim, strokeWidth: 1.5 });
      d.text(70, y0 + 5, '0%', { size: 15, fill: d.c.dim, anchor: 'end' });
      d.text(70, Y(1) + 5, '100%', { size: 15, fill: d.c.dim, anchor: 'end' });
      d.dashed(80, Y(1), 760, Y(1), { strokeWidth: 1 });
      d.curve(Array.from({ length: 56 }, (_, i) => { const k = -0.25 + i * 3.7 / 55; return [X(k), Y(P(k))]; }), { stroke: d.c.dim, strokeWidth: 2 });
      const cols = [d.c.ink, d.c.hi, d.c.no, d.c.no];
      ['0 rounds', '1 round', '2 rounds', '3 rounds'].forEach((s, k) => {
        d.line(X(k), y0 - 5, X(k), y0 + 5, { stroke: d.c.dim, strokeWidth: 1.2 });
        d.text(X(k), y0 + 28, s, { size: 17, fill: k === 1 ? d.c.hi : d.c.dim });
        dot(d, X(k), Y(P(k)), cols[k]);
      });
      d.text(X(0) - 14, Y(0.25) - 14, '25%', { size: 20, anchor: 'end' });
      d.text(X(1), Y(1) - 20, '100%: stop here', { size: 21, fill: d.c.hi });
      d.text(X(2) + 16, Y(0.25) - 12, '25%, overshot', { size: 20, fill: d.c.no, anchor: 'start' });
      d.text(X(3) + 16, Y(0.25) + 28, '25%', { size: 20, fill: d.c.no, anchor: 'start' });
      d.lines(540, 204, ['more rounds are', 'not better'], { size: 17, fill: d.c.no, anchor: 'start' });
    },
  },
  {
    id: 'grover-practice-map',
    lesson: 'p08-l11',
    title: 'Phase 8 in eight problems',
    subtitle: 'each problem in this practice set and the lesson it comes from',
    footer: 'lesson p08-l11',
    caption: 'Eight problems, one per idea of the phase. If one of them will not come out, the card says which lesson to read again.',
    alt: 'Eight cards, one for each practice problem, with the lesson it draws on. 1 rotation angle, lesson 8.4. 2 oracle and diffusion, lessons 8.2 and 8.3. 3 multiple solutions, lesson 8.8. 4 overshooting, lesson 8.6. 5 lower bound, lesson 8.9. 6 keys and hashes, lesson 8.10. 7 misconceptions, lesson 8.7. 8 circuit depth, lesson 8.3.',
    draw(d) {
      const cards = [
        ['Rotation', 'angle', 'lesson 8.4'], ['Oracle and', 'diffusion', 'lessons 8.2, 8.3'], ['Multiple', 'solutions', 'lesson 8.8'], ['Overshooting', '', 'lesson 8.6'],
        ['Lower', 'bound', 'lesson 8.9'], ['Keys and', 'hashes', 'lesson 8.10'], ['Misconceptions', '', 'lesson 8.7'], ['Circuit', 'depth', 'lesson 8.3'],
      ];
      const w = 166, h = 132, gx = 18, x0 = 41, ys = [118, 268];
      cards.forEach(([a, b, les], k) => {
        const x = x0 + (k % 4) * (w + gx), y = ys[Math.floor(k / 4)];
        d.rect(x, y, w, h, { stroke: d.c.ink, strokeWidth: 1.8 });
        d.text(x + 16, y + 36, String(k + 1), { size: 26, fill: d.c.hi, anchor: 'start' });
        d.text(x + 16, y + 68, a, { size: 19, anchor: 'start' });
        if (b) d.text(x + 16, y + 92, b, { size: 19, anchor: 'start' });
        d.text(x + 16, y + 118, les, { size: 14, fill: d.c.dim, anchor: 'start' });
      });
      d.text(400, 432, 'stuck on one? go back to the lesson on its card', { size: 16, fill: d.c.dim });
    },
  },
];
