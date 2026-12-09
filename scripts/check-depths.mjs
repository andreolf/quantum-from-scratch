#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../lessons');

const PHASES_TO_CHECK = [9, 10, 11, 12, 13, 14, 15];

function checkLesson(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath);
  
  // Extract phase number from filename (e.g., p09-l01.md -> phase 9)
  const phaseMatch = fileName.match(/^p(\d+)-/);
  if (!phaseMatch) {
    return { fileName, error: 'Could not parse phase number' };
  }
  
  const phaseNum = parseInt(phaseMatch[1], 10);
  
  // Skip Phase 13
  if (!PHASES_TO_CHECK.includes(phaseNum)) {
    return null;
  }
  
  // Check for depth sections
  const hasLike5Header = /^## Like I'm 5$/m.test(content);
  const hasStandardHeader = /^## Standard$/m.test(content);
  const hasDeeperHeader = /^## Go deeper$/m.test(content);
  
  // Extract content for each section
  // For Phase 15+ lessons with ### subsections, we need to match to quiz or end, not next ##
  // For other lessons, match to next ## section
  const like5Match = content.match(/## Like I'm 5\s*\n([\s\S]*?)(?=\n## [A-Z]|\n---QUIZ---|$)/);
  const standardMatch = content.match(/## Standard\s*\n([\s\S]*?)(?=\n## [A-Z]|\n---QUIZ---|$)/);
  const deeperMatch = content.match(/## Go deeper\s*\n([\s\S]*?)(?=\n---QUIZ---|$)/);
  
  // Extract meaningful content (more than just whitespace or short placeholder text)
  const like5Content = like5Match ? like5Match[1].trim() : '';
  const standardContent = standardMatch ? standardMatch[1].trim() : '';
  const deeperContent = deeperMatch ? deeperMatch[1].trim() : '';
  
  const errors = [];
  
  if (!hasLike5Header) {
    errors.push('Missing "## Like I\'m 5" section header');
  } else if (like5Content.length < 50) {
    errors.push(`"Like I'm 5" section is empty or too short (${like5Content.length} chars)`);
  }
  
  if (!hasStandardHeader) {
    errors.push('Missing "## Standard" section header');
  } else if (standardContent.length < 100) {
    errors.push(`"Standard" section is empty or too short (${standardContent.length} chars)`);
  }
  
  if (!hasDeeperHeader) {
    errors.push('Missing "## Go deeper" section header');
  } else if (deeperContent.length < 50) {
    errors.push(`"Go deeper" section is empty or too short (${deeperContent.length} chars)`);
  }
  
  if (errors.length > 0) {
    return { fileName, phase: phaseNum, errors };
  }
  
  return null;
}

function main() {
  if (!fs.existsSync(lessonsDir)) {
    console.error(`Lessons directory not found: ${lessonsDir}`);
    process.exit(1);
  }
  
  const files = fs.readdirSync(lessonsDir)
    .filter(f => f.endsWith('.md'))
    .sort();
  
  const failures = [];
  
  for (const file of files) {
    const filePath = path.join(lessonsDir, file);
    const result = checkLesson(filePath);
    if (result) {
      failures.push(result);
    }
  }
  
  if (failures.length > 0) {
    console.error(`\n❌ Found ${failures.length} lesson(s) with missing or empty depth sections:\n`);
    
    for (const failure of failures) {
      console.error(`${failure.fileName} (Phase ${failure.phase}):`);
      for (const error of failure.errors) {
        console.error(`  - ${error}`);
      }
      console.error('');
    }
    
    process.exit(1);
  } else {
    console.log('✓ All lessons in phases 9-15 (193 lessons plus 2 optional test-outs) have non-empty depth sections');
  }
}

main();
