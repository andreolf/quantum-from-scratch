# Lab Screenshots L04-L06

## Status
Lab files exist and are registered in LAB_REGISTRY. Screenshots need to be captured manually.

## Labs to Screenshot

### L04: Mach-Zehnder Interferometer
- **File**: `site/src/labs/mach-zehnder.js`
- **Div ID**: `mach-zehnder-lab`
- **Used in**: Lessons 7.1, 7.2
- **Screenshot at**: 390px width (mobile-first)
- **States to capture**:
  1. φ = 0° (all photons to detector A)
  2. φ = 90° (50/50 split)
  3. φ = 180° (all photons to detector B)

### L05: CHSH Game
- **File**: `site/src/labs/chsh-game.js`
- **Div ID**: `chsh-game-lab`
- **Used in**: Lesson 6.6
- **Screenshot at**: 390px width (mobile-first)
- **States to capture**:
  1. Initial state (before playing)
  2. After playing classical strategy (~75% win rate)
  3. After playing quantum strategy (~85% win rate)

### L06: Quantum Teleportation Stepper
- **File**: `site/src/labs/teleportation.js`
- **Div ID**: `teleportation-lab`
- **Used in**: Lesson 6.10
- **Screenshot at**: 390px width (mobile-first)
- **States to capture**:
  1. Step 1: Alice has |ψ⟩
  2. Step 3: Bell measurement
  3. Step 6: Bob has |ψ⟩ (complete)

## How to Capture Screenshots

```bash
# Start the dev server
cd site
npm install
npm run dev

# Open browser to localhost:5173
# Navigate to the lesson containing the lab
# Resize browser window to 390px width
# Screenshot the lab at different states

# Save screenshots as:
# screenshots-review/l04-mach-zehnder-{state}.png
# screenshots-review/l05-chsh-game-{state}.png
# screenshots-review/l06-teleportation-{state}.png
```

## Verification Checklist

For each lab screenshot:
- [ ] 390px width (mobile viewport)
- [ ] Signal brand colors visible (black, #EEFF41 highlight)
- [ ] Touch-friendly controls (large tap targets)
- [ ] Archivo font used
- [ ] No placeholder text or errors
- [ ] Coral #FF6B81 only for danger/error states (if any)
- [ ] Proper contrast for accessibility
