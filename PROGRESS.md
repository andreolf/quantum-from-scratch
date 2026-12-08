# QA Fixes Progress

## Completed ✅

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

## Remaining 🚧

### 7. Certificate and phase tests
- Create phase test data for phases 0-9 (10 questions each, 80% pass threshold)
- Wire `renderPhaseTest` function (currently never called)
- Add name input to certificate
- Remove third-party verification claims
- Use real Pages URL, not `quantum-from-scratch.com/verify`
- Fix 0.3/0.7 text to match reality

### 8. Mobile overflow fixes
- Header nav 417px wide on 360/390px screens - make it fit
- Fix horizontal scroll at 360px
- Fix onboarding card clipping
- Fix L04 canvas overflow (429-444px)
- Fix lesson body padding on mobile
- Remove white focus outline on main (`tabindex=-1`, no outline or `:focus-visible`)
- Style links and range sliders in coral (#FF6B81) not browser blue

### 9. Home hero Bloch sphere
- Mount small Bloch sphere in `#hero-canvas`

### 10. Citation fixes
- 9.13: Fix arXiv:2505.15917 title (real: 'How to factor 2048 bit RSA integers...')
- 9.13: Fix arXiv:2603.28846 title or drop if crypto-framed
- 6.7: Fix doi:10.1038/19313 (doesn't exist) and Nobel PDF 404
- 8.7: Fix 3B1B X post date (wrong: May 2025) and misstated point
- 9.9: Fix RSA-2048 qubit contradiction
- 3.3: Remove spinning-coin picture from Like-I'm-5 (lesson debunks it)

### 11. Remove crypto/Web3 framing
- 0.5: Remove 'every blockchain transaction', 'If you're in Web3'
- 9.12-9.14: Remove Bitcoin/Ethereum mentions, keep neutral RSA/ECC
- 0.7: Remove 'AGENTS.md…points not XP'
- Fix sibling courses (real: Mechanical Engineering, Mechatronics, AI Safety, Security from Scratch)
- 5.11: Remove 'coming soon'

### 12. Quiz improvements
- Shuffle option order per render
- Update points pill immediately
- Show points earned

### 13. Repo cleanup
- Delete stale `docs/assets` bundles
- Delete root status/handoff md files (keep one short README)
- Delete `screenshots-review/`
- Delete debug specs and unused lab files (`bloch-sphere.js`, `circuit-builder.js`, `qft-clocks.js`, `shor.js`)
- Make lesson JSON build output only (remove from `src/`)

### 14. Test fixes and additions
- Add `playwright.config.js` with webServer serving `/docs` under `/quantum-from-scratch/`
- Fix `verify-math.mjs` (2 TypeErrors, make it exit non-zero on error)
- Fix `verify-consistency.sh` spec path
- Add e2e checks:
  - No raw `$` in rendered lessons
  - No horizontal overflow at 360px
  - Lab physics: CHSH win rate, H then S = +y, QFT phases
  - Certificate reachable
- Run full suite, report exact count
- Must be all green ✅
