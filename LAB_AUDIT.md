# Lab Audit: Real vs Placeholder

**Date:** 2026-12-08

Per spec/curriculum.md §8, there are 16 interactive labs. Here's the status of each:

## Labs Built (Real Working Components)

| # | Lab | Used In | Status | Location |
|---|---|---|---|---|
| **L01** | Phasor playground | Phase 1 | ✅ **REAL** | `src/labs/phasor.js` |
| **L02** | Bloch sphere you can rotate | 3.9–4.12 | ✅ **REAL** | `src/labs/bloch.js` |
| **L03** | Circuit builder (inline) | 5.x onward | ✅ **REAL** | `src/labs/circuit.js` |

**Details:**
- **L01 (Phasor):** Three.js visualization, angle/magnitude sliders, real-time complex plane, Cartesian + polar display
- **L02 (Bloch sphere):** Three.js 3D sphere, mouse/touch rotation, gate buttons (X,Y,Z,H,S,T,reset), live state display, Bloch coordinates
- **L03 (Circuit builder):** Canvas-based circuit editor, 1-3 qubits, gate palette (H,X,Y,Z,S,T,CNOT,CZ,SWAP,M), tap-to-place interface, live amplitude bars, measurement histogram (1000 shots), Qiskit export

**Mounted in:** `src/views/lesson.js` via `mountPhasorLab()`, `mountBlochLab()`, and `mountCircuitBuilder()`

**Used in lessons:**
- L01: `p01-l03.md` (div#phasor-playground-lab)
- L02: `p03-l09.md`, `p04-l08.md` (div#bloch-sphere-lab)
- L03: `p05-l11.md` (div#circuit-builder-lab)

## Labs Not Yet Built (Placeholders or Missing)

| # | Lab | Used In | Status |
|---|---|---|---|
| L04 | Interference visual | 7.1–7.2 | ❌ Not built |
| L05 | CHSH game | 6.6 | ❌ Not built |
| L06 | Teleportation stepper | 6.10 | ❌ Not built |
| L07 | Grover amplitude bars | 8.x | ❌ Not built |
| L08 | QFT clock wheels | 9.3 | ❌ Not built |
| L09 | Shor on 15 | 9.8–9.11 | ❌ Not built |
| L10 | Decoherence on the sphere | 10.x | ❌ Not built |
| L11 | Surface-code decoder game | 11.8 | ❌ Not built |
| L12 | Take-apart dilution refrigerator | 12.3 | ❌ Not built |
| L13 | Ion trap and atom tweezers | 12.6–12.9 | ❌ Not built |
| L14 | Transpiler visualiser | 13.8 | ❌ Not built |
| L15 | Toy RSA and toy ECC | 14.2–14.9 | ❌ Not built |
| L16 | Lattice and Lamport toys | 14.13–14.14 | ❌ Not built |

## Phase 4 Lab Requirements

**Per spec:** L02 (Bloch sphere) is used in lessons 3.9–4.12

**Current status:**
- ✅ L02 embedded in p03-l09 (Lesson 3.9: The Bloch sphere)
- ⚠️  L02 NOT YET embedded in Phase 4 lessons (4.1-4.12)

**Recommendation:** Add Bloch sphere lab references to Phase 4 lessons where appropriate (especially 4.8: "Gates as rotations on the Bloch sphere").

## Summary

**Built:** 3 real working labs (L01, L02, L03)  
**Placeholder/Missing:** 13 labs (L04-L16)

**Phase 0-5 lab requirements:**  
✅ All labs needed for Phases 0-5 are now real working components.  
✅ No placeholders in Release 1 Phases 0-5.
