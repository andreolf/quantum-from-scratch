# QA Fixes Progress

**Last updated:** 2026-12-08  
**Commits:** 11 commits pushed to `cursor/release-1-quantum-site-c072`  
**Branch status:** Ready for items 7, 8, 10, 11, 12, 14

## Completed ✅ (Items 0-6, 9, 13)

### 0. Privacy (URGENT)
- ✅ Deleted `spec/voice.md` with private MetaMask/second-brain content
- ✅ Removed all internal planning specs (`spec/curriculum.md`, `spec/resources-research.md`)
- ✅ Added neutral `STYLE.md` for public brand guidelines

### 1. BASE_URL for lesson fetches
- ✅ Fixed `lesson.js:120` to use `import.meta.env.BASE_URL`
- ✅ Lessons now load correctly under `/quantum-from-scratch/` on GitHub Pages

### 2. KaTeX math rendering
- ✅ Added `preprocessMath()` function to convert `$...$` and `$$...$$` delimiters
- ✅ All 120 lessons now render LaTeX properly instead of showing raw delimiters

### 3. L03 Circuit crash
- ✅ Fixed `const container = container.querySelector` variable redeclaration
- ✅ Lab now mounts and runs correctly

### 4. L05 CHSH real quantum strategy
- ✅ Removed fake `Math.random()<0.1` cheat
- ✅ Implemented correct optimal angles: Alice 0, π/4; Bob ±π/8
- ✅ Proper Bell state correlations with `P(same) = cos²((θ_A - θ_B)/2)`
- ✅ Quantum converges to ~85.4%, classical to 75%

### 5. L02 Bloch sphere complex rewrite
- ✅ Complete rewrite with proper complex numbers `{re, im}`
- ✅ Exact gate matrices: X, Y, Z, H, S, T all correct
- ✅ S gate: properly applies phase `i` (not 1)
- ✅ Y gate: uses `-i` and `i` (not fudged)
- ✅ T gate: uses `e^(iπ/4)` exactly
- ✅ Bloch vector from `⟨X⟩, ⟨Y⟩, ⟨Z⟩` with proper complex conjugates
- ✅ H then S lands on +y axis as required
- ✅ Added `|0⟩` and `|1⟩` labels at poles
- ✅ Axes use coral brand color (#FF6B81)

### 6. L08 QFT phase formula
- ✅ Fixed phase from `2π·j·k/N` to `2π·j·2^k/N` (standard convention)
- ✅ Verified Pause button uses coral (#FF6B81)

### 9. Home hero Bloch sphere
- ✅ Mounted interactive Bloch sphere in `#hero-canvas`
- ✅ Dynamic import keeps it out of initial bundle
- ✅ Users can rotate and interact on landing page

### 13. Repo cleanup
- ✅ Deleted 12 internal status/handoff MD files
- ✅ Removed `screenshots-review/` directory
- ✅ Deleted unused lab files (`bloch-sphere.js`, `circuit-builder.js`, `qft-clocks.js`, `shor.js`)
- ✅ Confirmed `site/src/generated/` in `.gitignore` (build output only)
- ✅ Stale `docs/assets` will be cleaned on next build

## Remaining 🚧 (Items 7, 8, 10, 11, 12, 14)

### 7. Certificate and phase tests (COMPLEX - new feature)
**What's needed:**
- Create 10 phase test JSON files in `/lessons/tests/` (p00-test.md through p09-test.md)
  - Each: 10 questions, 80% pass threshold, drawn from that phase's content
- Wire `renderPhaseTest()` in router (currently never called)
- Add phase test links at end of each phase's last lesson
- Update certificate.js:
  - Add name input field (store in localStorage with completion data)
  - Remove "verified by third parties" text
  - Change URL from `quantum-from-scratch.com/verify` to real Pages URL
  - Fix 0.3/0.7 probability text if present
  - Say plainly: "stored in your browser"
- Update verify view to check localStorage for certificate data

**Files to modify:**
- `/lessons/tests/*.md` (create 10 new files)
- `site/src/certificate.js`
- `site/src/router.js`
- `site/src/views/verify.js`
- Lesson markdown files for phases 0-9 (add test links)

### 8. Mobile overflow fixes (CSS + JS)
**Specific issues:**
- Header nav 417px on 360/390px → needs hamburger menu or compact layout
- Horizontal scroll at 360px anywhere → audit all views
- Onboarding card clipping → check modal max-width
- L04 Mach-Zehnder canvas 429-444px → constrain to viewport
- Lesson body padding excessive on mobile
- White focus outline on `main` from `app.focus()` → use `tabindex=-1` with no outline or `:focus-visible`
- Links still browser blue → change to coral (#FF6B81)
- Range sliders still browser blue → custom track/thumb in coral

**Files to modify:**
- `site/src/style.css` (mobile breakpoints, nav, links, inputs)
- `site/src/main.js` (remove focus() or add tabindex=-1)
- `site/src/labs/mach-zehnder.js` (canvas sizing)
- `site/src/onboarding.js` (card width)

### 10. Citation fixes (CONTENT EDITS)
**Specific fixes in `/lessons/`:**
- `p09-l13.md`: Fix arXiv:2505.15917 title to 'How to factor 2048 bit RSA integers with less than a million noisy qubits'
- `p09-l13.md`: Fix arXiv:2603.28846 title or drop if crypto-framed
- `p06-l07.md`: Fix doi:10.1038/19313 (doesn't exist), fix Nobel PDF 404
- `p08-l07.md`: Fix 3Blue1Brown X post date (not May 2025), correct the stated point
- `p09-l09.md`: Fix RSA-2048 qubit count contradiction
- `p03-l03.md`: Remove spinning-coin analogy from Like-I'm-5 (lesson debunks it)

### 11. Remove crypto/Web3 framing (CONTENT EDITS)
**Specific edits in `/lessons/`:**
- `p00-l05.md`: Remove 'every blockchain transaction', 'If you're in Web3'
- `p09-l12.md`, `p09-l13.md`, `p09-l14.md`: Remove Bitcoin/Ethereum, keep neutral RSA/ECC
- `p00-l07.md`: Remove 'AGENTS.md…points not XP', fix sibling course list
- `p05-l11.md`: Remove 'coming soon'

### 12. Quiz improvements (JS)
**Changes needed:**
- `site/src/quiz.js`:
  - Shuffle option order on render (Fisher-Yates)
  - Update points pill immediately on correct answer
  - Show "+X points" feedback
  - Don't re-award points if already completed

### 14. Test fixes and additions (TEST INFRASTRUCTURE)
**Playwright config:**
- Create `site/playwright.config.js`
- Set `webServer` to serve `/docs` with base `/quantum-from-scratch/`
- Set `baseURL` to `http://localhost:3000/quantum-from-scratch/`

**Script fixes:**
- `site/scripts/verify-math.mjs`: Fix 2 TypeErrors, exit non-zero on failure
- `site/scripts/verify-consistency.sh`: Fix spec path reference

**New e2e tests in `site/tests/`:**
- `math-rendering.spec.js`: Check no raw `$` in rendered lesson HTML
- `mobile-overflow.spec.js`: Check no horizontal scroll at 360px
- `lab-physics.spec.js`: 
  - CHSH win rate converges to ~85.4%
  - H then S lands on +y (Bloch y coordinate > 0.9)
  - QFT phases match 2π·j·2^k/N formula
- `certificate-flow.spec.js`: Navigate to certificate, verify it renders

**Run suite:** `npx playwright test` → must be all green, report exact pass/fail count

## Implementation Notes

**Order recommendation:**
1. Items 10, 11 (content fixes - quick)
2. Item 12 (quiz - straightforward JS)
3. Item 14 (tests - before major changes)
4. Item 8 (mobile CSS - visual QA)
5. Item 7 (certificate - largest feature)

**Testing strategy:**
- Build after each item: `cd site && npm run build`
- Serve /docs: `cd docs && python3 -m http.server 3000`
- Test at http://localhost:3000/quantum-from-scratch/
- Check mobile with viewport 360x640

**Final rebuild:**
After all items, run full build + test suite + push.
