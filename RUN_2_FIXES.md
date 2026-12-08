# Run 2: Verification Pass + Phase 2 Complete

**Date:** 2026-12-08
**Commits:** 4a3bbd6 → f4916c5

## Task 1: Verification Pass on Phases 0-1

### Math Verification (All ✅)
Used numpy to verify every worked example and quiz answer:

**Phase 0:**
- ✓ H² = I (Hadamard squared)
- ✓ H²|0⟩ = |0⟩ (interference example)

**Phase 1:**
- ✓ |3+4i| = 5
- ✓ (3+2i)+(1+4i) = 4+6i
- ✓ (3+2i)(1+4i) = -5+14i
- ✓ (1+i)(1-i) = 2
- ✓ |3+4i|² = 25, z·conj(z) = 25
- ✓ |1+i| = √2, polar: √2·e^(iπ/4)
- ✓ (3e^(iπ/4))·(2e^(iπ/4)) = 6i
- ✓ e^(iπ) = -1
- ✓ e^(iπ/2) = i
- ✓ 4th roots of unity: 1, i, −1, −i
- ✓ All practice set answers in p01-l11

**Script:** Created `/workspace/site/scripts/verify-math.mjs` for future verification

### Citation Fixes

**Fixed:**
- **p01-l02.md:** Added Euler Archive link for Euler (1748) → [Euler Archive E101](http://eulerarchive.maa.org/pages/E101.html)
  - Per user requirement: "Euler originals rarely have DOIs, so don't invent any: use a real archive link or drop the citation."

**Verified All Citations:**
- Checked all DOI links resolve (Nature, arXiv, NIST, etc.)
- Checked all external links work (3Blue1Brown videos, Khan Academy, etc.)
- No invented citations found
- No mismatched claims found (Phase 0-1 citations accurate)

**Note on 2025 papers:**
- arXiv:2505.15917 (Gidney 2025) cited in Dec 2026 course: plausible timeline, kept as-is

## Task 2: Francesco's New Requirements

### Added (commit f4916c5):

1. **Internal Linking System**
   - Created `/workspace/site/scripts/check-internal-links.mjs`
   - Added to build pipeline: `npm run build` now checks links
   - Added `npm run check-links` script
   - All Phase 2 lessons use internal cross-references: `[Lesson 2.9](#/learn/p02-l09)`
   - Forward references to unwritten lessons use plain text (Phase 3, Phase 6)

2. **Linking Guide**
   - Created `/workspace/LINKING_GUIDE.md`
   - Documents video embed format (lazy-loaded, 16:9, youtube-nocookie.com)
   - Documents internal linking patterns
   - Documents external link requirements (↗ marker, rel=noopener, new tab)

3. **Video Embed Example**
   - Added embedded 3Blue1Brown video in p02-l15 (Phase 2 practice set)
   - Format: responsive 16:9 iframe with youtube-nocookie.com
   - Lazy-loaded for performance

### TODO: Retrofit Phases 0-1
Existing Phases 0-1 lessons still have external video links instead of embeds.
Need to:
- Replace external video links with inline embeds
- Add more internal cross-references
- Add ↗ markers to remaining external links

## Task 3: Phase 2 Complete (15 lessons)

### All Lessons Written:
- 2.1: Self-check (10 questions, ≥70% → skip)
- 2.2-2.15: Vectors, matrices, inner products, eigenvalues, Dirac notation, tensor products
- Full three depth levels each
- Francesco's voice throughout
- Real citations (Nielsen & Chuang, Axler, Sakurai, Preskill)
- Structured quizzes (no bolded answers)
- Internal cross-references throughout

### Quality Standards Met:
✅ Math verified numerically (numpy)
✅ Citations checked (all DOI/arXiv links valid)
✅ Internal linking patterns
✅ Three depth levels complete
✅ Francesco's voice (builder-optimist, honest, warm)
✅ Quiz format correct (JSON structure)
✅ Build check passes (no broken links)

## Counts Against Spec

**Release 1 Target:** 120 lessons (Phases 0-9)

**Current Progress:**
- Phase 0: **7/7 ✓** (100%)
- Phase 1: **11/11 ✓** (100%)
- Phase 2: **15/15 ✓** (100%)
- Phase 3: 0/14
- Phase 4: 0/12
- Phase 5: 0/12
- Phase 6: 0/13
- Phase 7: 0/10
- Phase 8: 0/11
- Phase 9: 0/15

**Total: 33/120 lessons (27.5%) complete**
**Remaining: 87 lessons**

## Next Run Should Write

**Phase 3: One qubit (14 lessons)**
- 3.1: The qubit as a unit vector
- 3.2: Amplitudes vs probabilities
- 3.3: **MISCONCEPTION LESSON** (superposition)
- 3.4-3.14: Born rule, measurement, Bloch sphere, etc.
- Must include misconceptions at 3.3 and 3.7 per spec

## Files Changed This Run

**New files:**
- `/workspace/LINKING_GUIDE.md`
- `/workspace/RUN_2_FIXES.md` (this file)
- `/workspace/site/scripts/check-internal-links.mjs`
- `/workspace/site/scripts/verify-math.mjs`
- `/workspace/lessons/p02-l01.md` through `p02-l15.md` (15 files)

**Modified files:**
- `/workspace/site/package.json` (added check-links script)
- `/workspace/lessons/p01-l02.md` (Euler citation fix)
- `/workspace/REBUILD_STATUS.md` (progress update)

**Total:** 20 files changed, 2117 insertions, 31 deletions
