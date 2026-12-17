#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../../lessons');
const basePath = '/quantum-from-scratch';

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
  // Pattern: [text](#/...) or [text](#...) or [text](/...) or [text](./...)
  const linkPattern = /\[([^\]]+)\]\((#?\/[^)]+|\.\/[^)]+)\)/g;
  let match;
  while ((match = linkPattern.exec(content)) !== null) {
    links.push({ text: match[1], href: match[2] });
  }
  return links;
}

// Validate a route path
function validateRoute(href, lessonIds) {
  // Remove leading # if present
  let routePath = href.startsWith('#') ? href.slice(1) : href;
  
  // Handle absolute paths starting with /
  if (routePath.startsWith('/')) {
    // Check if it has the base path prefix
    if (routePath.startsWith(basePath)) {
      routePath = routePath.slice(basePath.length);
    }
    
    // Remove leading / for route parsing
    routePath = routePath.replace(/^\/+/, '');
  }
  
  // Handle relative paths starting with ./
  if (routePath.startsWith('./')) {
    return { valid: false, error: 'Relative ./ paths not supported' };
  }
  
  // Parse the route
  const parts = routePath.split('/');
  const route = parts[0];
  
  // Valid top-level routes (from main.js)
  const validRoutes = {
    '': true,  // home
    'learn': (p) => p.length > 1 && lessonIds.has(p[1]),
    'course': true,
    'roadmap': true,
    'glossary': true,
    'cast': true,
    'diagrams': true,
    'engineer': true,
    'hire': (p) => p.length === 1 || (p.length === 2 && ['job', 'company', 'sponsor', 'other'].includes(p[1])),
    'jobs': (p) => p.length === 1 || (p.length === 2 && ['software', 'hardware', 'research', 'security', 'marketing', 'product', 'business'].includes(p[1])) || (p.length === 3 && p[1] === 'j' && /^[a-z0-9-]+$/.test(p[2])),
    'progress': true,
    'verify': true,
    'certificate': true,
    'resources': (p) => p.length > 1 && /^\d+$/.test(p[1]),
    'test': (p) => p.length > 1 && /^p\d+$/.test(p[1])
  };
  
  if (route === '') {
    return { valid: true };
  }
  
  if (!(route in validRoutes)) {
    return { valid: false, error: `Unknown route: ${route}` };
  }
  
  const validator = validRoutes[route];
  if (typeof validator === 'function') {
    if (!validator(parts)) {
      return { valid: false, error: `Invalid path for route ${route}: ${routePath}` };
    }
  }
  
  return { valid: true };
}

function checkLinks() {
  const lessonIds = new Set(getAllLessonIds());
  const errors = [];
  
  for (const lessonFile of fs.readdirSync(lessonsDir).filter(f => f.endsWith('.md'))) {
    const lessonPath = path.join(lessonsDir, lessonFile);
    const content = fs.readFileSync(lessonPath, 'utf-8');
    const links = extractInternalLinks(content);
    
    for (const link of links) {
      const result = validateRoute(link.href, lessonIds);
      if (!result.valid) {
        errors.push(`${lessonFile}: ${result.error || 'Invalid link'} ${link.href}`);
      }
    }
  }
  
  if (errors.length > 0) {
    console.error('❌ Internal link check FAILED\n');
    errors.forEach(err => console.error(`  ${err}`));
    console.error(`\n${errors.length} broken link(s) found.`);
    process.exit(1);
  }
  
  const lessonCount = [...lessonIds].filter(id => id.match(/^p\d{2}-l\d{2}$/)).length;
  console.log(`✓ All internal links valid (${lessonCount} lessons)`);
}

checkLinks();
