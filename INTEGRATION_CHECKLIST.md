# Integration Checklist for Phase 6-9 PRs

**Last updated:** 2026-12-08

This document ensures smooth integration of parallel Phase 6-9 PRs into the main Release 1 branch.

## Lab Registry (Data-Driven)

**File:** `site/src/views/lesson.js`

Labs are now registered in a central `LAB_REGISTRY` object:

```javascript
const LAB_REGISTRY = {
  'phasor-playground-lab': mountPhasorLab,
  'bloch-sphere-lab': mountBlochLab,
  'circuit-builder-lab': mountCircuitBuilder,
  // Add future labs here:
  // 'interference-lab': mountInterferenceLab,
  // 'chsh-game-lab': mountCHSHLab,
  // etc.
};
```

### To Add a New Lab (Parallel PRs):

1. Create lab file in `site/src/labs/your-lab.js` with `export function mountYourLab(container)`
2. Import in `site/src/views/lesson.js`: `import { mountYourLab } from '../labs/your-lab.js';`
3. Add ONE line to `LAB_REGISTRY`: `'your-lab-id': mountYourLab,`
4. Embed in lesson markdown: `<div id="your-lab-id"></div>`

**Merge conflicts:** Only in the `LAB_REGISTRY` object — resolve by keeping all entries from both branches.

## Production Build

**Base path:** `/quantum-from-scratch/`  
**Output:** `/docs` directory  
**Build command:** `npm run build` (includes lesson compilation + link checking)

### Vite Config

```javascript
base: process.env.NODE_ENV === 'production' ? '/quantum-from-scratch/' : './',
```

Production build automatically uses the correct base path.

## Link Checker

**File:** `site/scripts/check-internal-links.mjs`

**Currently tolerates missing Phase 6-9 targets** until those PRs land:
- Links to `#/learn/p06-*`, `#/learn/p07-*`, `#/learn/p08-*`, `#/learn/p09-*` show warnings but don't fail
- Once all Phase PRs are merged, these warnings will disappear

**To run:** `npm run check-links`

**Valid internal routes:**
- `#/learn/pXX-lYY` — lesson links
- `#/roadmap` — roadmap page
- `#/progress` — progress tracker
- `#/verify` — certificate verification
- `#/resources` — resources page

## E2E Tests

**File:** `site/tests/e2e-comprehensive.spec.js`

Covers:
- ✅ Home page loading
- ✅ Onboarding flow
- ✅ Depth level toggle
- ✅ Quiz flow and points
- ✅ Lab mounting (L01, L02, L03)
- ✅ Certificate flow
- ✅ Roadmap and resources pages
- ✅ No console errors
- ✅ Navigation between lessons

**Viewports tested:** 390px mobile, 1280px desktop

**To run:** `npm run test:e2e` (requires server running on `http://localhost:3000`)

## Consistency Requirements

All lessons in Phases 0-9 must follow:

### Depth Level Order (Required)
1. `## Standard` — first
2. `## Like I'm 5` — second
3. `## Go deeper` — third

✅ Phases 0-5 verified consistent

### Quiz Format (Required)
- 5 questions per lesson (practice sets can vary)
- Each question must have `"explanation"` field
- Use `---QUIZ---` and `---END-QUIZ---` markers
- JSON format between markers

✅ Phases 0-5 verified: all quizzes have explanations

### Lesson Titles (Required)
- Must match `spec/curriculum.md` exactly
- Checked during build with `npm run check-links`

✅ Phases 0-5 verified against spec

## Merge Strategy for Phase 6-9 PRs

1. **Phase 6-7 PR** merges first (branch A)
2. **Phase 8 PR** merges second (branch B)
   - Resolve lab registry conflicts by keeping both entries
   - Rebase on updated main
3. **Phase 9 PR** merges last (branch C)
   - Resolve lab registry conflicts by keeping both entries
   - Rebase on updated main

## Final Integration Checklist

Before merging each PR:

- [ ] `npm run lessons` succeeds
- [ ] `npm run check-links` passes (warnings OK for future phases)
- [ ] `npm run build` succeeds
- [ ] `npm run test:e2e` passes (run local server first)
- [ ] Lab registry entry added (if new lab)
- [ ] Lesson titles match spec exactly
- [ ] Depth levels in correct order
- [ ] All quizzes have explanations
- [ ] Screenshots captured at 390px for new labs
- [ ] Math verified numerically (create verify-phaseX-math.py)

## After All PRs Merge

- [ ] Remove Phase 6-9 tolerance from link checker
- [ ] Run full e2e test suite
- [ ] Update REBUILD_STATUS.md progress (should be 120/120)
- [ ] Update LAB_AUDIT.md (all labs L01-L16 should be real)
- [ ] Final production build
- [ ] Deploy to GitHub Pages

## Contact

Questions about integration? Check this file first, then consult:
- `/workspace/spec/curriculum.md` — source of truth for lesson structure
- `/workspace/LAB_AUDIT.md` — lab status and requirements
- `/workspace/REBUILD_STATUS.md` — overall progress
