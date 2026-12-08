#!/usr/bin/env node
/**
 * Fix practice set titles: all should be "Practice set: <topic>"
 * Based on the phase titles from course-index.json
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../lessons');

// Practice set topics by lesson ID
const topics = {
  'p01-l11': 'Complex numbers',
  'p02-l15': 'Linear algebra', // already has it
  'p03-l14': 'One qubit',
  'p04-l12': 'Single-qubit gates',
  'p05-l12': 'Many qubits and circuits',
  'p06-l13': 'Entanglement',
  'p07-l10': 'Interference',
  'p08-l11': "Grover's algorithm", // already has it
  'p09-l15': 'QFT and Shor', // already has it
  'p10-l10': 'Decoherence',
  'p11-l12': 'Error correction',
  'p12-l14': 'Quantum information',
  'p13-l15': 'The quantum software stack',
  'p14-l18': 'Post-quantum cryptography'
};

for (const [lessonId, topic] of Object.entries(topics)) {
  const filePath = path.join(lessonsDir, `${lessonId}.md`);
  
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠ File not found: ${lessonId}.md`);
    continue;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  // Check first line
  if (lines[0].match(/^# Practice set/)) {
    const expectedTitle = `# Practice set: ${topic}`;
    if (lines[0] === expectedTitle) {
      console.log(`✓ ${lessonId} already has correct title`);
    } else {
      lines[0] = expectedTitle;
      content = lines.join('\n');
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✓ Fixed ${lessonId}: "${expectedTitle}"`);
    }
  } else {
    console.warn(`⚠ ${lessonId} first line is not a practice set title: "${lines[0]}"`);
  }
}

console.log('\n✓ Practice set titles fixed!');
