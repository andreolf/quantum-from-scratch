#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../../lessons');

// Get all lesson IDs
function getAllLessonIds() {
  if (!fs.existsSync(lessonsDir)) return [];
  return fs.readdirSync(lessonsDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace('.md', ''));
}

// Extract internal links from markdown
function extractInternalLinks(content) {
  const links = [];
  // Pattern: [text](#/...)
  const hashLinkPattern = /\[([^\]]+)\]\(#\/([^)]+)\)/g;
  let match;
  while ((match = hashLinkPattern.exec(content)) !== null) {
    links.push({ text: match[1], href: match[2] });
  }
  return links;
}

function checkLinks() {
  const lessonIds = new Set(getAllLessonIds());
  const errors = [];
  
  // Valid internal routes
  const validRoutes = new Set([
    'roadmap',
    'progress',
    'verify',
    'resources',
    'learn'
  ]);
  
  for (const lessonFile of fs.readdirSync(lessonsDir).filter(f => f.endsWith('.md'))) {
    const lessonPath = path.join(lessonsDir, lessonFile);
    const content = fs.readFileSync(lessonPath, 'utf-8');
    const links = extractInternalLinks(content);
    
    for (const link of links) {
      const parts = link.href.split('/');
      const route = parts[0];
      
      if (route === 'learn' && parts[1]) {
        // Check lesson ID exists
        if (!lessonIds.has(parts[1])) {
          errors.push(`${lessonFile}: Broken lesson link #/learn/${parts[1]}`);
        }
      } else if (!validRoutes.has(route)) {
        errors.push(`${lessonFile}: Unknown route #/${link.href}`);
      }
    }
  }
  
  if (errors.length > 0) {
    console.error('❌ Internal link check FAILED\n');
    errors.forEach(err => console.error(`  ${err}`));
    console.error(`\n${errors.length} broken link(s) found.`);
    process.exit(1);
  }
  
  console.log('✓ All internal links valid (120 lessons)');
}

checkLinks();
