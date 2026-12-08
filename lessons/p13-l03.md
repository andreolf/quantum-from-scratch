# Circuit compilation deep dive

Compilation (or "transpilation" in Qiskit terms) is where the rubber meets the road. Your abstract circuit gets mapped to real hardware with all its quirks: limited connectivity, imperfect gates, and qubits that die after 100 microseconds.

I'm going to show you what actually happens inside `transpile()`.

## The four passes

**Pass 1: Layout (qubit mapping)**  
Your circuit uses logical qubits 0, 1, 2. The hardware has physical qubits Q0–Q126. The compiler picks a **layout**: which physical qubit runs which logical qubit. Goal: minimize SWAP gates (by placing interacting qubits near each other on the connectivity graph).

Example: Your circuit has `cx(0, 1)` and `cx(1, 2)`. If the hardware is a linear chain (Q0—Q1—Q2—Q3), the compiler maps 0→Q0, 1→Q1, 2→Q2. Done. If the hardware is a grid with no Q0—Q1 edge, it inserts SWAP gates to shuttle qubits around.

**Pass 2: Routing (SWAP insertion)**  
For every two-qubit gate `cx(i, j)`, check if physical qubits $Q_i$ and $Q_j$ are neighbors (connected by a coupler). If not, insert SWAP gates to move them closer. Repeat until all gates are executable.

SWAP insertion is **NP-hard** (the traveling salesman problem, essentially). Qiskit uses heuristics: greedy lookahead, Sabre routing ([arXiv:1809.02573](https://arxiv.org/abs/1809.02573)), stochastic SWAP. `optimization_level=3` tries multiple strategies and picks the best.

**Pass 3: Optimization**  
Merge consecutive rotations: $R_z(\alpha) R_z(\beta) = R_z(\alpha + \beta)$. Cancel $H H = I$. Commute gates to increase parallelism. Remove no-ops (like $R_z(0)$). This pass can shrink circuit depth by 20–50%.

**Pass 4: Synthesis (gate decomposition)**  
Decompose every gate into the hardware's **native gate set**. For IBM: $\{R_z(\theta), X_{\pi/2}, \text{ECR}\}$. For IonQ: $\{R_x(\theta), R_y(\theta), R_z(\theta), XX(\pi/4)\}$. Any single-qubit gate decomposes to 3 rotations (Euler angles). Any two-qubit gate decomposes to 1 native two-qubit gate + 6 single-qubit gates (see Vatan-Williams decomposition, [Phys. Rev. A 2004](https://doi.org/10.1103/PhysRevA.69.032315)).

After these four passes, you have a circuit that runs on the hardware: every gate is native, every qubit pair is connected, and the circuit is as short as possible (given the routing constraints).

## Why compilation matters

A bad layout can **triple** your circuit depth. Example: running a 10-qubit QFT on a linear chain requires $O(n^2)$ SWAPs. On an all-to-all ion trap? Zero SWAPs. Same algorithm, 3× fewer gates.

Gate fidelity compounds: $(0.995)^{100} = 60$%. $(0.995)^{300} = 22$%. If your transpiler adds 200 extra gates, you lose 40% of your signal.

This is why **hardware-aware algorithm design** matters. Write your circuit knowing the target hardware's connectivity. Use native gates when possible. Qiskit won't save you if your algorithm is poorly matched to the hardware.

**Further reading:** Qiskit transpiler documentation ([docs.quantum.ibm.com/api/qiskit/transpiler](https://docs.quantum.ibm.com/api/qiskit/transpiler)); Sabre routing paper ([arXiv:1809.02573](https://arxiv.org/abs/1809.02573)); Vatan-Williams decomposition ([Phys. Rev. A 2004](https://doi.org/10.1103/PhysRevA.69.032315)).

---

For the **five-year-old**: The compiler is like a **puzzle solver**. You give it a picture (your circuit) and a bag of pieces (the hardware). It figures out how to build your picture using only those pieces, moving them around if needed.

---

## Go deeper (optimization tricks)

**Commutation analysis:** If $[A, B] = 0$, gates $A$ and $B$ can be reordered. Example: $R_z(\alpha)$ on qubit 0 commutes with $R_z(\beta)$ on qubit 1. The compiler uses this to schedule gates in parallel (minimize idle time) or move gates across each other to cancel later gates.

**Template matching:** The compiler recognizes common patterns (e.g., $H CX H = CZ$ up to phase) and replaces them with cheaper equivalents. Qiskit has a library of ~50 templates.

**Pulse-level optimization:** At `optimization_level=3`, Qiskit can merge gates into single pulses. Example: $R_x(\alpha) R_z(\beta)$ becomes one shaped pulse (instead of two sequential pulses). This saves time and reduces leakage. Only works if you have pulse-level control (IBM Quantum, not all backends).

**Noise-aware compilation:** Some compilers (Qiskit, Cirq) use **calibration data** (gate fidelities, coherence times) to pick the best layout. Example: if Q5 has 99.8% fidelity and Q7 has 99.3%, prefer Q5. This can improve success rate by 5–10%. See noise-adaptive compilation ([arXiv:1902.11228](https://arxiv.org/abs/1902.11228)).

---QUIZ---
[
  {
    "question": "What are the four main passes in circuit compilation?",
    "options": [
      "Layout (qubit mapping), Routing (SWAP insertion), Optimization, Synthesis (gate decomposition)",
      "Parsing, Compiling, Linking, Execution",
      "Qubits, Gates, Measurements, Results"
    ],
    "correct": 0,
    "explanation": "The four passes: (1) Layout (map logical→physical qubits), (2) Routing (insert SWAPs for connectivity), (3) Optimization (merge/cancel gates), (4) Synthesis (decompose into native gates)."
  },
  {
    "question": "Why does the compiler insert SWAP gates?",
    "options": [
      "To move qubits around so two-qubit gates can be applied to neighboring physical qubits",
      "To speed up the circuit",
      "To measure the qubits"
    ],
    "correct": 0,
    "explanation": "SWAP gates move qubit states between physical qubits. If your circuit needs cx(0, 1) but Q0 and Q1 aren't neighbors, insert SWAPs to bring them together."
  },
  {
    "question": "What is the native gate set for IBM hardware?",
    "options": [
      "{Rz(θ), X_π/2, ECR}",
      "{H, CX, Rz(θ)}",
      "{Rx(θ), Ry(θ), Rz(θ)}"
    ],
    "correct": 0,
    "explanation": "IBM uses {Rz(θ), X_π/2, ECR} (echoed cross-resonance). Your circuit gates (H, CX, etc.) are decomposed into these."
  },
  {
    "question": "True or false: A bad qubit layout can triple your circuit depth.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0,
    "explanation": "True. Poor layout forces many SWAP insertions (each SWAP = 3 CNOTs). This triples circuit depth and kills fidelity."
  },
  {
    "question": "What is optimization_level=3?",
    "options": [
      "Most aggressive compilation (tries multiple strategies, picks best, may merge gates into pulses)",
      "No optimization",
      "Medium optimization"
    ],
    "correct": 0,
    "explanation": "optimization_level=3: most aggressive. Tries multiple routing strategies, template matching, pulse-level merging. Takes longer to compile but produces shortest circuits."
  }
]
---END-QUIZ---
