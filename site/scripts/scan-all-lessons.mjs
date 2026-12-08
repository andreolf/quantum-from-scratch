#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../public/lessons');

const leakPatterns = [
  { pattern: /window\./i, name: 'window.' },
  { pattern: /localStorage/i, name: 'localStorage' },
  { pattern: /location\.hash/i, name: 'location.hash' },
  { pattern: /\bthe UI renders\b/i, name: 'the UI renders' },
  { pattern: /\bUI renders\b/i, name: 'UI renders' },
  { pattern: /\bthe learner\b/i, name: 'the learner' },
  { pattern: /\blearners\b/i, name: 'learners' },
  { pattern: /DevTools/i, name: 'DevTools' },
  { pattern: /src\/[a-z]/i, name: 'src/ path' },
  { pattern: /router\./i, name: 'router.' },
  { pattern: /store\./i, name: 'store.' },
  { pattern: /\.mjs\b/i, name: '.mjs file' },
  { pattern: /\bTODO\b/i, name: 'TODO' },
  { pattern: /this lesson should/i, name: 'this lesson should' }
];

const files = fs.readdirSync(lessonsDir).filter(f => f.match(/^p\d\d-l\d\d\.json$/));
const depths = ['like5', 'standard', 'deeper'];

let totalLeaks = 0;
const leaksFound = {};

for (const file of files) {
  const filepath = path.join(lessonsDir, file);
  const lesson = JSON.parse(fs.readFileSync(filepath, 'utf8'));
  
  for (const depth of depths) {
    const content = lesson[depth] || '';
    if (!content) continue;
    
    for (const { pattern, name } of leakPatterns) {
      const match = content.match(pattern);
      if (match) {
        const key = `${file}:${depth}`;
        if (!leaksFound[key]) leaksFound[key] = [];
        leaksFound[key].push({ name, snippet: match[0] });
        totalLeaks++;
      }
    }
  }
}

if (totalLeaks === 0) {
  console.log('✓ No content leaks found in all 120 lessons!');
  process.exit(0);
} else {
  console.log(`✗ Found ${totalLeaks} leaks in ${Object.keys(leaksFound).length} lesson sections:\n`);
  for (const [key, leaks] of Object.entries(leaksFound)) {
    console.log(`${key}:`);
    for (const leak of leaks) {
      console.log(`  - ${leak.name}: "${leak.snippet}"`);
    }
  }
  process.exit(1);
}
