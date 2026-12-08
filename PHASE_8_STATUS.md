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
Per LAB_AUDIT.md, L07 (Grover amplitude bars) already exists at site/src/labs/grover.js.
- [x] L07: Grover amplitude bars (already built, referenced in lessons 8.3 and 8.6)

### Verification
- [x] site/scripts/verify-phase8-math.py created and passing (all checks ✅)

### Shared Files
No edits to shared build files or workflows planned. If lab mounting is needed, minimal edits to site/src/views/lesson.js will be documented here.

## Progress Log

### 2026-12-08 Initial setup
- Created branch cursor/phase-8-grover-c3bd
- Created PHASE_8_STATUS.md
- Starting lesson writing...

### 2026-12-08 Completed
- ✅ All 11 lessons written (p08-l01.md through p08-l11.md)
- ✅ Verification script created (site/scripts/verify-phase8-math.py) - all checks passing
- ✅ Ready for PR

**Summary:**
- 11 lessons: 10 standard lessons + 1 misconception lesson (8.7)
- 1 lab: L07 (Grover amplitude bars) already built, integrated in lessons 8.3 and 8.6
- Verification: All numerical examples verified with numpy
- Voice: Human, concrete, Francesco's style
- Citations: All verified (Grover 1996, BBBV 1997, 3Blue1Brown, etc.)
- Internal links: Used throughout
- No MetaMask or crypto-token references

---
Last updated: 2026-12-08
