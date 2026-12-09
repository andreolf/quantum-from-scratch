#!/usr/bin/env node
/**
 * Fix R2 lab mounting issues:
 * 1. Add missing labs (decoherence, crypto-toy-rsa-ecc, crypto-lattice-lamport)
 * 2. Fix existing R2 labs to use class="lab-embed" with proper content
 * 3. Remove duplicate labs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../lessons');

// Lab descriptions
const labDescriptions = {
  'decoherence-lab': {
    title: 'Lab L10: Decoherence on the Bloch Sphere',
    desc: 'Adjust T₁ and T₂ sliders, initialize |+⟩, |iY⟩ or |0⟩, and watch the Bloch vector decay under amplitude and phase damping. See how T₂ ≤ 2T₁ constraint works.',
    fallback: 'Visualize T₁ (amplitude damping) and T₂ (phase damping) on the Bloch sphere.'
  },
  'surface-code-lab': {
    title: 'Lab L11: Surface code error correction',
    desc: 'Inject X and Z errors on a 3×3 surface code, measure stabilizers, see the syndrome, and watch automatic error correction.',
    fallback: 'Interactive surface code with error injection and syndrome measurement.'
  },
  'dilution-fridge-lab': {
    title: 'Lab L12: Dilution refrigerator',
    desc: 'Explore the layers of a dilution fridge: mixing chamber at 10 mK, still at 700 mK, 4K and 50K stages. Tap layers to see temperatures, power dissipation, and cooling mechanisms.',
    fallback: 'Interactive 3D model of a dilution refrigerator with take-apart layers.'
  },
  'ion-trap-lab': {
    title: 'Lab L13: Ion trap and atom tweezers',
    desc: 'See a linear ion chain (5 ⁴⁰Ca⁺ ions spaced 5 μm). Tap to apply gates (X, CNOT), watch phonon excitations, and compare with neutral atom tweezers.',
    fallback: 'Visualize trapped ions, Raman gates, and phonon modes.'
  },
  'transpiler-viz-lab': {
    title: 'Lab L14: Transpiler visualizer',
    desc: 'Write a 3-qubit circuit, see it transpiled to a linear topology (SWAP insertion), optimized (gate cancellation), and mapped to a heavy-hex layout. Compare gate counts.',
    fallback: 'Interactive transpiler: input circuit, see SWAP routing and optimization.'
  },
  'crypto-toy-rsa-ecc-lab': {
    title: 'Lab L15: Toy RSA and ECC',
    desc: 'Pick two 2-digit primes, generate RSA keys, encrypt/decrypt a message. Then try toy ECC on a small curve: pick a point, do scalar multiplication, see the discrete log problem.',
    fallback: 'Interactive toy RSA with 2-digit primes and toy ECC on a small curve.'
  },
  'crypto-lattice-lamport-lab': {
    title: 'Lab L16: Lattice and Lamport signatures',
    desc: 'See a 2D lattice with LWE noise: b = ⟨a, s⟩ + e (mod 13). Try to solve for the secret. Then sign a message with Lamport one-time signature (real SHA-256).',
    fallback: 'Interactive LWE lattice and Lamport one-time signature demo.'
  }
};

function wrapLabEmbed(labId, description) {
  const { title, desc, fallback } = description;
  return `
<div class="lab-embed" id="${labId}">
  <p><strong>${title}</strong></p>
  <p>${desc}</p>
  <p><em>Lab loads here in the full site. For now, ${fallback}</em></p>
</div>
`.trim();
}

// Fixes to apply
const fixes = [
  // Add decoherence-lab to p10-l02 (before "Like I'm 5")
  {
    file: 'p10-l02.md',
    action: 'insert',
    before: '## Like I\'m 5',
    content: `\n\n### Interactive lab: Decoherence\n\n${wrapLabEmbed('decoherence-lab', labDescriptions['decoherence-lab'])}\n`
  },
  
  // Add crypto-toy-rsa-ecc-lab to p14-l06 (before "Like I'm 5")
  {
    file: 'p14-l06.md',
    action: 'insert',
    before: '## Like I\'m 5',
    content: `\n\n### Interactive lab: Toy RSA and ECC\n\n${wrapLabEmbed('crypto-toy-rsa-ecc-lab', labDescriptions['crypto-toy-rsa-ecc-lab'])}\n`
  },
  
  // Add crypto-lattice-lamport-lab to p14-l14 (before "Like I'm 5")
  {
    file: 'p14-l14.md',
    action: 'insert',
    before: '## Like I\'m 5',
    content: `\n\n### Interactive lab: Lattice and Lamport\n\n${wrapLabEmbed('crypto-lattice-lamport-lab', labDescriptions['crypto-lattice-lamport-lab'])}\n`
  },
  
  // Fix surface-code-lab in p11-l06
  {
    file: 'p11-l06.md',
    action: 'replace',
    find: '<div id="surface-code-lab"></div>',
    replace: wrapLabEmbed('surface-code-lab', labDescriptions['surface-code-lab'])
  },
  
  // Fix dilution-fridge-lab in p12-l03
  {
    file: 'p12-l03.md',
    action: 'replace',
    find: '<div id="dilution-fridge-lab"></div>',
    replace: wrapLabEmbed('dilution-fridge-lab', labDescriptions['dilution-fridge-lab'])
  },
  
  // Fix ion-trap-lab in p12-l06
  {
    file: 'p12-l06.md',
    action: 'replace',
    find: '<div id="ion-trap-lab"></div>',
    replace: wrapLabEmbed('ion-trap-lab', labDescriptions['ion-trap-lab'])
  },
  
  // Fix transpiler-viz-lab in p13-l08
  {
    file: 'p13-l08.md',
    action: 'replace',
    find: '<div id="transpiler-viz-lab"></div>',
    replace: wrapLabEmbed('transpiler-viz-lab', labDescriptions['transpiler-viz-lab'])
  },
  
  // Remove duplicate bloch-sphere-lab from p04-l08
  {
    file: 'p04-l08.md',
    action: 'remove',
    pattern: /<div [^>]*id="bloch-sphere-lab"[^>]*>[\s\S]*?<\/div>/
  },
  
  // Remove duplicate mach-zehnder-lab from p07-l02
  {
    file: 'p07-l02.md',
    action: 'remove',
    pattern: /<div [^>]*id="mach-zehnder-lab"[^>]*>[\s\S]*?<\/div>/
  },
  
  // Remove duplicate grover-lab from p08-l06
  {
    file: 'p08-l06.md',
    action: 'remove',
    pattern: /<div [^>]*id="grover-lab"[^>]*>[\s\S]*?<\/div>/
  }
];

for (const fix of fixes) {
  const filePath = path.join(lessonsDir, fix.file);
  
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠ File not found: ${fix.file}`);
    continue;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  
  if (fix.action === 'insert') {
    if (content.includes(fix.before)) {
      content = content.replace(fix.before, fix.content + fix.before);
      modified = true;
      console.log(`✓ Inserted lab into ${fix.file}`);
    } else {
      console.warn(`⚠ Could not find insertion point in ${fix.file}: "${fix.before}"`);
    }
  } else if (fix.action === 'replace') {
    if (content.includes(fix.find)) {
      content = content.replace(fix.find, fix.replace);
      modified = true;
      console.log(`✓ Fixed lab in ${fix.file}`);
    } else {
      console.warn(`⚠ Could not find replacement target in ${fix.file}`);
    }
  } else if (fix.action === 'remove') {
    const regex = new RegExp(fix.pattern, 'g');
    if (regex.test(content)) {
      content = content.replace(regex, '');
      modified = true;
      console.log(`✓ Removed duplicate lab from ${fix.file}`);
    } else {
      console.warn(`⚠ Could not find removal target in ${fix.file}`);
    }
  }
  
  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

console.log('\n✓ Lab fixes complete!');
