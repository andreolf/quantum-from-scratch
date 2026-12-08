import fs from 'fs';

const p02deeper = `This self-check tests your fluency with linear algebra over $\\mathbb{C}$ at the level quantum computing requires: vectors in $\\mathbb{C}^n$, inner product $\\langle u | v \\rangle = \\sum_i \\bar{u}_i v_i$, orthonormality, matrices as linear maps, unitary condition $U^\\dagger U = I$, eigenvalues and eigenvectors, Dirac notation, and tensor product $\\mathbb{C}^m \\otimes \\mathbb{C}^n \\cong \\mathbb{C}^{mn}$.

**What each topic covers and why it matters:**

1. **Vectors in $\\mathbb{C}^n$**: A single qubit is a vector in $\\mathbb{C}^2$. An $n$-qubit system is a vector in $\\mathbb{C}^{2^n}$. You'll spend the rest of the course manipulating these vectors.

2. **Inner product**: Measurement probabilities come from $|\\langle \\phi | \\psi \\rangle|^2$. Orthogonality means distinguishable states. This is how Born's rule works.

3. **Matrices as linear maps**: Gates are unitary matrices. Applying a gate $U$ to a state $|\\psi\\rangle$ gives $U|\\psi\\rangle$. Understanding matrix multiplication is understanding gate application.

4. **Unitary condition $U^\\dagger U = I$**: Quantum evolution preserves probability. That constraint is exactly unitarity. Every quantum gate you'll see (H, CNOT, Toffoli) is unitary.

5. **Eigenvalues and eigenvectors**: Phase estimation finds eigenvalues. The computational basis is the eigenbasis of $Z$. Many algorithms (Shor, HHL) boil down to spectral decomposition.

6. **Dirac notation**: The standard language of quantum mechanics. $|0\\rangle, |1\\rangle, |+\\rangle, |-\\rangle$ are kets. $\\langle 0|, \\langle 1|$ are bras. You'll use this notation in every lesson from Phase 3 onward.

7. **Tensor product**: Two qubits live in $\\mathbb{C}^2 \\otimes \\mathbb{C}^2 \\cong \\mathbb{C}^4$. Entanglement is a property of tensor product states. This is how multi-qubit systems work.

**Pass threshold:** 7/10 (70%). If you pass, you'll get a skip button straight to Phase 3 (One Qubit). If not, Lessons 2.2 through 2.15 build this from scratch.

This is a screening check, not a full exam. The goal is to let you skip material you already know.`;

function fix(path, field, value) {
  const lesson = JSON.parse(fs.readFileSync(path, 'utf8'));
  lesson[field] = value;
  fs.writeFileSync(path, JSON.stringify(lesson, null, 2) + '\n');
  console.log(`✓ ${path.replace('public/lessons/', '')}`);
}

fix('public/lessons/p02-l01.json', 'deeper', p02deeper);
