#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../public/lessons');

const fixes = {
  'p01-l01.json': {
    deeper: `This self-check tests your fluency with $\\mathbb{C}$ at the level quantum computing needs: Cartesian and polar representations, Euler's formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$, multiplication as scaling and rotation, and $n$-th roots of unity $\\omega_n = e^{2\\pi i/n}$.

**What each topic covers and why it matters:**

1. **Cartesian form** ($a + bi$): Qubits are vectors in $\\mathbb{C}^2$. You'll write superpositions as $\\alpha|0\\rangle + \\beta|1\\rangle$ where $\\alpha, \\beta \\in \\mathbb{C}$.

2. **Polar form** ($re^{i\\theta}$): Phase is everything. The difference between $|0\\rangle$ and $e^{i\\phi}|0\\rangle$ is invisible to measurement but crucial for interference. Polar form makes phase manipulation transparent.

3. **Euler's formula**: This is how you move between $e^{i\\theta}$ and $\\cos\\theta + i\\sin\\theta$. Gates like $R_z(\\theta)$ and phase kickback depend on it.

4. **Multiplication as rotation**: When you apply a gate $U$ to a state $|\\psi\\rangle$, you're rotating in $\\mathbb{C}^2$. Understanding complex multiplication geometrically makes gate composition intuitive.

5. **Roots of unity**: The Quantum Fourier Transform maps computational basis states to roots of unity: $|j\\rangle \\mapsto \\frac{1}{\\sqrt{N}}\\sum_{k=0}^{N-1} e^{2\\pi ijk/N}|k\\rangle$. If you know $\\omega_N = e^{2\\pi i/N}$ and that $\\omega_N^N = 1$, the QFT is just a change of basis.

**Pass threshold:** 6/8 (75%). If you pass, you'll get a skip button that takes you straight to Phase 2 (Linear Algebra). If not, no problem. Lessons 1.2 through 1.11 build this from scratch.

This is a screening check, not a comprehensive exam. The goal is to let you skip material you already know while catching gaps that would trip you up later.`
  },
  
  'p02-l01.json': {
    deeper: `This self-check tests your fluency with linear algebra over $\\mathbb{C}$ at the level quantum computing requires: vectors in $\\mathbb{C}^n$, inner product $\\langle u | v \\rangle = \\sum_i \\bar{u}_i v_i$, orthonormality, matrices as linear maps, unitary condition $U^\\dagger U = I$, eigenvalues and eigenvectors, Dirac notation, and tensor product $\\mathbb{C}^m \\otimes \\mathbb{C}^n \\cong \\mathbb{C}^{mn}$.

**What each topic covers and why it matters:**

1. **Vectors in $\\mathbb{C}^n$**: A single qubit is a vector in $\\mathbb{C}^2$. An $n$-qubit system is a vector in $\\mathbb{C}^{2^n}$. You'll spend the rest of the course manipulating these vectors.

2. **Inner product**: Measurement probabilities come from $|\\langle \\phi | \\psi \\rangle|^2$. Orthogonality means distinguishable states. This is how Born's rule works.

3. **Matrices as linear maps**: Gates are unitary matrices. Applying a gate $U$ to a state $|\\psi\\rangle$ gives $U|\\psi\\rangle$. Understanding matrix multiplication is understanding gate application.

4. **Unitary condition $U^\\dagger U = I$**: Quantum evolution preserves probability. That constraint is exactly unitarity. Every quantum gate you'll see (H, CNOT, Toffoli) is unitary.

5. **Eigenvalues and eigenvectors**: Phase estimation finds eigenvalues. The computational basis is the eigenbasis of $Z$. Many algorithms (Shor, HHL) boil down to spectral decomposition.

6. **Dirac notation**: The standard language of quantum mechanics. $|0\\rangle, |1\\rangle, |+\\rangle, |-\\rangle$ are kets. $\\langle 0|, \\langle 1|$ are bras. You'll use this notation in every lesson from Phase 3 onward.

7. **Tensor product**: Two qubits live in $\\mathbb{C}^2 \\otimes \\mathbb{C}^2 \\cong \\mathbb{C}^4$. Entanglement is a property of tensor product states. This is how multi-qubit systems work.

**Pass threshold:** 7/10 (70%). If you pass, you'll get a skip button straight to Phase 3 (One Qubit). If not, Lessons 2.2 through 2.15 build this from scratch.

This is a screening check, not a full exam. The goal is to let you skip material you already know.`
  },
  
  'p00-l06.json': {
    standard: `You don't need six tools to start. You need **one that works, and two backups for when you're curious.**

Here's what this course gives you, and what you can add later:

### 1. The in-page simulator (built-in, no install)

Every lesson in this course has an **inline JavaScript simulator** that runs right in your browser. It's a statevector simulator: it tracks all 2ⁿ amplitudes for up to **5 qubits**. That's 32 amplitudes, which fits comfortably in memory and updates fast enough for real-time interaction.

The simulator includes:
- Complex number arithmetic (addition, multiplication, conjugation, magnitude)
- Single-qubit gates: X, Y, Z, H, S, T
- Two-qubit gates: CNOT
- Measurement simulation with configurable shot counts

You'll use it in every "Try it" exercise. No Python, no install, no cloud account. Just open the lesson and type in the circuit.

### 2. Quirk (drag-and-drop, web-based)

[Quirk](https://algassert.com/quirk) by Craig Gidney is a **drag-and-drop circuit builder** that runs in the browser. It's perfect for visualizing what gates do, trying small circuits, and getting instant feedback. It supports:
- All the standard gates (X, Y, Z, H, S, T, CNOT, Toffoli, SWAP)
- Real-time visualization of amplitudes and probabilities
- Up to 16 qubits (but it slows down above ~10)
- Export to OpenQASM or other formats

Use Quirk when you want to see what a gate does to the Bloch sphere, or when you want to build a circuit faster than typing it out.

### 3. Python + Qiskit (optional, for real hardware)

If you want to run circuits on real quantum computers or scale beyond 5 qubits in simulation, install **Qiskit**:

\`\`\`bash
pip install qiskit qiskit-aer
\`\`\`

Qiskit is IBM's quantum SDK. It has:
- A powerful simulator (Aer) that can handle 20–30 qubits on a laptop
- Access to IBM Quantum hardware (free tier, with queue times)
- Transpilation, optimization, noise modeling, and visualization tools

You don't need Qiskit for this course, but it's the standard tool for going deeper. We'll cover it properly in Phase 13 (Quantum Software).

### 4. What you don't need yet

The Pandit post from 2026 listed: "Python + Qiskit + Rust + C++ + CUDA-Q + LLVM/MLIR." That's the full stack for quantum software engineering. Here's what each is for, and when you'd use it:

| Tool | What it's for | When you need it |
|---|---|---|
| Python + Qiskit | Writing circuits, running on simulators and hardware | Phase 13 and beyond |
| Rust | Writing fast simulators, contributing to Qiskit internals | Only if you're building quantum software tools |
| C++ | High-performance simulation, control software, CUDA-Q | Only for HPC or hardware-level work |
| CUDA-Q | GPU-accelerated simulation for 30+ qubits | Only if you need massive simulation scale |
| LLVM/MLIR | Compiler development, intermediate representations (QIR, MLIR dialects) | Only if you're working on quantum compilers |

**You don't need all six to start. Python + Qiskit gets you 90% of the way.** Rust, C++, and LLVM show up when you're building tools, not using them.

### Your path

- **Phases 0–9 (this course):** Use the in-page simulator and Quirk. That's enough for learning the concepts and trying all the algorithms.
- **Phases 10–15 (after the certificate):** Install Qiskit. Run circuits on IBM Quantum hardware. Try the PennyLane Codebook and Cirq tutorials.
- **If you're building quantum dev tools:** learn Rust, C++, or MLIR. But that's a specialization, not a prerequisite.

The lesson learned: **tools don't block learning. Concepts do.** Master the concepts first, then pick up the tools when you need them.`
  },
  
  'p00-l03.json': {
    deeper: `The three depth levels follow a consistent pedagogical pattern:

- **Like I'm 5:** An everyday analogy that maps the quantum concept onto something familiar (coins, spinning tops, locked boxes). The analogy is honest about its limits. At the end of each Like I'm 5 section, there's a **"Where the analogy breaks"** caveat that names exactly what the analogy gets wrong. This prevents misconceptions while keeping the entry barrier low.

- **Standard:** Incremental notation. Each new symbol gets a plain-language definition before it appears in an equation. Worked examples show every step, with comments in the margins explaining what each line does. Primary sources are cited (DOI or arXiv preferred). This is the default level and the one most developers and engineers use.

- **Go deeper:** Full proofs. References to Nielsen & Chuang by section number. Complexity-theory context where relevant (BQP, BPP, NP). Connections to open problems in quantum information theory. This level assumes you're comfortable with proof techniques (induction, diagonalization) and that you want to see where the results come from.

Your depth-level choice persists across lessons. If you switch to Go deeper now, you stay on Go deeper until you switch back. This lets you read the course at a consistent level without clicking the switcher every time.

### Quiz scoring and certificates

Every quiz requires 70% to pass. If you score below that, you can retry immediately with no penalty. Retries shuffle the questions and don't penalize your score. The goal is mastery, not gatekeeping.

The **certificate** requires:
- All 120 lessons completed (Phases 0–9)
- All 10 phase tests passed at ≥70%

When you unlock the certificate, you get a shareable verification code (format: XXXX-XXXX-XXXX). Anyone with that code can verify you completed the course. The verification is client-side: your progress stays in your browser, the code is a checksum of your completion record, and the verification page checks the code against the data you completed.

### Labs

Nine lessons include an inline, interactive lab built with three.js:

1. **Phasor playground** (Lesson 1.3): spin a complex number and watch multiplication rotate it
2. **Bloch sphere** (Lesson 3.9): drag the state vector, tap gates (X, Y, Z, H), watch the vector animate
3. **Circuit builder** (Lesson 5.5): snap gates together, run the circuit, see the output
4. **Mach-Zehnder interferometer** (Lesson 6.4): move the beam splitters, watch the interference pattern shift
5. **CHSH game** (Lesson 6.10): play the quantum strategy, see entanglement win
6. **Teleportation** (Lesson 6.12): send a qubit through entanglement, verify it arrives intact
7. **Grover search** (Lesson 8.3): watch the amplitude amplification step by step
8. **QFT clock** (Lesson 9.5): see the Fourier transform map basis states to roots of unity
9. **Dilution refrigerator** (Lesson 12.3, Release 2): take apart the cryostat layer by layer

Each lab is touch-friendly. On mobile, you swipe to rotate the view. On desktop, you click and drag. The labs also have a **?present=1 mode** for recording: append \`?present=1\` to any lab URL and it goes full-screen (9:16 portrait or 16:9 landscape) with the UI hidden. This mode is designed for TikTok, Reels, YouTube Shorts, and livestreams.

### Self-checks

Phases 1 and 2 open with a "Can I skip this?" self-check:

- **Lesson 1.1 (Complex numbers):** 8 questions on Cartesian form, polar form, Euler's formula, multiplication as rotation, and roots of unity. Pass threshold: 6/8 (75%).
- **Lesson 2.1 (Linear algebra):** 10 questions on vectors, inner products, matrices, unitaries, eigenvalues, Dirac notation, and tensor products. Pass threshold: 7/10 (70%).

If you pass a self-check, you get a skip button that takes you straight to the next phase. If you don't pass, the lessons walk you through the material from scratch. The self-checks don't penalize your progress. They're screening gates, not exams.

### Design philosophy

This course is part of the Signal family of "from scratch" courses: Mechanical Engineering, Mechatronics, AI Safety, and Security. All five share the same visual design (Signal yellow on black, Archivo font, 2:1 cards) and the same progress-tracking system (points, streaks, certificates). The goal is a consistent learning experience across domains.

The course runs entirely in your browser. No sign-up, no server-side state, no tracking scripts. Your progress stays local. The certificate is a client-side verification code you can share. If you clear your browser data, your progress resets. That's by design. This is a free, open course. Fork it, translate it, teach it. MIT licence.

### Try it
1. Switch to "Like I'm 5" using the buttons at the top. Notice this section changes.
2. Switch to "Go deeper." This section changes again.
3. Your choice persists. Go to the next lesson and you'll see it's still on the level you picked.

### Free resources
- [Nielsen & Chuang, *Quantum Computation and Quantum Information*](http://mmrc.amss.cas.cn/tlb/201702/W020170224608149940643.pdf) (PDF)
- [John Preskill's Caltech lecture notes](http://theory.caltech.edu/~preskill/ph229/) (HTML)
- [Scott Aaronson's lecture notes](https://www.scottaaronson.com/qclec.pdf) (PDF)`
  },
  
  'p00-l07.json': {
    deeper: `The curriculum is 195 lessons across 16 phases. Release 1 (Phases 0–9) is 120 lessons. The dependency graph is mostly linear, with a few branches:

- **Phases 1–2 (maths) are prerequisites for everything.** Formally, Lesson $k$ in Phase $p \\geq 3$ depends on Lessons 1.1–1.11 and 2.1–2.15, unless you passed the self-checks. You cannot skip to Phase 3 without either completing Phases 1–2 or passing both self-checks.

- **Phase 8 (Grover) depends on Phases 3–7**, especially Lesson 7.3 (oracles and phase kickback). The inversion-about-the-mean operator is a controlled oracle, and understanding oracles first makes Grover much clearer.

- **Phase 9 (Shor) depends on Phases 3–5** and Phase 9's own Lessons 9.1–9.7 (QFT, phase estimation, modular arithmetic). It doesn't strictly need Phases 6–8, but it's pedagogically easier after them because the QFT is conceptually similar to interference.

- **Phases 10–15 (Release 2)** depend on Release 1, but can be taken in flexible order: Phase 13 (quantum software) can be done before Phase 12 (hardware), and Phase 14 (quantum and cryptography) only needs Phases 8–9 (Grover and Shor). Phase 15 (Capstone) needs all of Release 2.

### The self-check skip gate

Lessons 1.1 and 2.1 are **"Can I skip this?"** self-checks. Each has 8–10 questions. If you score above the pass threshold (75% for Phase 1, 70% for Phase 2), you get a skip button that takes you straight to the next phase. If you don't pass, you proceed to Lesson 1.2 or 2.2 and work through the material from scratch.

The self-check is a screening gate, not a comprehensive exam. The goal is to let you skip material you already know (polar form, Euler's formula, unitaries, tensor products) while catching gaps that would trip you up later (e.g., not knowing what a tensor product is makes multi-qubit systems incomprehensible).

If you skip both Phases 1 and 2, the roadmap shows "Phase 1–2: Skipped (self-check passed)." This doesn't affect your certificate. The certificate requires completing all lessons in Phases 0, 3–9, and passing all 10 phase tests. Skipping Phases 1–2 just means you already know complex numbers and linear algebra.

### Time estimates

The 20-week timeline is calibrated at 3–4 hours per week:

- Phase 0: 7 lessons × 10 min = 1.2 hours
- Phase 1: 11 lessons × 10 min = 1.8 hours
- Phase 2: 15 lessons × 10 min = 2.5 hours
- Phases 3–9: 79 lessons × 10 min + 9 labs × 20 min = ~16 hours
- Phase tests: 10 tests × 15 min = 2.5 hours
- **Total:** ~24 hours for Release 1, or 6 weeks at 4 hours/week, or 20 weeks at 1.2 hours/week if you include review and retries.

These are estimates, not requirements. Some lessons take 5 minutes. Some take 30. The labs vary from 10 minutes (phasor playground) to 45 minutes (Bloch sphere with all gates). The phase tests average 12–15 minutes if you've done the lessons, but can take longer if you're reviewing.

### Why this order?

The curriculum follows the historical development of quantum computing, compressed:

1. **Maths first** (Phases 1–2): You can't understand amplitudes without complex numbers. You can't understand gates without linear algebra. This is the minimum maths foundation.

2. **Single qubits, then many qubits** (Phases 3–5): The Bloch sphere is the best way to build intuition for superposition and measurement. Once you understand one qubit, adding more is tensor products plus CNOT.

3. **Entanglement, then interference** (Phases 6–7): Bell states come first because entanglement is conceptually simpler than interference. Interference requires understanding oracles, which requires understanding multi-qubit gates.

4. **Algorithms last** (Phases 8–9): Grover and Shor are the capstone. They combine everything: single-qubit gates, multi-qubit gates, entanglement, interference, and the QFT. You need the full toolkit before tackling them.

This order is not the only valid order (some courses teach Grover before entanglement, some teach the QFT before Grover), but it's the one that minimizes forward references and maximizes the chance that each lesson makes sense given what you've learned so far.

### Curriculum design notes

This course is part of the Signal family of "from scratch" courses: Mechanical Engineering, Mechatronics, AI Safety, and Security. All five share the same three-depth-level structure, the same visual design, and the same points/certificate system. The goal is a consistent learning experience across domains.

The pedagogical model is:
- **Build from primitives.** Don't hand-wave. If a lesson uses eigenvalues, Phase 2 must have taught eigenvalues.
- **Show the derivation.** Go deeper always includes the full proof or at least a pointer to the original paper.
- **Give a clear mental model.** Like I'm 5 is an analogy. Standard is worked examples. Go deeper is the formal statement. All three converge on the same concept.

### Try it
1. Open the roadmap page ([#/roadmap](#/roadmap)). Note where you are (Phase 0) and what's coming (Phases 1–9).
2. Estimate your pace: if you do 2 lessons a day, how many weeks until the certificate? (Hint: 120 lessons ÷ 14 lessons/week ≈ 8.5 weeks.)
3. Read the [sibling courses](https://andreolf.github.io) to see the same structure applied to mechanical engineering, mechatronics, AI safety, and security.

### Free resources
- [PennyLane Codebook](https://pennylane.ai/codebook) <small>↗</small> (Xanadu's interactive quantum computing course)
- [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning) <small>↗</small> (IBM's quantum computing tutorials)
- [MIT OCW 8.370x](https://ocw.mit.edu/courses/8-370x-quantum-information-science-i-spring-2018/) <small>↗</small> (Aram Harrow's quantum information course)`
  }
};

// Apply fixes
let filesChanged = [];
for (const [filename, edits] of Object.entries(fixes)) {
  const filepath = path.join(lessonsDir, filename);
  const lesson = JSON.parse(fs.readFileSync(filepath, 'utf8'));
  
  let changed = false;
  for (const [field, newValue] of Object.entries(edits)) {
    if (lesson[field] !== newValue) {
      lesson[field] = newValue;
      changed = true;
    }
  }
  
  if (changed) {
    fs.writeFileSync(filepath, JSON.stringify(lesson, null, 2) + '\n');
    filesChanged.push(filename);
    console.log(`✓ Fixed ${filename}`);
  }
}

console.log(`\nFixed ${filesChanged.length} files:`, filesChanged);
