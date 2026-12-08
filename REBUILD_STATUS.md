# Rebuild Status

## Completed
- ✅ Fixed quiz rendering: structured JSON format, no bolded answers
- ✅ Updated build script to parse ---QUIZ--- blocks
- ✅ Updated lesson renderer to inject quiz component
- ✅ Committed specs to /spec/ (curriculum.md, voice.md, resources-research.md)
- ✅ Deleted 65 incorrectly structured lessons (old Phases 0-5)
- ✅ **Phase 0: Orientation (7/7 lessons) COMPLETE**
- ✅ **Phase 1: Complex numbers, gently (11/11 lessons) COMPLETE**

## Phase 0: Orientation ✅ COMPLETE (7/7)
1. ✅ What a quantum computer is (and isn't)
2. ✅ Bits, probabilities and why "both 0 and 1" is misleading
3. ✅ How this course works (depth levels, points, labs, certificate)
4. ✅ The hype filter: reading a quantum headline
5. ✅ Is quantum relevant to me as a software developer?
6. ✅ Your toolkit: the in-page simulator, Quirk, optional Python
7. ✅ The roadmap: what to learn, in what order

## Phase 1: Complex numbers, gently ✅ COMPLETE (11/11)
1. ✅ Can I skip this? (self-check: 8 questions, 75% pass → skip to Phase 2)
2. ✅ Why we need √−1
3. ✅ The complex plane (with phasor lab integration)
4. ✅ Adding and multiplying
5. ✅ Magnitude and conjugate
6. ✅ Polar form
7. ✅ Euler's formula without fear
8. ✅ Multiplying = rotating
9. ✅ Phases and the unit circle
10. ✅ Roots of unity (setup for the QFT)
11. ✅ Practice set

## Remaining Work (120 lessons total for Release 1)

### Phase 0: Orientation (7 lessons)
- Status: 2/7 verified, 5 need rewrite/verify

### Phase 1: Complex numbers, gently (11 lessons)
- 1.1 **Can I skip this?** (self-check: 8 questions)
- 1.2-1.11 All need writing
- Must be gentle, with Francesco's voice
- Opens with self-check that lets learners skip to Phase 2

### Phase 2: Linear algebra, gently (15 lessons)
- 2.1 **Can I skip this?** (self-check: 10 questions)
- 2.2-2.15 All need writing
- Must be gentle, with Francesco's voice  
- Opens with self-check that lets learners skip to Phase 3

### Phase 3: One qubit (14 lessons)
- 3.3 **MISCONCEPTION LESSON**: superposition
- 3.7 **MISCONCEPTION LESSON**: measurement
- Rest need writing

### Phase 4: Single-qubit gates (12 lessons)
- All need writing

### Phase 5: Many qubits and circuits (12 lessons)
- All need writing

### Phase 6: Entanglement (13 lessons)
- 6.4 **MISCONCEPTION LESSON**: entanglement
- Rest need writing

### Phase 7: Interference and first algorithms (10 lessons)
- All need writing

### Phase 8: Grover's search (11 lessons)
- 8.7 **MISCONCEPTION LESSON**: Grover
- Rest need writing

### Phase 9: QFT, phase estimation and Shor (15 lessons)
- 9.9 **MISCONCEPTION LESSON**: Shor
- Rest need writing

## Quality Requirements (per user feedback)
1. ✅ Math verified against simulator (script created)
2. ⚠️ Citations need audit (DOI/arXiv links, verify claims)
3. ⚠️ Quiz answers must not be bolded in markdown
4. ⚠️ Full quality: Francesco's voice, real hooks, complete depth levels
5. ⚠️ Every "Try it" exercise must work (verify with simulator)

## Next Steps
1. Fix Phase 0 (remove extra lessons, verify/rewrite 3-7)
2. Write Phase 1-9 properly to spec
3. Fix quiz rendering (don't show answers)
4. Audit all citations
5. Write Playwright e2e tests
6. Rebuild /docs
7. Update PR

## Token Status
~52k remaining - need to be efficient, commit after each phase
