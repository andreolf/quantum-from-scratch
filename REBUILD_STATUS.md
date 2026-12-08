# Rebuild Status - Release 1

**Last updated:** 2026-12-08

## Completed Phases

✅ **Phase 0: Orientation (7/7 lessons)**  
✅ **Phase 1: Complex numbers, gently (11/11 lessons)**  
✅ **Phase 2: Linear algebra, gently (15/15 lessons)**  
✅ **Phase 3: One qubit (14/14 lessons)**  
✅ **Phase 4: Single-qubit gates (12/12 lessons)** 🎉 NEW

## Progress: 59/120 lessons complete (49.2%)

| Phase | Complete | Total | %   |
|-------|----------|-------|-----|
| 0     | 7        | 7     | 100%|
| 1     | 11       | 11    | 100%|
| 2     | 15       | 15    | 100%|
| 3     | 14       | 14    | 100%|
| 4     | 12       | 12    | 100%|
| 5     | 0        | 12    | 0%  |
| 6     | 0        | 13    | 0%  |
| 7     | 0        | 10    | 0%  |
| 8     | 0        | 11    | 0%  |
| 9     | 0        | 15    | 0%  |

## Phase 4 Details (Complete)

**4.1** Gates are unitaries  
**4.2** X (the quantum NOT)  
**4.3** Z and phase flips  
**4.4** Y  
**4.5** Hadamard  
**4.6** S and T  
**4.7** Rotation gates Rx, Ry, Rz  
**4.8** Gates as rotations on the Bloch sphere (with Bloch lab embed)  
**4.9** Composing gates  
**4.10** HZH = X and other identities  
**4.11** Any single-qubit gate from rotations  
**4.12** Practice set

✅ All lesson titles match spec exactly  
✅ All math verified numerically (verify-phase4-math.py)  
✅ Bloch sphere lab embedded in 4.8  
✅ Francesco's voice throughout  
✅ Three depth levels per lesson  
✅ Structured JSON quizzes (5 questions each)

## Labs Status (Real vs Placeholder)

**Real Working Labs (2/16):**
- ✅ **L01** Phasor playground → used in Phase 1
- ✅ **L02** Bloch sphere → used in 3.9, 4.8

**Placeholder/Not Built (14/16):**
- L03-L16 (Circuit builder, Interference, CHSH, etc.)

See `/workspace/LAB_AUDIT.md` for full details.

## Screenshots Captured (390px mobile)

✅ `/screenshots-review/p01-l03-phasor-lab-390px.png`  
✅ `/screenshots-review/p03-l09-bloch-lab-390px.png`  
✅ `/screenshots-review/p01-l02-quiz-390px.png`

All captured at 390×844 (mobile viewport) using Playwright.

## Quality Requirements

✅ Math verified numerically (Phases 3 & 4)  
✅ Internal links checked at build time  
✅ External links open in new tab with rel="noopener"  
✅ Videos embedded as lazy-loaded 16:9 iframes  
✅ Francesco's voice maintained  
✅ Three complete depth levels per lesson  
✅ Structured JSON quizzes (70% passing threshold)

## Next: Phase 5 (Many qubits and circuits)

**Phase 5 · Many qubits and circuits (12 lessons)**

5.1 Two qubits, four amplitudes  
5.2 Reading a circuit diagram  
5.3 CNOT  
5.4 CZ and controlled gates  
5.5 SWAP  
5.6 Toffoli and reversible classical logic  
5.7 Measuring part of a system  
5.8 Universal gate sets  
5.9 Circuit depth and width  
5.10 Why simulating n qubits needs 2ⁿ numbers  
5.11 Building your first circuit inline  
5.12 Practice set

## Technical Details

**Build system:** Vite + three.js + marked + KaTeX  
**Lessons compiled:** `npm run lessons` (59 lessons → JSON)  
**Site built:** `npm run build` → `/workspace/docs/`  
**Link checker:** `scripts/check-internal-links.mjs`  
**Math verification:** Python scripts with numpy  

**Branch:** `cursor/release-1-quantum-site-c072`  
**Base:** `main`
