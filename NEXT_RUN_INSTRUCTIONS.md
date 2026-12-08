# Instructions for Next Run

## Current State

**Git branch:** `cursor/release-1-quantum-site-c072`  
**Last commit:** cee6407 "Remove extra Phase 0 lessons"

**Spec files committed to `/spec/`:**
- `curriculum.md` - Complete phase structure, lesson lists (source of truth)
- `voice.md` - Francesco's writing style and voice
- `resources-research.md` - X learner research

## What's Complete

### Phase 0: Orientation (2/7 lessons done)
- ✅ p00-l01.md: "What a quantum computer is (and isn't)" - VERIFIED CORRECT
- ✅ p00-l02.md: "Bits, probabilities and why 'both 0 and 1' is misleading" - VERIFIED CORRECT
- ❌ p00-l03.md through p00-l07.md: WRONG CONTENT (technical lessons that belong in later phases)

### Infrastructure
- ✅ 9 interactive labs complete (phasor, bloch-sphere, circuit-builder, mach-zehnder, chsh-game, teleportation, grover, qft-clocks, shor)
- ✅ Statevector simulator complete with passing tests
- ✅ Quiz system built
- ✅ Certificate system built
- ✅ Progress/points system built
- ✅ Onboarding system built

## What Needs to Be Done

### Immediate: Fix Phase 0 (5 lessons to write)

Delete p00-l03 through p00-l07 (wrong content) and write:

**0.3 How this course works (depth levels, points, labs, certificate)**
- Explain the three depth levels (Like I'm 5, Standard, Go deeper)
- Explain points system (NOT "XP" - spec says "points")
- Explain inline labs
- Explain the certificate requires all phases + tests at 70%+
- Voice: warm, inclusive, "everyone has a seat at the table"

**0.4 The hype filter: reading a quantum headline**
- Hook: Real inflated headlines vs reality
- Teach: "faster than supercomputer" always has "at what task?"
- Example: Google Sycamore 2019 vs IBM's response
- Checklist: Questions to ask when reading quantum news
- Voice: builder-optimist, not hype man, honest about limits

**0.5 Is quantum relevant to me as a software developer?**
- This is a KEY lesson per spec (addresses relevance pushback)
- Answer: Yes for crypto/security (Shor threatens RSA/ECC)
- Answer: Yes for simulation, optimization, ML (potential, not guaranteed)
- Answer: Maybe not for web/mobile/CRUD apps
- Voice: honest, specific, "distribution still wins"

**0.6 Your toolkit: the in-page simulator, Quirk, optional Python**
- The in-page JS simulator (statevector, up to 5 qubits)
- Quirk for drag-and-drop visualization
- Optional: Qiskit/Python for real hardware
- Voice: "you don't need all six tools to start" (from Pandit post analysis)

**0.7 The roadmap: what to learn, in what order**
- Link to /#/roadmap page
- Week-by-week breakdown (Phases 0-9 = Release 1)
- "weeks are suggested, not required"
- Handoff to advanced resources after certificate
- Voice: sequenced path, not just a list

### Then: Phases 1-9 (113 lessons)

**Quality requirements for EVERY lesson:**

1. **Francesco's voice** (from voice.md):
   - Builder-optimist, honest about limits
   - Warm and inclusive
   - Reframe pattern: "isn't really X, it's Y"
   - Everyday analogies
   - Short, punchy closing line
   - Credits for data/sources

2. **Three complete depth levels:**
   - Like I'm 5: Everyday analogy + "where analogy breaks"
   - Standard: Friendly math, worked example, exercises
   - Go deeper: Full derivations, Nielsen & Chuang refs, original papers

3. **Math verification:**
   - Run `/workspace/site/scripts/verify-math.mjs` for claims
   - Verify every "Try it" exercise works
   - Use the simulator to check examples

4. **Citations:**
   - Use REAL DOI or arXiv links
   - Verify citation matches the claim
   - Remove any you can't confirm
   - Example of WRONG: "Cross et al. PRA 2019" cited for decomposition (it's actually quantum volume)

5. **Quiz format:**
   - 5 questions per lesson
   - DO NOT bold correct answers in markdown (leak!)
   - Format: `1. Question text? (a) wrong (b) correct (c) wrong`
   - Store correct answer separately for rendering

6. **Misconception lessons** (short, 5 min):
   - Myth → why tempting → what's actually true → 2-question check
   - Required at: 3.3, 3.7, 6.4, 8.7, 9.9

7. **Self-check lessons:**
   - 1.1: "Can I skip this?" (8 questions) → pass = skip to Phase 2
   - 2.1: "Can I skip this?" (10 questions) → pass = skip to Phase 3

## Phase Structure (from curriculum.md)

**Phase 1: Complex numbers, gently (11 lessons)**
- Opens with self-check
- Euler's formula, polar form, unit circle
- Setup for QFT
- Voice: gentle, no fear

**Phase 2: Linear algebra, gently (15 lessons)**
- Opens with self-check
- Vectors, matrices, eigenvalues
- Dirac notation, tensor products
- Voice: gentle, practical

**Phase 3: One qubit (14 lessons)**
- Misconceptions at 3.3 (superposition) and 3.7 (measurement)
- Bloch sphere, amplitudes vs probabilities, Born rule
- Voice: myth-busting, honest

**Phase 4: Single-qubit gates (12 lessons)**
- X, Y, Z, H, S, T, rotations
- Gates as Bloch sphere rotations
- Voice: geometric intuition

**Phase 5: Many qubits and circuits (12 lessons)**
- CNOT, controlled gates, circuits
- Universal gate sets, depth/width
- Voice: build your first circuit

**Phase 6: Entanglement (13 lessons)**
- Misconception at 6.4
- Bell states, no-cloning, teleportation
- 2022 Nobel, ETH Zurich's 30m test
- Voice: wonder + precision

**Phase 7: Interference and first algorithms (10 lessons)**
- Mach-Zehnder, oracles, Deutsch-Jozsa
- Voice: interference is the whole trick

**Phase 8: Grover's search (11 lessons)**
- Misconception at 8.7
- Addresses 3Blue1Brown's confusion point
- Voice: geometric, not magic

**Phase 9: QFT, phase estimation, Shor (15 lessons)**
- Misconception at 9.9
- 2001 factoring of 15, resource estimates
- Voice: honest about timeline

## After Writing Lessons

### Fix Quiz Rendering
Current problem: Quiz answers are **bolded** in lesson markdown, which shows in rendered text before quiz is taken.

Solution options:
1. Strip `**` markers during quiz parsing
2. Move quiz questions to separate JSON files
3. Use different markdown format that doesn't render

### Audit All Citations
Script to create:
```bash
# Extract all citations from lessons
# Verify each against actual paper
# Check DOI/arXiv links work
# Flag any that don't match claim
```

### Write Playwright E2E Tests
Per spec: Chromium tests for:
- Routing checks
- Lesson rendering at all 3 depth levels
- Quiz scoring and points
- Certificate unlock and verification
- Lab interactions
- No horizontal overflow at 360px and 390px

### Rebuild /docs
```bash
cd /workspace/site
npm run build-lessons  # Markdown → JSON
npm run build          # Build to /docs
```

### Update PR
Report per-phase counts:
- Phase 0: 7/7 ✓
- Phase 1: 11/11 ✓
- etc.

Include desktop + 390px screenshots.

## Git Workflow

**Commit after each phase:**
```bash
git add lessons/p0X-*.md
git commit -m "Complete Phase X: [Title] (Y lessons)"
git push
```

## Token Management

This run stopped at ~50k remaining tokens after:
- Committing specs
- Removing 62 incorrect lessons
- Fixing Phase 0 structure (removed extras)
- Creating this handoff document

Next run should:
1. Write Phase 0 lessons 3-7 (5 lessons)
2. Write Phases 1-2 completely (26 lessons total)
3. If tokens remain, continue with Phase 3+

Estimate: ~400 tokens per quality lesson = need ~44k tokens for Phases 1-2.

## References

- Curriculum spec: `/workspace/spec/curriculum.md`
- Voice guide: `/workspace/spec/voice.md`
- Sample lesson 0.1 in curriculum.md shows full quality expected
- Math verification: `/workspace/site/scripts/verify-math.mjs`

## Critical: Don't Repeat These Mistakes

1. ❌ Don't write "ultra-concise" lessons
2. ❌ Don't bold quiz answers in markdown
3. ❌ Don't cite papers without verifying
4. ❌ Don't claim math facts without testing
5. ✅ DO write full Francesco voice
6. ✅ DO include real hooks and examples
7. ✅ DO complete all three depth levels
8. ✅ DO verify every exercise works
