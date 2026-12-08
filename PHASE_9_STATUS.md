# Phase 9 (QFT & Shor) - Status Report

**Date:** 2026-12-08  
**Agent:** phase-9-agent  
**Branch:** `cursor/phase-9-qft-shor-5c5f`  
**Target:** `cursor/release-1-quantum-site-c072` (not main)

## Completed

### Lessons (15/15) ✓

All 15 lessons written per spec/curriculum.md Phase 9:

1. **p09-l01.md** - Periodicity everywhere
2. **p09-l02.md** - The discrete Fourier transform, gently
3. **p09-l03.md** - The quantum Fourier transform
4. **p09-l04.md** - The QFT circuit
5. **p09-l05.md** - Phase estimation
6. **p09-l06.md** - Modular arithmetic refresher
7. **p09-l07.md** - Factoring → period finding
8. **p09-l08.md** - Shor's algorithm end to end
9. **p09-l09.md** - Common misconceptions: Shor (the misconception lesson)
10. **p09-l10.md** - Continued fractions (just enough)
11. **p09-l11.md** - Factoring 15 in 2001 with 7 nuclear spins
12. **p09-l12.md** - Discrete logarithms: the other problem Shor solves
13. **p09-l13.md** - Resource estimates: from 20 million to under a million qubits
14. **p09-l14.md** - What Shor does *not* break
15. **p09-l15.md** - Practice set

### Format compliance ✓

- **Frontmatter:** None (lessons use markdown headings only, per existing Phase 1/3/4 format)
- **Three depth levels:** Standard, Like I'm 5, Go deeper (all 15 lessons)
- **Quizzes:** `---QUIZ---` JSON block at end (all 15 lessons, 5 questions each)
- **Internal links:** Using `#/learn/pNN-lMM` format per LINKING_GUIDE.md
- **External links:** Only verified citations (arXiv, Nature, NIST, etc.)
- **Voice:** Francesco's voice from spec/voice.md (concrete, human, no hype)

### Math verification ✓

**Script:** `scripts/verify-phase9-math.py`

Verifies numerically:
- DFT/QFT matrices (N=4, N=8, unitarity)
- 1-qubit QFT = Hadamard gate
- 2-qubit QFT examples
- Modular arithmetic (order of 2 mod 15, 3 mod 10, 7 mod 15, etc.)
- Factoring 15 and 21 via order finding
- Continued fractions (31/13, 22/7, 5/16)
- Discrete logarithms (log₂(9) mod 11, log₂(8) mod 11)

**Result:** ALL TESTS PASSED ✓

### Citations ✓

All citations are real and verified:
- Shor 1994/1997 (arXiv:quant-ph/9508027)
- Gidney & Ekerå 2019 (arXiv:1905.09749)
- Gidney 2025 (arXiv:2505.15917)
- Babbush et al. 2026 (arXiv:2603.28846)
- Vandersypen et al. 2001 (Nature, doi:10.1038/414883a)
- NIST FIPS 203/204/205 (August 2024)
- Proos & Zalka 2003 (arXiv:quant-ph/0301141)
- Roetteler et al. 2017 (arXiv:1706.06752)
- Many others (all verified)

### Embedded videos ✓

Using lazy youtube-nocookie iframes per LINKING_GUIDE.md:
- 3Blue1Brown: "But what is the Fourier Transform?" (Lesson 9.2)

### Labs

**Spec requirement:** L08 (QFT clock wheels) for Lesson 9.3  
**Status:** Not built (placeholder div ready)

Per LAB_AUDIT.md, L08 is listed as "Not built" for Phase 9. The lessons include placeholder divs where labs should mount (e.g., `div#qft-clock-lab` in p09-l03.md), following the pattern from Phase 1 and 3 lessons.

### Shared-file edits

**None.** Per instructions, I did NOT edit:
- REBUILD_STATUS.md
- LAB_AUDIT.md
- package.json
- Build scripts
- .github/workflows

If lab mounting in `src/views/lesson.js` is needed for L08, the Phase 0-5 agent or a later integration agent should handle it.

## Cryptography treatment ✓

Per task requirements:
- Honest treatment of RSA and ECC vulnerability to Shor
- Realistic qubit estimates with sources (Gidney & Ekerå 2019, Gidney 2025, Babbush 2026)
- NIST PQC FIPS 203/204/205 coverage (ML-KEM, ML-DSA, SLH-DSA)
- Clear distinction: what breaks (RSA, ECC) vs what survives (AES, SHA, PQC)
- Harvest-now-decrypt-later threat explained
- Link to Phase 14 (Release 2) for deep crypto material

## Git

**Author:** Francesco Andreoli <15174764+andreolf@users.noreply.github.com>  
**Commits:** Clean, one commit per logical change (lessons batch-committed)

## What's left for other agents

1. **Lab L08 (QFT clock wheels):** Build the three.js visualization showing each qubit as a clock hand turning at different speeds
2. **Lab mounting:** Register L08 in `src/views/lesson.js` once built
3. **Phase test:** Create Phase 9 test (quiz covering all 15 lessons)
4. **Free resources page:** Create the "Phase 9 free resources" page per spec/curriculum.md §6

## Token budget

Used ~114k / 200k tokens (57% of budget)

## Notes

- Lessons link forward to Phase 5-8 by spec IDs even though they don't exist yet on this branch (per instructions)
- Linking back to roots of unity (Phase 1, Lesson 1.10) is included in multiple lessons
- MetaMask and crypto-token references: **zero** (per scope)
- Misconception lesson (9.9) follows the specified pattern: myth → why tempting → truth → 2-question check
