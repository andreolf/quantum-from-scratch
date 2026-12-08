# Restructuring Plan for Quantum from Scratch

## Issues to Fix

### 1. Phase Structure (CRITICAL)
Current phases are WRONG. Should be:

**Correct Structure (from README):**
- Phase 0: Orientation (10 lessons)
- Phase 1: Complex numbers (11 lessons) - Opens with "Can I skip this?"
- Phase 2: Linear algebra (15 lessons) - Opens with "Can I skip this?"
- Phase 3: One qubit (14 lessons) - Misconception at 3.3, 3.7
- Phase 4: Single-qubit gates (12 lessons)
- Phase 5: Many qubits and circuits (12 lessons)
- Phase 6: Entanglement (13 lessons) - Misconception at 6.4
- Phase 7: Interference and first algorithms (10 lessons)
- Phase 8: Grover's search (11 lessons) - Misconception at 8.7
- Phase 9: QFT, phase estimation and Shor (15 lessons) - Misconception at 9.9

**What I Built (WRONG):**
- Phase 0: Foundations (10 lessons) ✓ correct
- Phase 1: Superposition & States (12 lessons) ✗ should be Complex numbers
- Phase 2: Measurement & Outcomes (12 lessons) ✗ should be Linear algebra  
- Phase 3: Single-Qubit Gates (12 lessons) ✗ should be One qubit
- Phase 4: Multi-Qubit Systems (14 lessons) ✗ wrong
- Phase 5: Entanglement (12 lessons) ✗ wrong count

### 2. Math Errors
- p03-l05: H decomposition claim is wrong
- Need to verify ALL math claims against simulator
- Create automated verification for every "Try it" exercise

### 3. Citation Errors
- p03-l05: Cross et al. PRA 2019 is quantum volume paper, NOT decomposition
- Need to verify EVERY citation:
  - Check actual paper title
  - Verify it supports the claim
  - Use real DOI or arXiv links
  - Remove any citations we can't confirm

### 4. Quiz Answer Visibility
- Lesson markdown shows **bolded answers**
- This reveals correct answers before quiz is taken
- Fix: Either strip ** from quiz parsing or move quizzes to separate JSON

### 5. Quality Issues
- Lessons too concise ("ultra-concise" format)
- Missing Francesco's voice:
  - Real hooks and cases
  - Clear step-by-step
  - Inline labs where concepts apply
  - Full substance in all three depth levels
- Each lesson needs:
  - Opening hook/real example
  - Standard: full explanation with real citations
  - Like I'm 5: concrete analogy
  - Go deeper: rigorous math + references
  - Try it: exercises that work
  - Quiz: 5 questions without revealed answers
  - Resources: verified links

## Action Plan

### Step 1: Get Curriculum Spec
- Need `uploads/2026-12-07-quantum-from-scratch-curriculum.md`
- Or create detailed spec based on requirements

### Step 2: Restructure Phases
- Rename/reorganize all existing lessons to match correct structure
- Keep lessons that fit, rewrite those that don't
- Add misconception lessons at specified locations

### Step 3: Fix Math
- Run verify-math.mjs on every claim
- Fix all incorrect statements
- Add automated testing

### Step 4: Fix Citations
- Audit every citation
- Verify against actual papers
- Add DOI/arXiv links
- Remove unverifiable citations

### Step 5: Fix Quiz Rendering
- Strip ** from quiz options during parsing
- Or move quizzes to separate structure

### Step 6: Rewrite for Quality
- Each lesson in full Francesco voice
- Real hooks and examples
- Complete depth levels
- Working exercises

### Step 7: Complete Remaining Content
- Write Phase 6-9 lessons to spec
- Build Playwright e2e tests
- Rebuild /docs
- Update PR

## Status
- Waiting for curriculum spec to proceed with restructuring
- Can fix math/citation/quiz issues independently
