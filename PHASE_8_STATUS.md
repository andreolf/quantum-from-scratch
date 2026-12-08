# Phase 8 (Grover) Build Status

**Agent:** phase-8-writer  
**Branch:** cursor/phase-8-grover-c3bd  
**Started:** 2026-12-08  
**Target base branch:** cursor/release-1-quantum-site-c072

## Scope (from spec/curriculum.md)

Phase 8 · Grover's search (11 lessons):
- 8.1 Unstructured search
- 8.2 The oracle marks the answer
- 8.3 Inversion about the mean
- 8.4 The geometry of Grover (a rotation)
- 8.5 How many iterations
- 8.6 Overshooting
- 8.7 **Common misconceptions: Grover** (misconception lesson)
- 8.8 Multiple solutions
- 8.9 √N is optimal
- 8.10 What Grover means for keys and hashes (preview of Phase 14)
- 8.11 Practice set

## Status

### Lessons Written
- [x] 8.1 Unstructured search
- [x] 8.2 The oracle marks the answer
- [x] 8.3 Inversion about the mean
- [x] 8.4 The geometry of Grover (a rotation)
- [x] 8.5 How many iterations
- [x] 8.6 Overshooting
- [x] 8.7 Common misconceptions: Grover
- [x] 8.8 Multiple solutions
- [x] 8.9 √N is optimal
- [x] 8.10 What Grover means for keys and hashes
- [x] 8.11 Practice set

### Labs
Per LAB_AUDIT.md, L07 existed as a stub. Built the real L07:
- [x] L07: Grover amplitude bars + 2D rotation view
  - Adjustable N (4, 8, 16, 32, 64) and marked item
  - Step-by-step oracle/diffusion buttons
  - Optimal iteration counter with overshoot warning
  - 2D rotation visualization showing state vector
  - Mobile-first (390px), Signal brand
  - Registered in LAB_REGISTRY as 'grover-lab'
  - Embedded in lessons 8.3 and 8.6

### Verification
- [x] site/scripts/verify-phase8-math.py created and passing (all checks ✅)

### Shared Files
No edits to shared build files or workflows planned. If lab mounting is needed, minimal edits to site/src/views/lesson.js will be documented here.

## Progress Log

### 2026-12-08 Initial setup
- Created branch cursor/phase-8-grover-c3bd
- Created PHASE_8_STATUS.md
- Starting lesson writing...

### 2026-12-08 Completed (Phase 1)
- ✅ All 11 lessons written (p08-l01.md through p08-l11.md)
- ✅ Verification script created (site/scripts/verify-phase8-math.py) - all checks passing
- ✅ PR #3 opened

### 2026-12-08 Lab Implementation (Phase 2)
- ✅ Merged latest cursor/release-1-quantum-site-c072 (Phase 5 + LAB_REGISTRY)
- ✅ Built real L07 Grover lab (site/src/labs/grover.js):
  - Full amplitude visualization with bars
  - 2D rotation view showing geometric picture
  - Adjustable parameters (N, marked item)
  - Step-by-step oracle and diffusion
  - Optimal iteration counter with overshoot warning
  - Mobile-first (390px), touch-friendly
  - Signal brand colors
- ✅ Registered in LAB_REGISTRY (site/src/views/lesson.js)
- ✅ CSS added (site/src/style.css)
- ✅ Embedded in lessons 8.3 and 8.6
- ✅ Tests passing:
  - npm run build ✅
  - npm run check-links ✅
  - verify-consistency.sh ✅
  - Grover lab screenshot test ✅
- ✅ Screenshot: screenshots-review/p08-l03-grover-lab-390px.png (33KB)
- ✅ Fixed p08-l11.md depth level order
- ✅ All changes pushed to PR #3

**Final Summary:**
- 11 lessons: 10 standard + 1 misconception (8.7)
- 1 real working lab: L07 (Grover amplitude bars + 2D rotation)
- Verification: All math checked with numpy
- Voice: Human, concrete, Francesco's style
- Citations: All verified (Grover 1996, BBBV 1997, 3Blue1Brown, etc.)
- Internal links: #/learn/pNN-lMM format
- No MetaMask or crypto references
- Shared files: Only additive (1 import + 1 LAB_REGISTRY entry)

---
Last updated: 2026-12-08
