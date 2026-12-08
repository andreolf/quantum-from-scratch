#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Citation patterns
const ARXIV_PATTERN = /arXiv:(\d{4}\.\d{4,5}|[a-z\-]+\/\d{7})/gi;
const DOI_PATTERN = /doi:(10\.\d{4,}\/[^\s\)\]]+)/gi;
const TITLE_PATTERN = /"([^"]+)"/g;

let matched = 0;
let mismatched = 0;
let unchecked = 0;
let errors = 0;

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok && attempt < maxRetries) {
        await sleep(3000);
        continue;
      }
      return response;
    } catch (err) {
      if (attempt === maxRetries) throw err;
      await sleep(3000);
    }
  }
}

async function checkArxiv(arxivId, context) {
  try {
    const response = await fetchWithRetry(`https://export.arxiv.org/api/query?id_list=${arxivId}`);
    const xml = await response.text();
    
    const titleMatch = xml.match(/<title[^>]*>([^<]+)<\/title>/);
    if (!titleMatch || titleMatch[1].includes('arXiv Query')) {
      return null;
    }
    
    const authorMatches = xml.matchAll(/<name>([^<]+)<\/name>/g);
    const authors = Array.from(authorMatches).map(m => m[1].trim()).filter(a => a);
    
    return {
      title: titleMatch[1].trim(),
      authors: authors.slice(0, 3),
      firstAuthor: authors[0] ? authors[0].split(' ').pop() : null
    };
  } catch (err) {
    console.error(`Error fetching arXiv ${arxivId}: ${err.message}`);
    errors++;
    return null;
  }
}

async function checkDoi(doi, context) {
  try {
    const response = await fetchWithRetry(`https://api.crossref.org/works/${doi}`);
    const data = await response.json();
    
    if (!data.message) {
      return null;
    }
    
    const msg = data.message;
    const authors = msg.author || [];
    const firstAuthor = authors[0] ? authors[0].family : null;
    
    return {
      title: msg.title ? msg.title[0] : null,
      authors: authors.slice(0, 3).map(a => `${a.given || ''} ${a.family || ''}`).filter(Boolean),
      firstAuthor
    };
  } catch (err) {
    console.error(`Error fetching DOI ${doi}: ${err.message}`);
    errors++;
    return null;
  }
}

function extractContext(content, index, range = 150) {
  const start = Math.max(0, index - range);
  const end = Math.min(content.length, index + range);
  return content.slice(start, end);
}

function hasNearbyTitle(content, index, range = 100) {
  const context = extractContext(content, index, range);
  return TITLE_PATTERN.test(context);
}

function extractAuthorFromContext(content, index) {
  const context = extractContext(content, index, 150);
  
  // Look for author patterns: "Name (year", "Name et al.", "Name & Name"
  const patterns = [
    /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+\(/,
    /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+et al\./,
    /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s+&/,
    /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*),\s+["']/
  ];
  
  for (const pattern of patterns) {
    const match = context.match(pattern);
    if (match) {
      return match[1].split(' ').pop(); // Get surname
    }
  }
  
  return null;
}

async function checkFile(filepath) {
  const content = fs.readFileSync(filepath, 'utf-8');
  const filename = path.basename(filepath);
  
  console.log(`\nChecking ${filename}...`);
  
  // Check arXiv citations
  const arxivMatches = [...content.matchAll(ARXIV_PATTERN)];
  for (const match of arxivMatches) {
    const arxivId = match[1];
    const index = match.index;
    
    if (!hasNearbyTitle(content, index)) {
      console.log(`  [UNCHECKED] arXiv:${arxivId} - no quoted title nearby`);
      unchecked++;
      continue;
    }
    
    const info = await checkArxiv(arxivId, content);
    if (!info) {
      console.log(`  [ERROR] arXiv:${arxivId} - could not fetch metadata`);
      errors++;
      continue;
    }
    
    const contextAuthor = extractAuthorFromContext(content, index);
    if (contextAuthor && info.firstAuthor) {
      if (info.firstAuthor.toLowerCase().includes(contextAuthor.toLowerCase()) ||
          contextAuthor.toLowerCase().includes(info.firstAuthor.toLowerCase())) {
        console.log(`  [OK] arXiv:${arxivId} - ${info.firstAuthor}: "${info.title.slice(0, 60)}..."`);
        matched++;
      } else {
        console.log(`  [MISMATCH] arXiv:${arxivId} - context says "${contextAuthor}", paper is by ${info.firstAuthor}`);
        mismatched++;
      }
    } else {
      console.log(`  [OK] arXiv:${arxivId} - "${info.title.slice(0, 60)}..."`);
      matched++;
    }
    
    // Rate limiting: 3s delay
    await sleep(3000);
  }
  
  // Check DOI citations
  const doiMatches = [...content.matchAll(DOI_PATTERN)];
  for (const match of doiMatches) {
    const doi = match[1];
    const index = match.index;
    
    if (!hasNearbyTitle(content, index)) {
      console.log(`  [UNCHECKED] doi:${doi} - no quoted title nearby`);
      unchecked++;
      continue;
    }
    
    const info = await checkDoi(doi, content);
    if (!info) {
      console.log(`  [ERROR] doi:${doi} - could not fetch metadata`);
      errors++;
      continue;
    }
    
    const contextAuthor = extractAuthorFromContext(content, index);
    if (contextAuthor && info.firstAuthor) {
      if (info.firstAuthor.toLowerCase().includes(contextAuthor.toLowerCase()) ||
          contextAuthor.toLowerCase().includes(info.firstAuthor.toLowerCase())) {
        console.log(`  [OK] doi:${doi} - ${info.firstAuthor}: "${info.title?.slice(0, 60) || 'N/A'}..."`);
        matched++;
      } else {
        console.log(`  [MISMATCH] doi:${doi} - context says "${contextAuthor}", paper is by ${info.firstAuthor}`);
        mismatched++;
      }
    } else {
      console.log(`  [OK] doi:${doi} - "${info.title?.slice(0, 60) || 'N/A'}..."`);
      matched++;
    }
    
    // Rate limiting: 3s delay
    await sleep(3000);
  }
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: node check-citations.mjs <lesson-files>');
    console.log('Example: node check-citations.mjs lessons/p0*.md');
    process.exit(1);
  }
  
  for (const pattern of args) {
    const files = pattern.includes('*') 
      ? await import('glob').then(m => m.glob(pattern))
      : [pattern];
    
    for (const file of files) {
      if (fs.existsSync(file)) {
        await checkFile(file);
      }
    }
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('SUMMARY:');
  console.log(`  Matched:    ${matched}`);
  console.log(`  Mismatched: ${mismatched}`);
  console.log(`  Unchecked:  ${unchecked}`);
  console.log(`  Errors:     ${errors}`);
  console.log('='.repeat(60));
}

main().catch(console.error);
