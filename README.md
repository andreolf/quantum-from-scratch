# Quantum from Scratch

A free, open-source quantum computing course by Francesco Andreoli.

**Live site:** https://andreolf.github.io/quantum-from-scratch/

## Project Status: Release 1 Foundation (In Progress)

This repository contains the foundation for Release 1 of "Quantum from Scratch". The core architecture is complete and functional, but content generation is ongoing.

### ✅ Complete

- **Core site infrastructure** (Vite + vanilla JS + three.js)
- **Routing and navigation** with hash-based routing
- **Progress system** with points, streaks, localStorage persistence
- **Three depth levels** ("Like I'm 5", "Standard", "Go deeper") with inline switching
- **Statevector simulator** (up to 5 qubits) with unit tests
  - Complex number operations
  - Single-qubit gates (X, Y, Z, H, S, T)
  - Two-qubit gates (CNOT)
  - Bell state creation verified
- **Signal brand design** (pure black #000, highlighter #EEFF41, Archivo font, coral #FF6B81 for errors)
- **Mobile-first responsive** layout
- **Lesson build system** (Markdown → JSON)
- **Sample lessons** demonstrating the structure:
  - p00-l01: What a quantum computer is (and isn't)
  - p00-l02: Bits, probabilities and why "both 0 and 1" is misleading

### 🚧 In Progress / Remaining Work

#### Content (118 of 120 lessons need writing)

**Phase 0 (Orientation)** - 5 more lessons needed:
- 0.3: How this course works
- 0.4: The hype filter
- 0.5: Is quantum relevant to me?
- 0.6: Your toolkit
- 0.7: The roadmap

**Phases 1-9** - 113 lessons needed:
- Phase 1: Complex numbers (11 lessons)
- Phase 2: Linear algebra (15 lessons)
- Phase 3: One qubit (14 lessons)
- Phase 4: Single-qubit gates (12 lessons)
- Phase 5: Many qubits and circuits (12 lessons)
- Phase 6: Entanglement (13 lessons)
- Phase 7: Interference and first algorithms (10 lessons)
- Phase 8: Grover's search (11 lessons)
- Phase 9: QFT, phase estimation and Shor (15 lessons)

Each lesson requires:
- Three depth level versions (Like I'm 5, Standard, Go deeper)
- Exercises
- Quiz (3-5 questions)
- Source citations

#### Interactive Labs

Nine labs need implementation:
1. **Phasor playground** - Complex number visualization
2. **Bloch sphere** (3D, rotatable, with gate buttons) - three.js
3. **Circuit builder** - Inline 5-qubit circuit editor with live statevector
4. **Mach-Zehnder interference** - Adjustable phase slider
5. **CHSH Bell game** - Interactive game showing 85% vs 75%
6. **Teleportation stepper** - Step-by-step protocol
7. **Grover amplitude bars** - Animated inversion about the mean
8. **QFT clock wheels** - Rotating phase visualization
9. **Shor on 15** - Interactive factoring demo

Each lab needs:
- Touch-friendly controls (44px tap targets minimum)
- Present mode (9:16 and 16:9 for screen recording)
- Reduced motion support

#### Tests

- **Unit tests:** Extend statevector tests for Grover (2-3 qubits) and Shor period finding
- **Playwright e2e tests:** 
  - Routing checks
  - Lesson rendering at all three depth levels
  - Quiz scoring and points
  - Certificate unlock and verification
  - Lab interactions
  - No horizontal overflow at 360px and 390px viewports

#### Additional Features

- Quiz rendering and scoring system
- Phase tests (10 tests, one per phase)
- Certificate generation with verification codes
- Roadmap page (fully designed)
- Free resources pages (one per phase, 0-9)
- Phase 10-15 "coming in Release 2" markers

## Development

```bash
cd site
npm install
npm run dev        # Start dev server
npm run build      # Build for production
npm run test:sim   # Run unit tests
npm run test:e2e   # Run Playwright tests (after build)
```

## Lesson Format

Lessons are written in Markdown with three sections:

```markdown
# Lesson Title

## Standard
Main explanation with friendly maths...

## Like I'm 5
Everyday analogy, no equations...

## Go deeper
Full derivations, proofs, references to Nielsen & Chuang...

### Try it
Inline lab exercise...

### Quick quiz
1. Question (a) wrong (b) **correct** (c) wrong
...

### Free resources
Links to external materials...
```

Build with: `npm run lessons`

## Architecture

- **Vite** build system
- **Vanilla JavaScript** (ES modules)
- **three.js** for 3D Bloch sphere and labs
- **KaTeX** for math rendering
- **marked** for Markdown parsing
- **localStorage** for progress tracking
- **GitHub Pages** deployment via `/docs` directory

## Design System

- **Font:** Archivo (400, 700)
- **Colors:**
  - Background: `#000` (pure black)
  - Text: `#fff`
  - Accent/Highlight: `#EEFF41` (highlighter yellow)
  - Error/Danger: `#FF6B81` (coral)
  - Gray scale: `#1a1a1a`, `#2a2a2a`, `#3a3a3a`

## References

The curriculum is based on:
- Nielsen & Chuang, *Quantum Computation and Quantum Information*
- Curriculum document: `uploads/2026-12-07-quantum-from-scratch-curriculum.md`
- Learning research: `uploads/2026-12-07-quantum-learning-resources-research.md`
- Voice guide: `uploads/2026-10-31-founder-brain.md`

## Contributing

This is Francesco Andreoli's personal educational project. Contributions welcome but please open an issue first to discuss.

## License

MIT License - see LICENSE file

## Sibling Courses

Part of the "from Scratch" series:
- [Mechanical Engineering from Scratch](https://andreolf.github.io/mechanical-engineering-from-scratch/)
- [Mechatronics from Scratch](https://andreolf.github.io/mechatronics-from-scratch/)
- [AI Safety from Scratch](https://andreolf.github.io/ai-safety-from-scratch/)
- [Security from Scratch](https://andreolf.github.io/security-from-scratch/)

---

**Author:** Francesco Andreoli ([@francescoswiss](https://twitter.com/francescoswiss))  
**Repository:** https://github.com/andreolf/quantum-from-scratch
