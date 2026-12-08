# Rebuild Status

## Completed
- ✅ Committed specs to /spec/ (curriculum.md, voice.md, resources-research.md)
- ✅ Deleted 62 incorrectly structured lessons (Phases 1-5)
- ✅ Identified Phase 0 has 10 lessons (should be 7 per spec)

## Phase 0 Status
Current lessons (10):
- p00-l01.md ✓ (matches spec: "What a quantum computer is")
- p00-l02.md ✓ (matches spec: "Bits, probabilities")
- p00-l03.md → need to verify/rewrite
- p00-l04.md → need to verify/rewrite  
- p00-l05.md → need to verify/rewrite
- p00-l06.md → need to verify/rewrite
- p00-l07.md → need to verify/rewrite
- p00-l08.md → DELETE (extra)
- p00-l09.md → DELETE (extra)
- p00-l10.md → DELETE (extra)

Target per spec (7 lessons):
1. What a quantum computer is (and isn't) ✓
2. Bits, probabilities and why "both 0 and 1" is misleading ✓
3. How this course works (depth levels, points, labs, certificate)
4. The hype filter: reading a quantum headline
5. **Is quantum relevant to me as a software developer?**
6. Your toolkit: the in-page simulator, Quirk, optional Python
7. **The roadmap: what to learn, in what order**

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
