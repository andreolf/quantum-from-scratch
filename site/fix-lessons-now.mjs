import fs from 'fs';

const fixes = {
  'public/lessons/p01-l01.json': {
    field: 'deeper',
    value: `This self-check tests your fluency with $\\mathbb{C}$ at the level quantum computing needs: Cartesian and polar representations, Euler's formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$, multiplication as scaling and rotation, and $n$-th roots of unity $\\omega_n = e^{2\\pi i/n}$.

**What each topic covers and why it matters:**

1. **Cartesian form** ($a + bi$): Qubits are vectors in $\\mathbb{C}^2$. You'll write superpositions as $\\alpha|0\\rangle + \\beta|1\\rangle$ where $\\alpha, \\beta \\in \\mathbb{C}$.

2. **Polar form** ($re^{i\\theta}$): Phase is everything. The difference between $|0\\rangle$ and $e^{i\\phi}|0\\rangle$ is invisible to measurement but crucial for interference. Polar form makes phase manipulation transparent.

3. **Euler's formula**: This is how you move between $e^{i\\theta}$ and $\\cos\\theta + i\\sin\\theta$. Gates like $R_z(\\theta)$ and phase kickback depend on it.

4. **Multiplication as rotation**: When you apply a gate $U$ to a state $|\\psi\\rangle$, you're rotating in $\\mathbb{C}^2$. Understanding complex multiplication geometrically makes gate composition intuitive.

5. **Roots of unity**: The Quantum Fourier Transform maps computational basis states to roots of unity: $|j\\rangle \\mapsto \\frac{1}{\\sqrt{N}}\\sum_{k=0}^{N-1} e^{2\\pi ijk/N}|k\\rangle$. If you know $\\omega_N = e^{2\\pi i/N}$ and that $\\omega_N^N = 1$, the QFT is just a change of basis.

**Pass threshold:** 6/8 (75%). If you pass, you'll get a skip button that takes you straight to Phase 2 (Linear Algebra). If not, no problem. Lessons 1.2 through 1.11 build this from scratch.

This is a screening check, not a comprehensive exam. The goal is to let you skip material you already know while catching gaps that would trip you up later.`
  }
};

for (const [filepath, { field, value }] of Object.entries(fixes)) {
  const lesson = JSON.parse(fs.readFileSync(filepath, 'utf8'));
  lesson[field] = value;
  fs.writeFileSync(filepath, JSON.stringify(lesson, null, 2) + '\n');
  console.log(`Fixed ${filepath}`);
}
