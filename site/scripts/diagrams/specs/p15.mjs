// Phase 15: capstone. See ../build.mjs for how these are drawn and placed.

// A box with centred lines of text inside.
function box(d, x, y, w, h, lines, { stroke = d.c.ink, size = 17, fill = stroke, lead = size * 1.25 } = {}) {
  d.rect(x, y, w, h, { stroke });
  const y0 = y + h / 2 - ((lines.length - 1) * lead) / 2 + size * 0.35;
  lines.forEach((s, i) => d.text(x + w / 2, y0 + i * lead, s, { size, fill }));
}

export default [
  {
    id: 'teleport-correction-table',
    lesson: 'p15-l01',
    after: 'Why it works',
    title: "Alice's two bits tell Bob what to do",
    subtitle: 'the last step of teleportation, one row per measurement result',
    footer: 'lesson p15-l01',
    caption: 'Alice measures and gets one of four results. She sends the two bits by ordinary message and Bob applies the matching fix. Until the message arrives he cannot finish, which is why nothing here beats the speed of light.',
    alt: "A diagram of the final step of quantum teleportation. On the left a box labelled Alice measures her two qubits and an arrow labelled sends 2 bits points right. On the right a table of four rows shows what Bob applies for each result: 00 nothing, 01 X which is a bit flip, 10 Z which is a phase flip, and 11 X then Z. A note says that after the fix Bob holds Alice's original state.",
    draw(d) {
      box(d, 45, 215, 150, 80, ['Alice'], { size: 24 });
      d.lines(120, 322, ['measures her', 'two qubits'], { size: 15, fill: d.c.dim });
      d.arrow(205, 255, 335, 255, { stroke: d.c.hi, strokeWidth: 2.2 });
      d.text(268, 238, 'sends 2 bits', { size: 17, fill: d.c.hi });
      d.lines(268, 282, ['an ordinary', 'message'], { size: 14, fill: d.c.dim });
      d.text(390, 136, 'result', { size: 15, fill: d.c.dim });
      d.text(500, 136, 'Bob applies', { size: 15, fill: d.c.dim, anchor: 'start' });
      const rows = [['00', 'nothing', d.c.dim], ['01', 'X  (bit flip)', d.c.ink], ['10', 'Z  (phase flip)', d.c.ink], ['11', 'X then Z', d.c.ink]];
      rows.forEach(([bits, fix, col], i) => {
        const y = 150 + i * 60;
        box(d, 355, y, 70, 46, [bits], { stroke: d.c.hi, size: 22 });
        d.arrow(435, y + 23, 485, y + 23, { stroke: d.c.dim, strokeWidth: 1.5, head: 9 });
        d.text(500, y + 30, fix, { size: 21, fill: col, anchor: 'start' });
      });
      d.text(400, 428, "after the fix, Bob holds Alice's original state", { size: 17 });
    },
  },
  {
    id: 'readiness-triage-gmail',
    lesson: 'p15-l03',
    after: 'Example: Gmail',
    title: 'What to migrate first',
    subtitle: "the lesson's Gmail example, sorted by risk",
    footer: 'lesson p15-l03 · dates follow NIST IR 8547',
    caption: 'Key exchange goes first because traffic recorded today can be decrypted later. Signatures follow. AES-256 and SHA-256 stay as they are.',
    alt: 'A three-row triage chart for the Gmail example. Row one, key exchange with ECDHE, is high risk because traffic recorded today can be read later, and it moves first to a hybrid with ML-KEM, which happened in 2024. Row two, signatures with RSA or ECDSA, is medium risk because forgery is only possible once the machine exists, and moves to ML-DSA by about 2030. Row three, AES-256 and SHA-256, is low risk because Grover only halves the key length, so nothing needs to change. A final line says classical-only public-key cryptography is switched off by 2035.',
    draw(d) {
      const rows = [
        ['Key exchange', 'ECDHE (X25519)', 'HIGH', d.c.no, 'recorded today, read later', 'first: hybrid with ML-KEM (2024)', d.c.hi],
        ['Signatures', 'RSA or ECDSA', 'MEDIUM', d.c.ink, 'forged only once the machine exists', 'next: ML-DSA by about 2030', d.c.ink],
        ['AES-256, SHA-256', 'storage and hashing', 'LOW', d.c.dim, 'Grover only halves the key length', 'keep: nothing to migrate', d.c.dim],
      ];
      rows.forEach(([name, algo, risk, col, why, act, actCol], i) => {
        const y = 125 + i * 92;
        d.rect(40, y, 215, 72, { stroke: col, strokeWidth: i === 0 ? 2.4 : 1.8 });
        d.text(147, y + 31, name, { size: 20, fill: col });
        d.text(147, y + 55, algo, { size: 14, fill: d.c.dim });
        d.text(318, y + 43, risk, { size: 20, fill: col });
        d.text(395, y + 29, why, { size: 15, fill: d.c.dim, anchor: 'start' });
        d.text(395, y + 56, act, { size: 18, fill: actCol, anchor: 'start' });
      });
      d.text(318, 116, 'risk', { size: 14, fill: d.c.dim });
      d.dashed(40, 402, 760, 402);
      d.text(400, 432, 'by 2035: classical-only public-key cryptography switched off', { size: 17 });
    },
  },
  {
    id: 'final-review-flow',
    lesson: 'p15-l04',
    after: 'How to use this review',
    title: 'Where the final review fits',
    subtitle: 'optional practice after everything that counts is done',
    footer: 'lesson p15-l04',
    caption: 'Finish the lessons and phase tests, wait about a week, then answer five questions from memory, one from each area. Retake it as often as you like.',
    alt: 'A flow of five boxes from left to right: 193 lessons, 16 phase tests, wait 1 week, 5 questions, check answers. The wait 1 week box is highlighted. A curved arrow from check answers back to 5 questions is labelled retake as often as you like. Lines fan out from the 5 questions box to five topic labels: maths, gates and circuits, algorithms, hardware, software. A note says it is not graded and not needed for the certificate.',
    draw(d) {
      const steps = [[['193', 'lessons'], d.c.ink], [['16 phase', 'tests'], d.c.ink], [['wait', '1 week'], d.c.hi], [['5', 'questions'], d.c.ink], [['check', 'answers'], d.c.ink]];
      const X = (i) => 35 + i * 150, w = 126, y = 165, h = 72;
      steps.forEach(([lines, col], i) => {
        box(d, X(i), y, w, h, lines, { stroke: col, size: 18 });
        if (i < 4) d.arrow(X(i) + w + 3, y + h / 2, X(i + 1) - 4, y + h / 2, { stroke: d.c.dim, strokeWidth: 1.6, head: 9 });
      });
      // retake loop, from "check answers" back to "5 questions"
      const a = X(4) + w / 2, b = X(3) + w / 2;
      d.curve([[a, y - 4], [a - 30, y - 30], [b + 30, y - 30], [b + 6, y - 8]], { stroke: d.c.hi, strokeWidth: 1.8 });
      d.arrow(b + 12, y - 14, b + 4, y - 5, { stroke: d.c.hi, strokeWidth: 1.8, head: 9 });
      d.text((a + b) / 2, y - 40, 'retake as often as you like', { size: 15, fill: d.c.hi });
      // one question per area
      const topics = ['maths', 'gates and circuits', 'algorithms', 'hardware', 'software'];
      const tx = [95, 255, 425, 570, 700];
      topics.forEach((t, i) => {
        d.line(b, y + h + 4, tx[i], 338, { stroke: d.c.dim, strokeWidth: 1.2 });
        d.text(tx[i], 362, t, { size: 17 });
      });
      d.text(400, 396, 'one question from each area', { size: 15, fill: d.c.dim });
      d.text(400, 432, 'not graded, and not needed for the certificate', { size: 16, fill: d.c.no });
    },
  },
  {
    id: 'after-course-ranking',
    lesson: 'p15-l05',
    after: 'The honest ranking',
    title: 'What to do after the course',
    subtitle: "five directions, in the author's order of priority",
    footer: 'lesson p15-l05 · the author\'s impressions, not survey results',
    caption: 'Building something comes first. Pick one step, start tomorrow and ship in a week.',
    alt: 'Five descending steps like a staircase, numbered 1 to 5. Step 1, the tallest and highlighted, is build a project: one week, then ship it. Step 2 is read textbooks: pick chapters, not cover to cover. Step 3 is take courses: most people do not finish. Step 4 is read papers: one a week is 52 a year. Step 5 is join the community: underrated.',
    draw(d) {
      const steps = [
        [['Build a', 'project'], ['one week,', 'then ship it'], d.c.hi],
        [['Read', 'textbooks'], ['pick chapters,', 'not cover', 'to cover'], d.c.ink],
        [['Take', 'courses'], ['most people', 'do not finish'], d.c.ink],
        [['Read', 'papers'], ['1 a week is', '52 a year'], d.c.ink],
        [['Join the', 'community'], ['underrated'], d.c.ink],
      ];
      const w = 138, bottom = 425;
      steps.forEach(([name, note, col], i) => {
        const x = 40 + i * 146, top = 172 + i * 34;
        d.rect(x, top, w, bottom - top, { stroke: col, strokeWidth: i === 0 ? 2.4 : 1.8 });
        d.text(x + w / 2, top - 12, String(i + 1), { size: 28, fill: col });
        d.lines(x + w / 2, top + 28, name, { size: 18, fill: col, lead: 22 });
        d.lines(x + w / 2, top + 82, note, { size: 15, fill: d.c.dim, lead: 19 });
      });
    },
  },
  {
    id: 'course-map-16-phases',
    lesson: 'p15-l06',
    after: "What you've learned",
    title: 'The whole course on one line',
    subtitle: 'sixteen phases, numbered 0 to 15',
    footer: 'lesson p15-l06',
    caption: 'From orientation and maths through qubits, algorithms, noise, hardware and cryptography to the capstone. The lesson calls this year 1 of a 10-year journey.',
    alt: 'A strip of sixteen numbered cells, 0 to 15, with brackets grouping them by topic: 0 orientation, 1 to 2 maths, 3 to 5 qubits, gates and circuits, 6 entanglement, 7 to 9 algorithms, 10 noise, 11 error correction, 12 hardware, 13 software, 14 cryptography, 15 capstone, which is highlighted. Below, a line reads 193 lessons, 19 labs, 16 phase tests, and an arrow continuing past the strip is labelled year 1 of a 10-year journey.',
    draw(d) {
      const x0 = 40, cw = 43, y = 215, h = 46;
      const groups = [
        [0, 0, ['Orientation']], [1, 2, ['Maths']], [3, 5, ['Qubits, gates,', 'circuits']], [6, 6, ['Entanglement']],
        [7, 9, ['Algorithms']], [10, 10, ['Noise']], [11, 11, ['Error', 'correction']], [12, 12, ['Hardware']],
        [13, 13, ['Software']], [14, 14, ['Cryptography']], [15, 15, ['Capstone']],
      ];
      for (let k = 0; k < 16; k++) {
        const col = k === 15 ? d.c.hi : d.c.ink;
        d.rect(x0 + k * cw, y, cw, h, { stroke: col, strokeWidth: k === 15 ? 2.4 : 1.6 });
        d.text(x0 + k * cw + cw / 2, y + 30, String(k), { size: 18, fill: col });
      }
      groups.forEach(([a, b, label], i) => {
        const up = i % 2 === 0, col = a === 15 ? d.c.hi : d.c.ink;
        const xa = x0 + a * cw + 5, xb = x0 + (b + 1) * cw - 5, xm = (xa + xb) / 2;
        const by = up ? y - 12 : y + h + 12, ty = up ? y - 34 : y + h + 34;
        d.line(xa, by, xb, by, { stroke: d.c.dim, strokeWidth: 1.4 });
        d.line(xm, by, xm, ty, { stroke: d.c.dim, strokeWidth: 1.4 });
        const n = label.length;
        label.forEach((s, j) => d.text(xm, up ? ty - 8 - (n - 1 - j) * 18 : ty + 18 + j * 18, s, { size: 14, fill: col }));
      });
      d.text(40, 392, '193 lessons, 19 labs, 16 phase tests', { size: 18, anchor: 'start' });
      d.arrow(x0 + 16 * cw + 8, y + h / 2, 772, y + h / 2, { stroke: d.c.hi, strokeWidth: 2 });
      d.lines(760, 380, ['year 1 of a', '10-year journey'], { size: 17, fill: d.c.hi, anchor: 'end', lead: 23 });
      d.text(40, 426, 'a foundation to build on, not the finish line', { size: 15, fill: d.c.dim, anchor: 'start' });
    },
  },
];
