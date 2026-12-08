#!/usr/bin/env node
/**
 * Check that all links in README resolve (200)
 */
import fs from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

const readme = fs.readFileSync(join(projectRoot, 'README.md'), 'utf-8');

// Extract all HTTP(S) links (excluding localhost and malformed URLs)
const urlPattern = /https?:\/\/[^\s\)<">]+/g;
const urls = [...new Set(readme.match(urlPattern) || [])].filter(url => 
  !url.startsWith('http://localhost')
);

console.log(`Found ${urls.length} unique URLs to check\n`);

let failed = 0;
let passed = 0;

for (const url of urls) {
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Link-Checker/1.0)'
      }
    });
    
    if (response.ok) {
      console.log(`✓ ${url}`);
      passed++;
    } else {
      console.error(`✗ ${url} (${response.status})`);
      failed++;
    }
  } catch (err) {
    console.error(`✗ ${url} (${err.message})`);
    failed++;
  }
  
  // Rate limit
  await new Promise(resolve => setTimeout(resolve, 100));
}

console.log(`\n${passed} passed, ${failed} failed`);

if (failed > 0) {
  process.exit(1);
}
