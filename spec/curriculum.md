---
type: agent-output
agent: physic-teacher
project: quantum-from-scratch
created: 2026-12-07
updated: 2026-12-07
status: draft v2 (nothing built or published)
source: "Francesco's requests in chat (2026-12-07), incl. his scope change ('this is about quantum… software too… elliptic curves, cryptography… go deeper / like I'm 5 options'); inspiration post https://x.com/panditdhamdhere/status/2129828887253352639 (read via X API); learner research Agents/social-media-intern/outputs/2026-12-07-quantum-learning-resources-research.md (commit d16d8a5); every other link fetched and checked on 2026-12-07"
keywords: [quantum-from-scratch, curriculum, qubits, bloch-sphere, shor, grover, error-correction, post-quantum-cryptography, elliptic-curves, qiskit, depth-levels]
---
# Quantum from Scratch: curriculum draft (v2)

Draft for Francesco to review. Nothing is built, pushed or published. Same pattern as Mechanical Engineering / Mechatronics from Scratch: phases → complete lessons (explainer, worked example, exercise, quiz) → phase test → certificate. Stack: Vite + vanilla JS + three.js, per-lesson JSON, GitHub Pages under andreolf (proposed `andreolf.github.io/quantum-from-scratch`). Signal brand: black, #EEFF41 highlighter, Archivo, coral #FF6B81 for error/danger states only. Progress is counted in **points** and lessons completed. Shared footer from the other four sites. The GEO/SEO best-practices doc is applied at build time: one clear definition per lesson, an FAQ block, and descriptive titles.

**Scope (Francesco, 2026-12-07):** this course is about quantum, as physics *and* software. It has no MetaMask, Ethereum, wallet or token content anywhere. The cryptography phase is general (RSA, Diffie-Hellman, elliptic curves, post-quantum standards) for any software developer.

Legend: **[UNVERIFIED]** = not confirmed from a primary source today.

**Settled decisions (Francesco, 2026-12-07):**
1. Two releases. **Release 1 = Phases 0–9** (includes the gentle maths Phases 1–2). Release 2 = Phases 10–15.
2. An in-page JS simulator, plus optional Qiskit/Python "try it in Python" boxes.
3. No MetaMask content, so no MetaMask review is needed.
4. ETH Zurich accuracy review: a review-request email is drafted for Francesco to send himself, in `Agents/physic-teacher/outputs/2026-12-07-quantum-eth-review-request-draft.md`. Nothing has been sent.
5. Build Quantum from Scratch before Trading from Scratch.

---

## 1. The post that started it

Pandit (@panditdhamdhere) posted this on 2026-12-07 at 01:42 Bogotá time (UTC-5), 07:42 in Zurich:

> "2027 - Quantum developers...
> learn this
>
> Python + Qiskit + Rust + C++ + CUDA-Q + LLVM/MLIR.
>
> No need to thank me I will share more."

Source: https://x.com/panditdhamdhere/status/2129828887253352639 (205 likes, 142 bookmarks when read). It is a single post, with no links or thread. Replies that matter for the course:
- "You forgot Math and Quantum Physics 😜" (https://x.com/Pranavvtweet/status/2129914177766690988)
- "now what is this ?, please share more details" (https://x.com/FoodPanda156278/status/2129894776279277812)
- "Give full details and corrected roadmap to follow" (https://x.com/ThatGuy_OnChain/status/2130075651038187645)
- "Qiskit is really expensive" (https://x.com/Th3Ticker/status/2129997656059674864). The Qiskit SDK is free; what costs money is hardware time. Lesson 13.14 explains the difference.
- Relevance pushback from developers in other stacks: "Where is go lang" (https://x.com/untrained_llm/status/2129858042024046814)

Phase 13 explains the post's tool list honestly. You don't need all six to start. Python + Qiskit gets you running. C++/CUDA-Q is for GPU simulation and HPC. Rust and C++ show up inside simulators and compilers (Qiskit's own repo is about one-third Rust by code size, per GitHub's language stats: https://api.github.com/repos/Qiskit/qiskit/languages). LLVM/MLIR is compiler work (QIR, MLIR dialects).

## 2. What learners on X say (from the social-media intern's research, commit d16d8a5)

Full report: `Agents/social-media-intern/outputs/2026-12-07-quantum-learning-resources-research.md`. The findings that shape this draft:

| Finding | Evidence (from the report) | What changed in the course |
|---|---|---|
| **Maths is the #1 wall** | "pure zero math knowledge makes real progress hard. Quantum computing rests on linear algebra, complex numbers, and probability" (https://x.com/grok/status/2129603580097073458), answering "can someone with zero knowledge of maths learn this…be honest" (https://x.com/Lithos_eth/status/2129603456851951869). Quantum Country's front page asks for "familiarity and comfort with the basics of linear algebra and complex numbers" (https://quantum.country/). | Phases 1–2 are gentle and ship in Release 1. Each opens with a **"Can I skip this?" self-check**. Onboarding asks your maths level and sets the default depth level (§ 4). |
| **The same confusion persists even after great explainers** | 3Blue1Brown: "I saw many comments expressing a very similar point of confusion regarding Grover's algorithm" (https://x.com/3blue1brown/status/1918998087210528795) | A short **"Common misconceptions"** lesson follows each core concept: superposition, measurement, entanglement, Grover and Shor (also one for quantum and cryptography in Phase 14). |
| **People ask for a sequenced roadmap, not just a list** | "Give full details and corrected roadmap to follow" (Pandit thread, above) | A **Roadmap page** (§ 5) plus a **"Free resources (save this)" page per phase** (§ 6). |
| **"Is this relevant to me?"** | Relevance pushback in the Pandit replies (above) | Lesson 0.5: **"Is quantum relevant to me as a software developer?"** |
| **Outdated material** | IBM retired the Qiskit Textbook; it now redirects to IBM Quantum Learning and the archive "may use outdated Qiskit code" (learner blog https://arnavkakani.com/posts/learning-quantum-on-my-own/). Old links persist, e.g. https://x.com/SubhashTyler/status/2037267727023563177 | We link **IBM Quantum Learning** (https://quantum.cloud.ibm.com/learning), never the old textbook. |
| **"Save this" lists get bookmarks above likes** | MIT Open Learning BM 1,943 > L 1,769 (https://x.com/mitopenlearning/status/2127441285141127511); Param_eth BM 248 > L 159 (https://x.com/Param_eth/status/2129590402756067367) | Per-phase free-resources pages designed to be bookmarked and shared |
| **Short clips beat long native video** | 3Blue1Brown's 100 s Grover excerpt: L 4,510 / BM 1,473 / 84.6k views (https://x.com/3blue1brown/status/1917559817687949592); a full 13-min native video got 1,190 views (https://x.com/TheTuringPost/status/1985487641412837606) | Clip-ready presentation mode for every lab (§ 8) |

## 3. What already exists (all recommended as next steps, none disparaged)

| Resource | Where it shines | Link |
|---|---|---|
| 3Blue1Brown: *Essence of Linear Algebra* and *But what is quantum computing? (Grover's Algorithm)* | The best visual intuition for the maths and for Grover | https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab · https://www.youtube.com/watch?v=RQWpF2Gb-gU · https://www.3blue1brown.com/lessons/grover |
| MIT Open Learning ("you don't need a physics degree") | Encouraging on-ramp | https://x.com/mitopenlearning/status/2127441285141127511 · https://learn.mit.edu |
| MIT OCW 8.370x (2018) and 18.435J (Peter Shor, 2003) | A structured university path | https://ocw.mit.edu/courses/8-370x-quantum-information-science-i-spring-2018/ · https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/ |
| IBM Quantum Learning (Qiskit), the successor to the retired Qiskit Textbook | Rigorous courses (Watrous) and real hardware | https://quantum.cloud.ibm.com/learning |
| Quantum Country (Matuschak & Nielsen) | Spaced repetition that makes ideas stick | https://quantum.country/qcvc |
| Nielsen & Chuang, *Quantum Computation and Quantum Information* | The standard rigorous second-stage book | https://www.cambridge.org/highereducation/books/quantum-computation-and-quantum-information/01E10196D0A682A6AEFFEA52D53BE9AE |
| Scott Aaronson, *Quantum Computing Since Democritus* (lecture notes free online) | Ideas, complexity, scepticism | https://www.scottaaronson.com/democritus/ |
| PennyLane Codebook | A guided coding path from basics to Shor and QEC | https://pennylane.ai/codebook |
| IIT Madras × IBM (NPTEL, 12 weeks) | A full structured course | https://x.com/ProcessISInc/status/2012901063334969416 (course URL taken from the post, not re-checked **[UNVERIFIED]**) |
| Microsoft Quantum Katas (Q#) · Google Cirq · Quirk · NVIDIA CUDA-Q | Coding practice, Google-hardware circuits, drag-and-drop circuits, GPU simulation | https://quantum.microsoft.com/en-us/tools/quantum-katas · https://quantumai.google/cirq · https://algassert.com/quirk · https://nvidia.github.io/cuda-quantum/latest/index.html |
| Brilliant, *Quantum Computing* | Bite-size practice | https://brilliant.org/courses/quantum-computing/ |

**Where Quantum from Scratch adds value (a gap, not a criticism):** maths from zero on a phone; three depth levels per lesson; 3D labs inside the lesson; misconception lessons; an engineer's view of hardware (including a dilution-fridge take-apart and the Zurich angle); a practical software and cryptography track for developers; and a sequenced roadmap that hands off to the resources above.

## 4. Three depth levels in every lesson

Every lesson has three versions of its explainer, switchable inline with a segmented control at the top of the lesson. The choice is remembered in localStorage, per learner, across lessons.

| Level | For | What it contains |
|---|---|---|
| **Like I'm 5** | Curious people, total beginners | An everyday analogy, no equations, a picture or mini-lab, and an honest note on where the analogy breaks |
| **Standard** (default) | Developers, engineers | Friendly maths (vectors, small matrices), a worked example, exercises |
| **Go deeper** | Maths and physics people | Full derivations, proofs or proof sketches, references to Nielsen & Chuang sections and the original papers, plus extra problems |

- **Onboarding question** (first visit, one screen, skippable): "How do you feel about maths?" (a) "Keep it simple, no equations" → Like I'm 5. (b) "Some maths is fine, show me" → Standard. (c) "I'm a maths or physics person" → Go deeper. A second question, "Have you used vectors and matrices before?", routes learners to Lesson 1.1 or 2.1's self-check.
- Quizzes test the same core ideas at every level, so points are equal. Go deeper adds optional bonus problems for extra points.
- The labs are identical at every level. Only the caption text changes.
- The certificate does not depend on the level chosen.

## 5. The Roadmap page (sequenced, not just a list)

One page at `/#/roadmap`, also linked from Lesson 0.7, drawn as a vertical diagram that stacks on phones:

1. **Week 0: Orientation** (Phase 0) and the maths self-check.
2. **Weeks 1–3: The maths you actually need** (Phases 1–2). Skip with the self-check if you pass.
3. **Weeks 4–6: Qubits, gates, circuits** (Phases 3–5).
4. **Weeks 7–8: Entanglement and interference** (Phases 6–7).
5. **Weeks 9–11: The famous algorithms** (Phases 8–9). Release 1 ends here, with a certificate for Part 1.
6. **Weeks 12–14: Noise, error correction, hardware** (Phases 10–12).
7. **Weeks 15–16: Software: Qiskit, Cirq, PennyLane, CUDA-Q, compilers** (Phase 13).
8. **Weeks 17–19: Quantum and cryptography** (Phase 14).
9. **Week 20: Capstone and what's next** (Phase 15). This hands off to IBM Quantum Learning, Nielsen & Chuang, the PennyLane Codebook, IIT Madras/IBM and MIT OCW.

The weeks are a suggested pace (about 3–4 hours a week), not a requirement. The diagram is also exported as a clip-ready 9:16 image (§ 8).

## 6. "Free resources (save this)" page per phase

There is one short page at the end of each phase, built to be bookmarked. Every item links to its source; X posts are from the intern's report.

| Phase | Free resources |
|---|---|
| 0 Orientation | MIT Open Learning "you don't need a physics degree" (https://x.com/mitopenlearning/status/2127441285141127511, https://learn.mit.edu) · Quantum Country (https://quantum.country/qcvc) · IBM Quantum Learning (https://quantum.cloud.ibm.com/learning) |
| 1 Complex numbers | 3Blue1Brown *Essence of Linear Algebra* (https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab; recommended as the prerequisite in https://x.com/kapilansh_twt/status/2031996707194450177) · Quantum Country's stated prerequisites (https://quantum.country/) |
| 2 Linear algebra | 3Blue1Brown *Essence of Linear Algebra* (as above, https://www.3blue1brown.com/topics/linear-algebra) · MIT OCW 8.370x (https://ocw.mit.edu/courses/8-370x-quantum-information-science-i-spring-2018/) |
| 3 One qubit | Quantum Country (https://quantum.country/qcvc; recommended in https://x.com/Param_eth/status/2129590402756067367) · IBM *Basics of Quantum Information* (https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information) |
| 4 Single-qubit gates | PennyLane Codebook "Single-Qubit Gates" (https://pennylane.ai/codebook; https://x.com/PennyLaneAI/status/2120516904892960790) · Quirk (https://algassert.com/quirk) |
| 5 Circuits | IBM Quantum Learning (https://quantum.cloud.ibm.com/learning) · Codebook "Circuits with Many Qubits" (https://pennylane.ai/codebook) · Quirk (https://algassert.com/quirk) |
| 6 Entanglement | Quantum Country (https://quantum.country/qcvc) · Aaronson, *Quantum Computing Since Democritus* (https://www.scottaaronson.com/democritus/; https://x.com/niplav_site/status/1917317755679785459) · Nielsen & Chuang ch. 1–2 (https://x.com/CankayKoryak/status/1972974839347441739) |
| 7 First algorithms | IBM *Fundamentals of Quantum Algorithms* (https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms) · Codebook "Basic Quantum Algorithms" (https://pennylane.ai/codebook) |
| 8 Grover | 3Blue1Brown Grover video (https://www.youtube.com/watch?v=RQWpF2Gb-gU; https://x.com/3blue1brown/status/1917559817687949592) and its follow-up on the common confusion (https://x.com/3blue1brown/status/1918998087210528795) · Codebook "Grover's Algorithm" (https://pennylane.ai/codebook) |
| 9 QFT and Shor | Codebook "Quantum Fourier Transform", "Quantum Phase Estimation", "Shor's Algorithm" (https://pennylane.ai/codebook) · MIT OCW 18.435J (https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/) · Nielsen & Chuang ch. 5 |
| 10 Noise | Codebook "Noisy Quantum Theory" (https://pennylane.ai/codebook) · Nielsen & Chuang ch. 8 · Aaronson lecture 11 (https://www.scottaaronson.com/democritus/) |
| 11 Error correction | IBM *Foundations of Quantum Error Correction* (https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction) · Codebook "Quantum Error Correction" (https://pennylane.ai/codebook) |
| 12 Hardware | IIT Madras × IBM NPTEL course (https://x.com/ProcessISInc/status/2012901063334969416) · MIT Open Learning (https://learn.mit.edu) · ETH QuDev (https://qudev.phys.ethz.ch/) and TIQI (https://tiqi.ethz.ch/) |
| 13 Software | IBM Quantum Learning (https://quantum.cloud.ibm.com/learning; https://x.com/qiskit/status/2100571515678851458) · PennyLane Codebook and QHack (https://pennylane.ai/codebook; https://x.com/PennyLaneAI/status/2105640942040441295) · Cirq (https://quantumai.google/cirq) · CUDA-Q (https://nvidia.github.io/cuda-quantum/latest/index.html) · QIR Alliance (https://www.qir-alliance.org/) · MLIR (https://mlir.llvm.org/) |
| 14 Quantum and cryptography | NIST PQC project (https://csrc.nist.gov/projects/post-quantum-cryptography) · Open Quantum Safe (https://openquantumsafe.org/) (both also in https://x.com/Param_eth/status/2129590402756067367) · NIST IR 8547 (https://csrc.nist.gov/pubs/ir/8547/ipd) · Aaronson lecture 8 "Crypto" (https://www.scottaaronson.com/democritus/) |
| 15 Next steps | Nielsen & Chuang (https://www.cambridge.org/highereducation/books/quantum-computation-and-quantum-information/01E10196D0A682A6AEFFEA52D53BE9AE; Reddit agrees it is the second-stage book: https://www.reddit.com/r/quantum/comments/1x6syt6/what_books_do_you_recommend_reading_to_build_a/) · IBM Quantum Learning · IIT Madras × IBM · MIT OCW |

## 7. Phases and lessons (16 phases, 195 lessons, plus 16 phase tests and a final exam)

Each lesson takes about 8–12 minutes and has three depth levels, an explainer, a worked example, 1–3 exercises and a 3–5 question quiz. **Misconception lessons** are short (about 5 min, "myth → why it's tempting → what's actually true → 2-question check"). Each phase ends with a phase test (pass ≥ 70%, earns points) and a free-resources page. The certificate is a plain web certificate: Part 1 after Release 1 (Phases 0–9), and the full certificate after all phase tests and the final exam.

**Phase 0 · Orientation (7)**
0.1 What a quantum computer is (and isn't) (*sample lesson below*) · 0.2 Bits, probabilities and why "both 0 and 1" is misleading · 0.3 How this course works (depth levels, points, labs, certificate) · 0.4 The hype filter: reading a quantum headline · 0.5 **Is quantum relevant to me as a software developer?** · 0.6 Your toolkit: the in-page simulator, Quirk, optional Python · 0.7 **The roadmap: what to learn, in what order**

**Phase 1 · Complex numbers, gently (11)**
1.1 **Can I skip this? (self-check: 8 questions; pass → jump to Phase 2)** · 1.2 Why we need √−1 · 1.3 The complex plane · 1.4 Adding and multiplying · 1.5 Magnitude and conjugate · 1.6 Polar form · 1.7 Euler's formula without fear · 1.8 Multiplying = rotating · 1.9 Phases and the unit circle · 1.10 Roots of unity (setup for the QFT) · 1.11 Practice set

**Phase 2 · Linear algebra, gently (15)**
2.1 **Can I skip this? (self-check: 10 questions; pass → jump to Phase 3)** · 2.2 Vectors as arrows and lists · 2.3 Complex vectors · 2.4 Inner products and length · 2.5 Orthogonality and bases · 2.6 Matrices as machines · 2.7 Matrix × vector · 2.8 Matrix × matrix (order matters) · 2.9 Unitary matrices: rotations that keep length · 2.10 Hermitian matrices and observables · 2.11 Eigenvalues and eigenvectors · 2.12 Dirac notation (bra-ket) · 2.13 Tensor products · 2.14 Outer products and projectors · 2.15 Practice set

**Phase 3 · One qubit (14)**
3.1 The qubit as a unit vector · 3.2 Amplitudes vs probabilities · 3.3 **Common misconceptions: superposition** ("it's secretly 0 or 1", "it tries every answer at once") · 3.4 The Born rule · 3.5 Measurement collapses the state · 3.6 Measuring in other bases · 3.7 **Common misconceptions: measurement** ("you can read the amplitudes", "looking needs a conscious observer") · 3.8 Global vs relative phase · 3.9 The Bloch sphere · 3.10 Poles, equator and the |+⟩/|−⟩ states · 3.11 Why you can't read amplitudes directly · 3.12 Sampling and shots · 3.13 Classical randomness vs superposition · 3.14 Practice set

**Phase 4 · Single-qubit gates (12)**
4.1 Gates are unitaries · 4.2 X (the quantum NOT) · 4.3 Z and phase flips · 4.4 Y · 4.5 Hadamard · 4.6 S and T · 4.7 Rotation gates Rx, Ry, Rz · 4.8 Gates as rotations on the Bloch sphere · 4.9 Composing gates · 4.10 HZH = X and other identities · 4.11 Any single-qubit gate from rotations · 4.12 Practice set

**Phase 5 · Many qubits and circuits (12)**
5.1 Two qubits, four amplitudes · 5.2 Reading a circuit diagram · 5.3 CNOT · 5.4 CZ and controlled gates · 5.5 SWAP · 5.6 Toffoli and reversible classical logic · 5.7 Measuring part of a system · 5.8 Universal gate sets · 5.9 Circuit depth and width · 5.10 Why simulating n qubits needs 2ⁿ numbers · 5.11 Building your first circuit inline · 5.12 Practice set

**Phase 6 · Entanglement (13)**
6.1 Product vs entangled states · 6.2 Bell states · 6.3 Correlations that aren't signals · 6.4 **Common misconceptions: entanglement** ("faster-than-light messages", "spooky link you can use to send data") · 6.5 No-cloning · 6.6 The CHSH game · 6.7 Bell tests in the lab (2022 Nobel: Aspect, Clauser, Zeilinger) · 6.8 ETH Zurich's 30-metre superconducting Bell test (2023) · 6.9 Superdense coding · 6.10 Teleportation, step by step · 6.11 Entanglement as a resource · 6.12 Quantum key distribution, the intuition (BB84) · 6.13 Practice set

**Phase 7 · Interference and first algorithms (10)**
7.1 Interference: amplitudes add, probabilities don't · 7.2 The Mach-Zehnder picture · 7.3 Oracles and phase kickback · 7.4 Deutsch's problem · 7.5 Deutsch-Jozsa · 7.6 Bernstein-Vazirani · 7.7 Simon's problem · 7.8 Query complexity in plain words · 7.9 What "speedup" means (and doesn't) · 7.10 Practice set

**Phase 8 · Grover's search (11)**
8.1 Unstructured search · 8.2 The oracle marks the answer · 8.3 Inversion about the mean · 8.4 The geometry of Grover (a rotation) · 8.5 How many iterations · 8.6 Overshooting · 8.7 **Common misconceptions: Grover** ("it searches databases exponentially faster", "it checks every item in parallel"; covers the linearity point from 3Blue1Brown's follow-up) · 8.8 Multiple solutions · 8.9 √N is optimal · 8.10 What Grover means for keys and hashes (preview of Phase 14) · 8.11 Practice set

**Phase 9 · QFT, phase estimation and Shor (15)**
9.1 Periodicity everywhere · 9.2 The discrete Fourier transform, gently · 9.3 The quantum Fourier transform · 9.4 The QFT circuit · 9.5 Phase estimation · 9.6 Modular arithmetic refresher · 9.7 Factoring → period finding · 9.8 Shor's algorithm end to end · 9.9 **Common misconceptions: Shor** ("it breaks all encryption", "it can run on today's machines", "Q-day is a single date") · 9.10 Continued fractions (just enough) · 9.11 Factoring 15 in 2001 with 7 nuclear spins · 9.12 Discrete logarithms: the other problem Shor solves · 9.13 Resource estimates: from 20 million to under a million qubits · 9.14 What Shor does *not* break · 9.15 Practice set

*— Release 1 ends here: 120 lessons —*

**Phase 10 · Noise and decoherence (10)**
10.1 Why qubits are fragile · 10.2 T1 and T2 · 10.3 Mixed states and density matrices (light) · 10.4 Bit-flip, phase-flip, depolarising noise · 10.5 Gate and readout errors · 10.6 Fidelity · 10.7 NISQ and what it can do · 10.8 Error mitigation vs correction · 10.9 Benchmarks and the "quantum supremacy" debate · 10.10 Practice set

**Phase 11 · Quantum error correction (12)**
11.1 The classical repetition code · 11.2 Why you can't just copy qubits · 11.3 The 3-qubit bit-flip code · 11.4 The phase-flip code · 11.5 Shor's 9-qubit code · 11.6 Syndromes and stabilisers · 11.7 Logical vs physical qubits · 11.8 The surface code · 11.9 Thresholds · 11.10 ETH Zurich's distance-3 surface code (2022) · 11.11 Google Willow: below threshold (2024/25) · 11.12 Practice set

**Phase 12 · Hardware: how you actually build one (14)**
12.1 What every platform must do (a DiVincenzo-style checklist) · 12.2 Superconducting qubits: transmons · 12.3 Inside a dilution refrigerator (take-apart lab) · 12.4 Control electronics and wiring · 12.5 Zurich angle: ETH Quantum Device Lab · 12.6 Trapped ions · 12.7 Zurich angle: ETH Trapped Ion Quantum Information group · 12.8 Photonics · 12.9 Neutral atoms in optical tweezers · 12.10 Spin and other qubits (overview) · 12.11 Comparing platforms honestly · 12.12 IBM Research Zurich and the Swiss ecosystem · 12.13 Roadmaps vs results: how to read a hardware announcement · 12.14 Practice set

**Phase 13 · Quantum software: tools, compilers, hybrid algorithms (15)**
13.1 **The tool list in the post, honestly** (Python, Qiskit, Rust, C++, CUDA-Q, LLVM/MLIR: what each is for, and why you don't need all six to start) · 13.2 Python + Qiskit: your first circuit · 13.3 Qiskit primitives: Sampler and Estimator · 13.4 The same circuit in Cirq · 13.5 PennyLane and differentiable circuits · 13.6 Q# and the Katas · 13.7 The compilation stack: from circuit to pulses · 13.8 Transpilation: gate sets, layout, routing, optimisation · 13.9 Intermediate representations: OpenQASM, QIR (LLVM-based), MLIR dialects · 13.10 GPUs and simulation with CUDA-Q (C++ and Python) · 13.11 Where Rust and C++ show up (simulators, compilers, control software) · 13.12 Hybrid algorithms I: VQE · 13.13 Hybrid algorithms II: QAOA · 13.14 Running on real hardware: queues, shots, costs, free tiers (why "Qiskit is expensive" is really about hardware time) · 13.15 Practice set

**Phase 14 · Quantum and cryptography (18)**
14.1 What public-key cryptography does for you every day (HTTPS/TLS, SSH, software signing) · 14.2 Refresher: modular arithmetic and RSA · 14.3 Refresher: Diffie-Hellman key exchange · 14.4 Elliptic curves I: the shape and point addition · 14.5 Elliptic curves II: scalar multiplication and the discrete log problem (ECDLP) · 14.6 Where ECC runs today (ECDHE in TLS, ECDSA/EdDSA signatures, SSH keys) · 14.7 Shor for factoring, revisited: what breaks RSA · 14.8 Shor for discrete logs: what breaks Diffie-Hellman and ECC · 14.9 Resource estimates for RSA-2048 and ECDLP-256, and why they keep dropping · 14.10 Grover vs symmetric keys and hashes (AES-256, SHA-256) · 14.11 **Common misconceptions: quantum and crypto** ("all encryption dies", "AES is broken", "PQC is unproven snake oil") · 14.12 Harvest now, decrypt later · 14.13 How lattices work (learning with errors, intuition) → ML-KEM and ML-DSA · 14.14 How hash-based signatures work (Lamport → SPHINCS+ → SLH-DSA) · 14.15 The NIST standards: FIPS 203 ML-KEM, FIPS 204 ML-DSA, FIPS 205 SLH-DSA (Aug 2024), HQC (Mar 2025) · 14.16 Migration and crypto-agility for software teams (inventory, hybrid key exchange, library choices, NIST IR 8547 timeline) · 14.17 QKD vs PQC: physics vs maths, and what security agencies recommend · 14.18 Practice set

**Phase 15 · Capstone and next steps (6)**
15.1 Capstone: build and explain a 3-qubit circuit · 15.2 Capstone: Grover on 3 qubits, in the simulator and (optionally) on real hardware · 15.3 Capstone: a one-page quantum-readiness note for a software system (crypto inventory, what to migrate first) · 15.4 Final exam · 15.5 Where to go next (the resources in § 3) · 15.6 Certificate

| Phase | Lessons | Release |
|---|---|---|
| 0 Orientation | 7 | 1 |
| 1 Complex numbers | 11 | 1 |
| 2 Linear algebra | 15 | 1 |
| 3 One qubit | 14 | 1 |
| 4 Single-qubit gates | 12 | 1 |
| 5 Many qubits and circuits | 12 | 1 |
| 6 Entanglement | 13 | 1 |
| 7 Interference and first algorithms | 10 | 1 |
| 8 Grover | 11 | 1 |
| 9 QFT, phase estimation, Shor | 15 | 1 |
| **Release 1 subtotal** | **120** | |
| 10 Noise | 10 | 2 |
| 11 Error correction | 12 | 2 |
| 12 Hardware | 14 | 2 |
| 13 Quantum software | 15 | 2 |
| 14 Quantum and cryptography | 18 | 2 |
| 15 Capstone | 6 | 2 |
| **Total** | **195** | |

The lesson count includes 2 skip self-checks and 6 misconception lessons. Not counted as lessons: 16 phase tests, the final exam, the Roadmap page, the 16 free-resources pages and the onboarding screen.

## 8. Interactive labs (all inline in the lesson, mobile-first, tap-based rather than drag-only, three.js where 3D)

| # | Lab | Used in | What you do |
|---|---|---|---|
| L01 | Phasor playground | 1.x | Spin a complex number on the plane and see that multiplying = rotating + scaling |
| L02 | **Bloch sphere you can rotate** | 3.9–4.12 | Orbit the sphere with one finger, tap gates (X, Y, Z, H, S, T, Rθ) and watch the state vector animate along the rotation |
| L03 | **Circuit builder (inline)** | 5.x onward | Tap a gate, tap a wire to place it; up to 5 qubits; live amplitude bars and a measurement histogram; challenges with pass/fail checks for points; "Export to Qiskit" shows the same circuit as Python |
| L04 | **Interference visual** | 7.1–7.2 | A 3D Mach-Zehnder interferometer: slide a phase and watch the detector counts swap |
| L05 | CHSH game | 6.6 | Play the Bell game: the best classical strategy wins at most 75%, the entangled one about 85% |
| L06 | Teleportation stepper | 6.10 | Step through the protocol and see that Bob's Bloch sphere only matches after the classical bits arrive |
| L07 | Grover amplitude bars | 8.x | Watch inversion about the mean grow the marked bar, then overshoot on purpose |
| L08 | QFT clock wheels | 9.3 | Each qubit is a clock hand turning at a different speed |
| L09 | Shor on 15 | 9.8–9.11 | Choose a, find the period, get 3 × 5 |
| L10 | Decoherence on the sphere | 10.x | Turn up T1/T2 noise and watch the Bloch vector shrink inward |
| L11 | Surface-code decoder game | 11.8 | Find the error from the syndrome lights on a distance-3 grid |
| L12 | **Take-apart dilution refrigerator** | 12.3 | Explode the stages (room temperature → about 10 mK), isolate the wiring, chip and shields, then play "Find the part". Reuses the ME/Mechatronics take-apart engine, with bottom-sheet part cards on phones |
| L13 | Ion trap and atom tweezers | 12.6–12.9 | A 3D ion chain and a rearrangeable atom array side by side |
| L14 | Transpiler visualiser | 13.8 | Map your circuit onto a small chip's coupling graph and watch SWAPs get inserted |
| L15 | **Toy RSA and toy ECC (tiny numbers)** | 14.2–14.9 | RSA with two-digit primes (encrypt, decrypt, then "factor it" by brute force); a small curve over a tiny prime field where you tap to add points, multiply a point, then brute-force the discrete log and see why it explodes at real key sizes and why Shor's period finding doesn't care |
| L16 | Lattice and Lamport toys | 14.13–14.14 | A 2D lattice with "noise" showing why learning-with-errors is hard; sign and verify one message with a toy Lamport key |

**Clip-ready presentation mode (every lab).** The learner research shows 60–100 s cuts from a longer lesson do best, along with myth-busting "don't panic" hooks and roadmap diagrams (intern report § 4). So every lab gets a **Present** button:
- 9:16 and 16:9 frames, hidden site chrome, large Archivo captions, and a Signal-brand title card and end card ("Full lesson: quantum-from-scratch/#/…").
- A scripted demo timeline, 60–100 s, with play/pause and step controls, so a clean screen recording takes one take.
- Hook-card templates: "Myth: … / Actually: …", a "Don't panic: here's what's true" card for the Shor and crypto lessons, and the Roadmap diagram as a 9:16 image.
- Reduced motion and high-contrast options still apply.
- It only makes the clip easy to record. Nothing posts anywhere, and anything for X or YouTube goes to Francesco for approval first.

Testing note (same honesty as the other sites): Playwright on Chromium, at desktop and Android sizes. iPhone/WebKit can't run on the box, so Francesco would need to check on an iPhone.

## 9. Sample lesson (fully written)

### Lesson 0.1 · What a quantum computer is (and what it isn't)

*The depth switch sits at the top of the lesson: **Like I'm 5 · Standard · Go deeper**. The Standard text comes first below, followed by the other two versions.*

#### Standard

Let's start with a headline you've probably seen some version of: *"Quantum computer does in minutes what would take a supercomputer 10,000 years."*

That one is real. In October 2019, Google's team published a paper in *Nature* about their Sycamore chip. They wrote that it took "about 200 seconds to sample one instance of a quantum circuit a million times", and that "the equivalent task for a state-of-the-art classical supercomputer would take approximately 10,000 years." ([Arute et al., Nature 2019](https://www.nature.com/articles/s41586-019-1666-5))

Now here's the part that didn't make the headline. That same week, IBM researchers posted a reply. Their analysis said that on the Summit supercomputer, those same circuits "can be simulated with high fidelity to arbitrary depth in a matter of days." ([Pednault et al., arXiv 2019](https://arxiv.org/abs/1910.09534))

So who was right? Honestly, both papers taught us something. The Google chip did something genuinely hard. And the classical side moved the goalposts back, fast. Lesson learned: **"faster than a supercomputer" always comes with "at what task?"** The Sycamore task was sampling random circuits. Useful for proving a point, not for running your bank.

#### So what is a quantum computer?

Think about a normal computer. Every bit is 0 or 1. A program flips bits around, step by step.

A quantum computer stores information in **qubits**. A qubit's state is described by two numbers called **amplitudes**. They can be negative, or even complex, and that's the whole trick. When you run a quantum program, amplitudes can add up (and get bigger) or cancel out (and disappear). That's **interference**. A good quantum algorithm arranges things so wrong answers cancel and the right answer gets louder.

Then you measure. And measuring gives you one plain classical result: 0 or 1 per qubit. You don't get to read the amplitudes. That's why "it tries every answer at once" is misleading. If you just put everything in superposition and measure, you get a random answer. The skill is in the interference.

#### What it isn't

- **It isn't a faster laptop.** For most things you do (email, video, spreadsheets), there is no known quantum speedup.
- **It isn't "here" for code-breaking yet.** In 2001, a team factored the number 15 into 3 × 5 using Shor's algorithm with "seven spin-1/2 nuclei in a molecule". They were careful to say that scaling "is not implied by the present work." ([Vandersypen et al., Nature 2001](https://www.nature.com/articles/414883a))
- **But it isn't standing still either.** In 2019, Craig Gidney and Martin Ekerå estimated that breaking 2048-bit RSA would need about 20 million noisy qubits for eight hours ([arXiv:1905.09749](https://arxiv.org/abs/1905.09749)). In 2025, Gidney brought that down to "less than a million noisy qubits" in "less than a week" ([arXiv:2505.15917](https://arxiv.org/abs/2505.15917)). Same physical assumptions, much better engineering.

And the hard part, the one this whole course keeps coming back to, is noise. Qubits are fragile. In late 2024, Google reported a "101-qubit distance-7 code" on its Willow chip where making the code bigger *reduced* the error rate: the surface code ran below the threshold that makes scaling worth it ([Google Quantum AI, Nature 2025](https://www.nature.com/articles/s41586-024-08449-y)). Two years earlier, a team here in Zurich at ETH had shown repeated error correction on a distance-3 surface code with 17 qubits ([Krinner et al., Nature 2022](https://www.nature.com/articles/s41586-022-04566-8)).

The TLDR is: a quantum computer is a machine that computes by making amplitudes interfere. It's very good at a few specific problems, it's not a general speed-up, and the race right now is about taming errors.

#### Like I'm 5 (same lesson, no maths)
Imagine you and a friend shouting in a big empty hall. If your voices line up, the sound gets louder. If one of you is a tiny bit late, the sounds can cancel out and the hall goes quiet. Noise-cancelling headphones do exactly this on purpose.

A quantum computer plays that trick with *possible answers*. It sets things up so the wrong answers cancel each other and the right answer gets loud. Then it peeks, and it only gets to peek once, so it hears just one answer.

It's not a faster laptop. It's a very special tool for a few very special puzzles. Right now the tool is still wobbly: it makes lots of mistakes, and the people building it spend most of their time stopping those mistakes.

*Where the analogy breaks:* sound waves are real waves in air. Amplitudes are not waves of anything you can touch. They're numbers that the maths uses to predict what you'll see.

#### Go deeper (for maths and physics people)
Write |0⟩ = (1, 0)ᵀ and H = (1/√2)[[1, 1], [1, −1]]. Then H|0⟩ = (1/√2)(|0⟩ + |1⟩), so P(0) = P(1) = 1/2 by the Born rule. Apply H again: H²|0⟩ = (1/2)[(1+1)|0⟩ + (1−1)|1⟩] = |0⟩. The |1⟩ amplitude is the sum of two paths, with amplitudes +1/2 and −1/2, which cancel. That's the whole lesson in one line: probabilities can't cancel, but amplitudes can. See Nielsen & Chuang §1.2–1.3 (qubits, single-qubit gates).

On the 2019 claim: Sycamore was benchmarked with linear cross-entropy benchmarking on random circuits with 53 qubits, a state space of 2⁵³ ≈ 10¹⁶ ([Arute et al.](https://www.nature.com/articles/s41586-019-1666-5) and its supplementary information). IBM's counter-argument used secondary storage on Summit to hold the full state vector ([Pednault et al.](https://arxiv.org/abs/1910.09534)). The real lesson is about complexity: sampling random circuits is *believed* hard classically, and that is a different statement from "a proven exponential gap on a useful problem". Aaronson's *Quantum Computing Since Democritus*, lecture 14 "Skepticism of Quantum Computing", is a good companion ([scottaaronson.com/democritus](https://www.scottaaronson.com/democritus/)).

#### Try it (inline lab: L03 mini)
1. Put one qubit in the circuit builder. Add an **H** gate. Measure 100 shots. You should see roughly 50/50.
2. Add a **second H** after the first. Measure again. You get 0 every time. That's interference: the two paths to "1" cancelled out.
3. Write one sentence: why doesn't "it tries both answers" explain step 2?

#### Quick quiz (5 questions, points on pass; the same quiz at every depth level, and Go deeper adds one bonus derivation question)
1. In 2019, what task did Google's Sycamore perform? (a) factoring a large number (b) **sampling random quantum circuits** (c) training an AI model
2. What did IBM's reply argue? (a) Sycamore didn't work (b) **a classical supercomputer could do the task in days, not 10,000 years** (c) quantum computers are a hoax
3. When you measure a qubit, you get: (a) both amplitudes (b) **one classical result** (c) a probability
4. H then H on |0⟩ gives |0⟩ because: (a) the gate is broken (b) **amplitudes for |1⟩ cancel** (c) measurement is random
5. True or false: the 2001 factoring of 15 showed RSA would soon be broken. (**False**: the authors said scaling was not implied.)

#### Free resources for this lesson
Quantum Country's first essay, *Quantum computing for the very curious* ([quantum.country/qcvc](https://quantum.country/qcvc)), and IBM's *Basics of Quantum Information* ([IBM Quantum Learning](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information)).


## 10. Key sources (verified 2026-12-07)

**Foundations and algorithms**
- Shor, *Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer*: https://arxiv.org/abs/quant-ph/9508027
- Grover, *A fast quantum mechanical algorithm for database search*: https://arxiv.org/abs/quant-ph/9605043
- 2022 Nobel Prize in Physics (Aspect, Clauser, Zeilinger): https://www.nobelprize.org/prizes/physics/2022/press-release/
- Google, Sycamore "quantum supremacy" (Nature, Oct 2019): https://www.nature.com/articles/s41586-019-1666-5 · IBM reply (arXiv, Oct 2019): https://arxiv.org/abs/1910.09534
- Vandersypen et al., factoring 15 with NMR (Nature, Dec 2001): https://www.nature.com/articles/414883a

**Noise, error correction, hardware**
- ETH Zurich, distance-3 surface code, 17 physical qubits, 1.1 µs cycle (Krinner et al., Nature, May 2022): https://www.nature.com/articles/s41586-022-04566-8
- ETH Zurich, loophole-free Bell test over a 30 m cryogenic link (Storz et al., Nature, May 2023): https://www.nature.com/articles/s41586-023-05885-0
- Google Willow, below-threshold surface code; a 101-qubit distance-7 code (Nature, Feb 2025): https://www.nature.com/articles/s41586-024-08449-y
- Neutral atoms: logical processor with up to 280 physical qubits (Bluvstein et al., Harvard/MIT, Nature 2023): https://www.nature.com/articles/s41586-023-06927-3
- Photonics: Xanadu Aurora, 35 photonic chips (Nature, Feb 2025): https://www.nature.com/articles/s41586-024-08406-9 · "A manufacturable platform for photonic quantum computing" (Nature, May 2025; PsiQuantum **[UNVERIFIED affiliation]**): https://www.nature.com/articles/s41586-025-08820-7
- ETH Quantum Device Lab (superconducting, Wallraff group): https://qudev.phys.ethz.ch/ · ETH TIQI (trapped ions): https://tiqi.ethz.ch/ · IBM Research Zurich ("Quantum & AI Technologies" is one of its core areas): https://research.ibm.com/labs/zurich · 1986 Nobel (STM, Binnig & Rohrer, IBM Zurich): https://www.nobelprize.org/prizes/physics/1986/summary/
- Trapped-ion company specs (Quantinuum, IonQ) **[UNVERIFIED; pull from primary papers at build time]**

**Software**
- IBM Qiskit transpiler guide: https://quantum.cloud.ibm.com/docs/en/guides/transpile
- QIR Alliance (an interoperable specification for quantum programs, LLVM-based): https://www.qir-alliance.org/ · MLIR: https://mlir.llvm.org/ · CUDA-Q: https://nvidia.github.io/cuda-quantum/latest/index.html (that CUDA-Q's compiler is built on MLIR is **[UNVERIFIED in docs today; check before writing 13.9/13.10]**)
- Qiskit repository languages (Python and Rust): https://api.github.com/repos/Qiskit/qiskit/languages
- VQE: Peruzzo et al., *A variational eigenvalue solver on a quantum processor*: https://arxiv.org/abs/1304.3061 · QAOA: Farhi, Goldstone, Gutmann, *A Quantum Approximate Optimization Algorithm*: https://arxiv.org/abs/1411.4028

**Cryptography**
- Diffie & Hellman, *New Directions in Cryptography* (1976): https://ee.stanford.edu/~hellman/publications/24.pdf
- Proos & Zalka, *Shor's discrete logarithm quantum algorithm for elliptic curves*: https://arxiv.org/abs/quant-ph/0301141
- Roetteler et al. 2017, elliptic-curve discrete-log resource estimates (≤ 9n + 2⌈log₂n⌉ + 10 qubits for an n-bit prime field): https://arxiv.org/abs/1706.06752
- Gidney & Ekerå 2019, RSA-2048 with 20 million noisy qubits in 8 hours: https://arxiv.org/abs/1905.09749 · Gidney 2025, under a million noisy qubits in under a week: https://arxiv.org/abs/2505.15917
- Google Quantum AI 2026 (Babbush et al.), 256-bit ECDLP with ≤ 1,200 logical qubits and ≤ 90M Toffoli gates (or ≤ 1,450 and ≤ 70M), and "fewer than half a million physical qubits" on superconducting assumptions; not peer-reviewed as of its March 2026 release: https://arxiv.org/abs/2603.28846. *Note: the paper's framing is blockchain security. The course uses only its ECDLP-256 numbers and does not mention that framing.*
- Regev, lattice-based cryptography survey (learning with errors): https://cims.nyu.edu/~regev/papers/qcrypto.pdf
- NIST FIPS 203 (ML-KEM), 204 (ML-DSA), 205 (SLH-DSA), all published 13 Aug 2024: https://csrc.nist.gov/pubs/fips/203/final · https://csrc.nist.gov/pubs/fips/204/final · https://csrc.nist.gov/pubs/fips/205/final
- NIST selects HQC as the fifth algorithm (Mar 2025): https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption
- NIST IR 8547 (initial public draft), *Transition to Post-Quantum Cryptography Standards*: its tables mark quantum-vulnerable algorithms "Deprecated after 2030" and "Disallowed after 2035", depending on security strength: https://csrc.nist.gov/pubs/ir/8547/ipd (PDF: https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8547.ipd.pdf). It is a draft, so check for a final version at build time.
- UK NCSC on QKD: "The NCSC recommends PQC as the primary mitigation" and "QKD should not be solely relied upon": https://www.ncsc.gov.uk/whitepaper/quantum-security-technologies
- Open Quantum Safe (open-source PQC libraries): https://openquantumsafe.org/

## 11. Decisions

None open. All five were settled by Francesco on 2026-12-07 (see the top of this file). Next step: the parent dispatches the build of Release 1 (Phases 0–9).
