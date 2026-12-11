// Phase 14: post-quantum cryptography. See ../build.mjs for how these are drawn and placed.

// A box with one or two centred lines of text.
function box(d, x, y, w, h, label, o = {}) {
  const { stroke = d.c.ink, size = 18, fill = stroke, sub, subFill = d.c.dim, subSize = 15, ...rest } = o;
  d.rect(x, y, w, h, { stroke, ...rest });
  if (sub) {
    d.text(x + w / 2, y + h / 2 - 3, label, { size, fill });
    d.text(x + w / 2, y + h / 2 + subSize + 4, sub, { size: subSize, fill: subFill });
  } else d.text(x + w / 2, y + h / 2 + size * 0.34, label, { size, fill });
}
const dot = (d, x, y, col, dia = 12) => d.circle(x, y, dia, { stroke: col, fill: col, fillStyle: 'solid' });
const tick = (d, x, y, col) => d.poly([[x - 9, y], [x - 2, y + 8], [x + 11, y - 10]], { stroke: col, strokeWidth: 2.6 });
const cross = (d, x, y, col) => { d.line(x - 8, y - 8, x + 8, y + 8, { stroke: col, strokeWidth: 2.6 }); d.line(x - 8, y + 8, x + 8, y - 8, { stroke: col, strokeWidth: 2.6 }); };

export default [
  {
    id: 'tls-handshake-three-steps',
    lesson: 'p14-l01',
    after: 'HTTPS and TLS',
    title: 'A secure web page in three steps',
    subtitle: 'what your browser and the server do in a few hundred milliseconds',
    footer: 'lesson p14-l01',
    caption: 'Public-key cryptography is only used for the first two steps. Step 2 is the one a quantum computer running Shor\'s algorithm would break.',
    alt: 'A browser on the left and a server on the right with three arrows between them. Step 1: the server shows its certificate, signed by an authority the browser trusts. Step 2: both agree on a shared secret using RSA or ECDHE, marked as the step Shor\'s algorithm breaks. Step 3: AES with that secret protects everything else.',
    draw(d) {
      const L = 172, R = 628;
      d.rect(40, 120, 120, 300, { stroke: d.c.ink });
      d.lines(100, 264, ['your', 'browser'], { size: 20 });
      d.rect(640, 120, 120, 300, { stroke: d.c.ink });
      d.text(700, 276, 'server', { size: 20 });
      // step 1
      d.text(400, 150, '1. server shows its certificate', { size: 20 });
      d.arrow(R, 166, L, 166, { stroke: d.c.ink, strokeWidth: 2 });
      d.text(400, 190, 'signed by an authority your browser trusts', { size: 15, fill: d.c.dim });
      // step 2
      d.text(400, 248, '2. both agree on a shared secret', { size: 20, fill: d.c.no });
      d.arrow(L + 6, 264, R, 264, { stroke: d.c.no, strokeWidth: 2 });
      d.arrow(R - 6, 264, L, 264, { stroke: d.c.no, strokeWidth: 2 });
      d.text(400, 288, "RSA or ECDHE: the step Shor's algorithm breaks", { size: 15, fill: d.c.no });
      // step 3
      d.text(400, 346, '3. AES with that secret from here on', { size: 20, fill: d.c.hi });
      d.arrow(L + 6, 362, R, 362, { stroke: d.c.hi, strokeWidth: 3.2 });
      d.arrow(R - 6, 362, L, 362, { stroke: d.c.hi, strokeWidth: 3.2 });
      d.text(400, 388, 'passwords, pages, images: fast symmetric encryption', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'rsa-toy-roundtrip',
    lesson: 'p14-l02',
    after: 'Toy example',
    title: 'RSA with small numbers',
    subtitle: 'lock with the public key, unlock with the private key',
    footer: 'lesson p14-l02',
    caption: 'Anyone can lock the message 123 with the public numbers 3233 and 17. Only the holder of 2753 gets it back, and 2753 can be worked out by whoever splits 3233 into 61 × 53.',
    alt: 'The toy RSA example as a flow. The message 123 goes into a lock box that uses the public key, 3233 and 17, and comes out as 855. That goes into an unlock box that uses the private key, 2753, and comes out as 123 again. A note says 3233 is 61 times 53, two secret primes, and whoever finds them can work out 2753.',
    draw(d) {
      const y = 262;
      d.text(260, 132, 'public key', { size: 16, fill: d.c.dim });
      d.text(260, 162, '3233 and 17', { size: 24 });
      d.arrow(260, 174, 260, 218, { stroke: d.c.dim, strokeWidth: 1.5, head: 9 });
      d.text(540, 132, 'private key', { size: 16, fill: d.c.dim });
      d.text(540, 162, '2753', { size: 24, fill: d.c.hi });
      d.arrow(540, 174, 540, 218, { stroke: d.c.hi, strokeWidth: 1.5, head: 9 });
      box(d, 195, 226, 130, 72, 'lock', { size: 22 });
      box(d, 475, 226, 130, 72, 'unlock', { size: 22, stroke: d.c.hi });
      d.text(92, y + 11, '123', { size: 32 });
      d.text(400, y + 11, '855', { size: 32, fill: d.c.dim });
      d.text(708, y + 11, '123', { size: 32, fill: d.c.hi });
      d.arrow(130, y, 186, y); d.arrow(334, y, 362, y); d.arrow(438, y, 466, y); d.arrow(614, y, 670, y, { stroke: d.c.hi });
      d.text(92, y + 44, 'message', { size: 15, fill: d.c.dim });
      d.text(400, y + 44, 'scrambled', { size: 15, fill: d.c.dim });
      d.text(708, y + 44, 'message again', { size: 15, fill: d.c.dim });
      d.text(400, 372, '3233 = 61 × 53, two primes kept secret', { size: 20 });
      d.text(400, 410, 'whoever finds 61 and 53 can work out 2753', { size: 20, fill: d.c.no });
    },
  },
  {
    id: 'dh-toy-exchange',
    lesson: 'p14-l03',
    after: 'Toy example',
    title: 'Diffie-Hellman with small numbers',
    subtitle: 'agreed in the open beforehand: the prime 23 and the base 5',
    footer: 'lesson p14-l03',
    caption: 'Alice and Bob only ever send 8 and 19, yet both end up with the key 2. Eve hears everything sent and still lacks a secret number to finish the sum.',
    alt: 'Alice on the left keeps the secret number 6 and Bob on the right keeps 15. Alice sends 8 to Bob and Bob sends 19 to Alice. Alice combines 19 with her 6 and Bob combines 8 with his 15, and both get the shared key 2. Eve in the middle sees 23, 5, 8 and 19 but neither 6 nor 15.',
    draw(d) {
      const A = 125, B = 675;
      d.text(A, 132, 'Alice', { size: 24 }); d.text(B, 132, 'Bob', { size: 24 });
      box(d, A - 80, 146, 160, 62, 'secret: 6', { size: 20 });
      box(d, B - 80, 146, 160, 62, 'secret: 15', { size: 20 });
      d.text(400, 160, 'sends 8', { size: 20 });
      d.arrow(A + 92, 176, B - 92, 176);
      d.text(400, 228, 'sends 19', { size: 20 });
      d.arrow(B - 92, 244, A + 92, 244);
      d.lines(A, 262, ['19 with her 6', 'gives'], { size: 16, fill: d.c.dim });
      d.lines(B, 262, ['8 with his 15', 'gives'], { size: 16, fill: d.c.dim });
      for (const x of [A, B]) {
        d.circle(x, 352, 96, { stroke: d.c.hi, strokeWidth: 2.2 });
        d.text(x, 346, 'key', { size: 16, fill: d.c.hi }); d.text(x, 376, '2', { size: 28, fill: d.c.hi });
      }
      d.dashed(A + 56, 352, B - 56, 352, { stroke: d.c.hi });
      d.text(400, 340, 'same key, never sent', { size: 16, fill: d.c.hi });
      d.text(400, 292, 'Eve hears 23, 5, 8 and 19', { size: 19, fill: d.c.no });
      d.text(400, 398, 'without 6 or 15 she must undo the scramble', { size: 16, fill: d.c.no });
      d.text(400, 422, 'easy at this size, hopeless with real 2048-bit primes', { size: 15, fill: d.c.dim });
    },
  },
  {
    id: 'ecc-curve-mod-97-dots',
    lesson: 'p14-l04',
    after: 'Point addition formulas',
    title: 'On a computer the curve is a set of dots',
    subtitle: 'every point of y squared = x cubed + x + 6, wrapping at 97',
    footer: 'lesson p14-l04',
    caption: 'With whole numbers that wrap round at 97 the smooth curve becomes scattered dots, still mirrored top to bottom. Doubling P = (3, 6) with the same rule lands on (21, 49).',
    alt: 'A square grid from 0 to 96 in each direction dotted with every point that satisfies y squared equals x cubed plus x plus 6 modulo 97. The dots look scattered but are symmetric about a horizontal mirror line through the middle. The point P at 3, 6 and its double 2P at 21, 49 are highlighted.',
    draw(d) {
      const x0 = 262, yb = 418, s = 3.05, side = 97 * s;
      const px = (x) => x0 + x * s, py = (y) => yb - y * s;
      d.rect(x0 - 6, yb - side - 2, side + 10, side + 10, { stroke: d.c.dim, strokeWidth: 1.2 });
      d.dashed(x0 - 6, py(48.5), x0 + side + 4, py(48.5), { stroke: d.c.dim });
      for (let x = 0; x < 97; x++) for (let y = 0; y < 97; y++) {
        if ((y * y - (x * x * x + x + 6)) % 97 === 0 && !(x === 3 && y === 6) && !(x === 21 && y === 49)) dot(d, px(x), py(y), d.c.ink, 4.5);
      }
      dot(d, px(3), py(6), d.c.hi, 13); dot(d, px(21), py(49), d.c.hi, 13);
      d.line(px(3) - 10, py(6), 236, py(6), { stroke: d.c.hi, strokeWidth: 1.4 });
      d.text(228, py(6) + 7, 'P = (3, 6)', { size: 20, fill: d.c.hi, anchor: 'end' });
      d.line(px(21) - 10, py(49) - 2, 236, py(49) - 14, { stroke: d.c.hi, strokeWidth: 1.4 });
      d.text(228, py(49) - 8, '2P = (21, 49)', { size: 20, fill: d.c.hi, anchor: 'end' });
      d.lines(228, py(49) + 20, ['P added to itself', 'by the tangent rule'], { size: 15, fill: d.c.dim, anchor: 'end' });
      d.text(x0 - 12, yb + 6, '0', { size: 14, fill: d.c.dim, anchor: 'end' });
      d.text(x0 - 12, yb - side + 12, '96', { size: 14, fill: d.c.dim, anchor: 'end' });
      d.text(x0 + side, yb + 24, '96', { size: 14, fill: d.c.dim });
      const tx = 582;
      d.text(tx, py(48.5) + 5, 'mirror line', { size: 15, fill: d.c.dim, anchor: 'start' });
      d.lines(tx, 150, ['no smooth line', 'any more, only', 'separate dots'], { size: 19, anchor: 'start', lead: 27 });
      d.lines(tx, 330, ['every dot still', 'has a twin across', 'the mirror line'], { size: 16, fill: d.c.dim, anchor: 'start', lead: 23 });
    },
  },
  {
    id: 'ecc-double-and-add-13g',
    lesson: 'p14-l05',
    after: 'Scalar multiplication',
    title: 'Reaching 13G by doubling',
    subtitle: 'the toy curve from the lesson, starting at G = (3, 6)',
    footer: 'lesson p14-l05',
    caption: 'Double three times to get 2G, 4G and 8G, then add the ones that make 13. A 256-bit number needs about 256 doublings, not an astronomical number of single hops.',
    alt: 'Four boxes in a row: G at 3, 6, then 2G at 21, 49, then 4G at 47, 59, then 8G at 15, 96, each reached by doubling the one before. G, 4G and 8G are marked use and 2G is marked skip because 13 is 8 plus 4 plus 1. Lines from the three used boxes meet in a box reading 13G equals 45, 44.',
    draw(d) {
      const xs = [50, 240, 430, 620], w = 130, y = 158, h = 66;
      const pts = [['G', '(3, 6)', true], ['2G', '(21, 49)', false], ['4G', '(47, 59)', true], ['8G', '(15, 96)', true]];
      pts.forEach(([name, xy, use], i) => {
        const col = use ? d.c.hi : d.c.dim;
        d.rect(xs[i], y, w, h, { stroke: col, strokeLineDash: use ? undefined : [6, 7] });
        d.text(xs[i] + w / 2, y + 28, name, { size: 22, fill: col });
        d.text(xs[i] + w / 2, y + 53, xy, { size: 16, fill: use ? d.c.ink : d.c.dim });
        d.text(xs[i] + w / 2, y - 14, use ? 'use' : 'skip', { size: 16, fill: col });
        if (i < 3) {
          d.arrow(xs[i] + w + 8, y + h / 2, xs[i + 1] - 8, y + h / 2, { stroke: d.c.ink, strokeWidth: 1.8, head: 9 });
          d.text(xs[i] + w + 30, y + h / 2 - 12, '× 2', { size: 15 });
        }
      });
      const bx = 255, by = 338, bw = 290, bh = 66;
      d.rect(bx, by, bw, bh, { stroke: d.c.hi, strokeWidth: 2.4 });
      d.text(bx + bw / 2, by + 43, '13G = (45, 44)', { size: 28, fill: d.c.hi });
      d.arrow(xs[0] + w / 2, y + h + 6, bx + 50, by - 8, { stroke: d.c.hi, strokeWidth: 1.6, head: 10 });
      d.arrow(xs[2] + w / 2, y + h + 6, bx + 170, by - 8, { stroke: d.c.hi, strokeWidth: 1.6, head: 10 });
      d.arrow(xs[3] + w / 2, y + h + 6, bx + 245, by - 8, { stroke: d.c.hi, strokeWidth: 1.6, head: 10 });
      d.text(400, 290, 'add', { size: 16, fill: d.c.hi });
      d.lines(128, 356, ['13 = 8 + 4 + 1', 'so 13G = 8G + 4G + G'], { size: 16, anchor: 'middle', lead: 24 });
      d.lines(668, 356, ['3 doublings and', '2 additions'], { size: 16, fill: d.c.dim, lead: 24 });
    },
  },
  {
    id: 'ssh-key-size-rsa-vs-ed25519',
    lesson: 'p14-l06',
    after: 'SSH keys',
    title: 'Same strength, a twelfth of the size',
    subtitle: 'public key size at 128-bit security, drawn to scale',
    footer: 'lesson p14-l06',
    caption: 'An Ed25519 public key is 32 bytes where RSA-3072 needs 384 for the same security. That is why elliptic curves took over, and both still fall to Shor\'s algorithm.',
    alt: 'Two horizontal bars drawn to scale. The RSA-3072 public key is 384 bytes, a long bar. The Ed25519 public key is 32 bytes, a bar one twelfth as long, labelled 12 times smaller and 10 times faster. A note says both are still vulnerable to Shor\'s algorithm.',
    draw(d) {
      const x0 = 70, u = 1.7;
      d.text(x0, 148, 'RSA-3072', { size: 22, anchor: 'start' });
      d.text(x0 + 384 * u, 148, '384 bytes', { size: 20, anchor: 'end' });
      d.rect(x0, 160, 384 * u, 62, { stroke: d.c.ink, fill: d.c.dim });
      d.text(x0, 276, 'Ed25519', { size: 22, fill: d.c.hi, anchor: 'start' });
      d.rect(x0, 288, 32 * u, 62, { stroke: d.c.hi, fill: d.c.hi });
      d.text(x0 + 32 * u + 22, 316, '32 bytes', { size: 20, fill: d.c.hi, anchor: 'start' });
      d.text(x0 + 32 * u + 22, 344, '12× smaller, 10× faster', { size: 18, anchor: 'start' });
      d.text(x0, 412, "both are still broken by Shor's algorithm", { size: 19, fill: d.c.no, anchor: 'start' });
    },
  },
  {
    id: 'rsa2048-factoring-work-two-machines',
    lesson: 'p14-l07',
    after: 'The factoring problem',
    title: 'One job, two very different bills',
    subtitle: 'steps to factor RSA-2048; bar length = digits in the step count',
    footer: 'lesson p14-l07 · quantum figures from Gidney 2025',
    caption: 'The best ordinary method needs about 2^112 steps. Shor\'s algorithm needs roughly a billion gates, but on a machine with under a million physical qubits that nobody has built yet.',
    alt: 'Two bars whose length is the number of digits in the count of steps needed to factor an RSA-2048 number. The ordinary computer using the general number field sieve needs about 2 to the power 112 operations, a long bar marked infeasible. A quantum computer running Shor\'s algorithm needs roughly a billion gates, a bar less than a third as long, with a note that it needs under a million physical qubits while today\'s machines have about 1,000.',
    draw(d) {
      const x0 = 60, u = 19.5;
      d.text(x0, 146, 'ordinary computer, best known method', { size: 20, anchor: 'start' });
      d.rect(x0, 158, 34 * u, 56, { stroke: d.c.no, fill: d.c.no });
      d.text(x0, 240, 'about 2^112 operations: infeasible', { size: 18, fill: d.c.no, anchor: 'start' });
      d.text(x0, 300, "quantum computer, Shor's algorithm", { size: 20, fill: d.c.hi, anchor: 'start' });
      d.rect(x0, 312, 10 * u, 56, { stroke: d.c.hi, fill: d.c.hi });
      d.text(x0, 394, 'roughly a billion gates', { size: 18, fill: d.c.hi, anchor: 'start' });
      d.lines(x0 + 10 * u + 40, 334, ['needs under a million physical qubits', 'today: about 1,000'], { size: 17, anchor: 'start', lead: 26 });
      d.text(x0, 430, 'each extra digit means ten times more work', { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
  {
    id: 'ecc-vs-rsa-quantum-cost',
    lesson: 'p14-l08',
    after: 'Resource estimates for ECDLP',
    title: 'Shorter keys are easier for Shor',
    subtitle: 'RSA-2048 against a 256-bit elliptic curve, bars to scale',
    footer: 'lesson p14-l08 · Babbush et al. 2026, Gidney 2025',
    caption: 'The 256-bit curve is the stronger of the two against ordinary computers, yet it needs about half as many qubits to break, because Shor\'s cost follows the key length.',
    alt: 'Two pairs of bars. On the left, strength against ordinary computers: RSA-2048 has 112-bit security and the 256-bit elliptic curve has 128-bit security, so the curve is stronger. On the right, physical qubits Shor\'s algorithm needs: under 1 million for RSA-2048 and fewer than 500,000 for the curve, so the curve falls first.',
    draw(d) {
      const r1 = 196, r2 = 306, bh = 46;
      d.text(40, r1 + 30, 'RSA-2048', { size: 19, anchor: 'start' });
      d.lines(40, r2 + 20, ['256-bit', 'curve'], { size: 19, anchor: 'start', lead: 23 });
      // left panel: classical security, 1.45 px per bit
      const lx = 150, lu = 1.45;
      d.lines(lx, 132, ['against ordinary computers', '(bits of security)'], { size: 16, fill: d.c.dim, anchor: 'start', lead: 21 });
      d.rect(lx, r1, 112 * lu, bh, { stroke: d.c.ink, fill: d.c.dim });
      d.text(lx + 112 * lu + 12, r1 + 30, '112', { size: 20, anchor: 'start' });
      d.rect(lx, r2, 128 * lu, bh, { stroke: d.c.ink, fill: d.c.dim });
      d.text(lx + 128 * lu + 12, r2 + 30, '128', { size: 20, anchor: 'start' });
      d.text(lx, r2 + bh + 28, 'stronger', { size: 16, anchor: 'start' });
      d.dashed(410, 120, 410, 400);
      // right panel: physical qubits, 300 px per million
      const rx = 440, ru = 300;
      d.lines(rx, 132, ['against a quantum computer', "(physical qubits Shor needs)"], { size: 16, fill: d.c.dim, anchor: 'start', lead: 21 });
      d.rect(rx, r1, 1 * ru, bh, { stroke: d.c.ink, fill: d.c.dim });
      d.text(rx, r1 + bh + 24, 'under 1 million', { size: 18, anchor: 'start' });
      d.rect(rx, r2, 0.5 * ru, bh, { stroke: d.c.hi, fill: d.c.hi });
      d.text(rx + 0.5 * ru + 22, r2 + 30, 'falls first', { size: 18, fill: d.c.hi, anchor: 'start' });
      d.text(rx, r2 + bh + 28, 'fewer than 500,000', { size: 18, fill: d.c.hi, anchor: 'start' });
    },
  },
  {
    id: 'quantum-crypto-myths-corrected',
    lesson: 'p14-l11',
    title: 'Four myths, corrected',
    subtitle: 'what people say about quantum computers and encryption',
    footer: 'lesson p14-l11',
    caption: 'The threat is real but narrower and further off than the headlines suggest. The reason to migrate now is that data recorded today can be decrypted later.',
    alt: 'Four myths on the left, each crossed, with the correction on the right, each ticked. All encryption dies: only public-key locks, RSA, Diffie-Hellman and elliptic curves. AES is broken: AES-256 keeps 128-bit security. It happens next year: most experts say 2035 to 2050 or later. Quantum-resistant means quantum-proof: it only means no known quantum attack.',
    draw(d) {
      const rows = [
        ['"all encryption dies"', 'only public-key locks:', 'RSA, Diffie-Hellman, elliptic curves'],
        ['"AES is broken"', 'AES-256 keeps', '128-bit security: out of reach'],
        ['"it happens next year"', 'most experts say', '2035 to 2050 or later'],
        ['"resistant means proof"', 'it only means', 'no known quantum attack'],
      ];
      rows.forEach(([myth, t1, t2], i) => {
        const y = 150 + i * 72;
        cross(d, 56, y - 6, d.c.no);
        d.text(84, y, myth, { size: 20, fill: d.c.no, anchor: 'start' });
        d.arrow(346, y - 6, 392, y - 6, { stroke: d.c.dim, strokeWidth: 1.5, head: 9 });
        tick(d, 422, y - 6, d.c.hi);
        d.text(450, y - 10, t1, { size: 16, fill: d.c.dim, anchor: 'start' });
        d.text(450, y + 14, t2, { size: 19, fill: d.c.ink, anchor: 'start' });
      });
      d.text(400, 432, 'real, but not imminent: start migrating now', { size: 17, fill: d.c.hi });
    },
  },
  {
    id: 'lamport-one-secret-per-bit',
    lesson: 'p14-l14',
    after: 'Lamport signatures',
    title: 'Lamport: reveal one secret per hash bit',
    subtitle: '256 pairs of secret strings; the first 8 shown, with example bits',
    footer: 'lesson p14-l14',
    caption: 'The private key is 512 secret strings in 256 pairs. Each bit of the message\'s hash picks which one of a pair to publish, so a signature is 256 revealed strings and the key must never sign twice.',
    alt: 'A grid with eight columns standing for the first 8 of 256 hash bits. The top row shows example hash bits 0, 1, 1, 0, 1, 0, 0, 1. Below are two rows of boxes: the secret used if the bit is 0 and the secret used if the bit is 1. In each column the box matching the bit is highlighted as revealed and the other stays hidden. The signature is the 256 revealed strings.',
    draw(d) {
      const bits = [0, 1, 1, 0, 1, 0, 0, 1], cx0 = 222, gap = 54, w = 40, h = 44, ya = 206, yb = 276;
      d.text(184, 168, 'hash of the message', { size: 16, fill: d.c.dim, anchor: 'end' });
      d.text(184, ya + 28, 'secret for a 0', { size: 16, fill: d.c.dim, anchor: 'end' });
      d.text(184, yb + 28, 'secret for a 1', { size: 16, fill: d.c.dim, anchor: 'end' });
      bits.forEach((b, i) => {
        const cx = cx0 + i * gap;
        d.text(cx, 170, String(b), { size: 24 });
        for (const [row, yy] of [[0, ya], [1, yb]]) {
          const on = b === row;
          d.rect(cx - w / 2, yy, w, h, on ? { stroke: d.c.hi, fill: d.c.hi } : { stroke: d.c.dim, strokeWidth: 1.3, strokeLineDash: [5, 6] });
        }
      });
      const ex = cx0 + 8 * gap;
      d.text(ex + 4, 170, '...', { size: 24, fill: d.c.dim });
      d.text(ex + 4, ya + 30, '...', { size: 24, fill: d.c.dim });
      d.text(ex + 4, yb + 30, '...', { size: 24, fill: d.c.dim });
      d.lines(ex + 40, ya + 34, ['256', 'columns', 'in all'], { size: 15, fill: d.c.dim, anchor: 'start', lead: 20 });
      d.text(60, 368, 'yellow = revealed: these 256 strings are the signature', { size: 18, fill: d.c.hi, anchor: 'start' });
      d.text(60, 398, 'grey = still secret', { size: 18, fill: d.c.dim, anchor: 'start' });
      d.text(60, 428, 'sign a second message and more boxes open: enough to forge', { size: 17, fill: d.c.no, anchor: 'start' });
    },
  },
  {
    id: 'qkd-vs-pqc-agencies',
    lesson: 'p14-l17',
    after: 'What security agencies say',
    title: 'Four agencies, one answer',
    subtitle: 'their words on how to defend against quantum computers',
    footer: 'lesson p14-l17 · quotes from the agency papers linked in the lesson',
    caption: 'All four agencies point to post-quantum cryptography as the main defence. The most any of them allows quantum key distribution is an extra layer on niche point-to-point links.',
    alt: 'Four boxes on the left, one per security agency with a short quote: NCSC in the UK, 2025, the primary mitigation; NSA in the US, more cost effective; ANSSI in France, 2020, by far the preferred way; BSI in Germany, 2024, the clear priority. Arrows from all four lead to a highlighted box on the right labelled PQC, post-quantum cryptography, the main defence. A separate dashed box labelled QKD says niche point-to-point links at most, with no arrows leading to it.',
    draw(d) {
      const rows = [['NCSC, UK, 2025', '"the primary mitigation"'], ['NSA, US', '"more cost effective"'], ['ANSSI, France, 2020', '"by far the preferred way"'], ['BSI, Germany, 2024', '"the clear priority"']];
      const px = 520, pw = 240, py = 128, ph = 150;
      rows.forEach(([who, quote], i) => {
        const y = 118 + i * 78;
        box(d, 40, y, 290, 62, who, { size: 19, sub: quote, subSize: 15 });
        d.arrow(338, y + 31, px - 10, py + 30 + i * 30, { stroke: d.c.hi, strokeWidth: 1.7, head: 10 });
      });
      d.rect(px, py, pw, ph, { stroke: d.c.hi, strokeWidth: 2.6 });
      d.text(px + pw / 2, py + 54, 'PQC', { size: 34, fill: d.c.hi });
      d.text(px + pw / 2, py + 88, 'post-quantum cryptography', { size: 16, fill: d.c.hi });
      d.text(px + pw / 2, py + 120, 'the main defence', { size: 19 });
      d.rect(px, 318, pw, 96, { stroke: d.c.dim, strokeWidth: 1.4, strokeLineDash: [6, 7] });
      d.text(px + pw / 2, 350, 'QKD', { size: 24, fill: d.c.dim });
      d.lines(px + pw / 2, 376, ['at most an extra layer on', 'niche point-to-point links'], { size: 15, fill: d.c.dim, lead: 20 });
    },
  },
  {
    id: 'pqc-practice-set-map',
    lesson: 'p14-l18',
    title: 'The ten exercises at a glance',
    subtitle: 'the whole phase in three steps',
    footer: 'lesson p14-l18',
    caption: 'Exercises 1 and 2 rebuild the old locks by hand, 3 to 5 measure the quantum attack, and 6 to 10 are about the replacement and how to roll it out.',
    alt: 'Three boxes joined by arrows. The old locks: exercise 1, toy RSA, and exercise 2, toy Diffie-Hellman. The quantum attack: exercise 3, Shor period finding, exercise 4, resource estimates, and exercise 5, Grover against AES. The fix: exercise 6, post-quantum standards, exercise 7, harvest now decrypt later, exercise 8, hybrid TLS, exercise 9, QKD against PQC, and exercise 10, migration planning.',
    draw(d) {
      const cols = [
        { x: 40, w: 200, head: 'the old locks', col: d.c.ink, items: ['1. toy RSA', '2. toy Diffie-Hellman'] },
        { x: 270, w: 205, head: 'the quantum attack', col: d.c.no, items: ['3. Shor: period finding', '4. resource estimates', '5. Grover against AES'] },
        { x: 505, w: 255, head: 'the fix', col: d.c.hi, items: ['6. post-quantum standards', '7. harvest now, decrypt later', '8. hybrid TLS', '9. QKD against PQC', '10. migration planning'] },
      ];
      const y = 150, h = 250;
      cols.forEach((c, i) => {
        d.text(c.x + c.w / 2, y - 14, c.head, { size: 21, fill: c.col });
        d.rect(c.x, y, c.w, h, { stroke: c.col, strokeWidth: i === 2 ? 2.4 : 1.8 });
        d.lines(c.x + 14, y + h / 2 + 6 - (c.items.length - 1) * 21, c.items, { size: 16, anchor: 'start', lead: 42 });
        if (i < 2) d.arrow(c.x + c.w + 6, y + h / 2, cols[i + 1].x - 8, y + h / 2, { stroke: d.c.dim, strokeWidth: 1.8, head: 10 });
      });
      d.text(400, 432, 'then take the Phase 14 test', { size: 16, fill: d.c.dim });
    },
  },
];
