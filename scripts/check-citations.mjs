#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Citation patterns
const ARXIV_PATTERN = /arXiv:(\d{4}\.\d{4,5}|[a-z\-]+\/\d{7})/gi;
// DOI pattern: handle parentheses by balancing them
const DOI_PATTERN = /doi:(10\.\d{4,}\/[^\s\]]+?)(?=\s|$|\])/gi;
const TITLE_PATTERN = /"([^"]+)"/g;

let matched = 0;
let mismatched = 0;
let unchecked = 0;
let errors = 0;
const citationMap = new Map(); // Map ID to file:line

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, maxRetries = 5, baseDelay = 3000) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      // Retry on 429, 500, 503
      if ((response.status === 429 || response.status === 500 || response.status === 503) && attempt < maxRetries) {
        const delay = baseDelay * Math.pow(2, attempt - 1); // Exponential backoff
        console.log(`  [RETRY ${attempt}/${maxRetries}] HTTP ${response.status}, waiting ${delay}ms...`);
        await sleep(delay);
        continue;
      }
      return response;
    } catch (err) {
      if (attempt === maxRetries) throw err;
      const delay = baseDelay * Math.pow(2, attempt - 1);
      console.log(`  [RETRY ${attempt}/${maxRetries}] Error: ${err.message}, waiting ${delay}ms...`);
      await sleep(delay);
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
  const lines = content.split('\n');
  
  console.log(`\nChecking ${filename}...`);
  
  // Check arXiv citations
  const arxivMatches = [...content.matchAll(ARXIV_PATTERN)];
  for (const match of arxivMatches) {
    const arxivId = match[1];
    const index = match.index;
    
    // Find line number
    let lineNum = 1;
    let charCount = 0;
    for (let i = 0; i < lines.length; i++) {
      charCount += lines[i].length + 1; // +1 for newline
      if (charCount > index) {
        lineNum = i + 1;
        break;
      }
    }
    const citationKey = `arXiv:${arxivId}`;
    citationMap.set(citationKey, `${filename}:${lineNum}`);
    
    if (!hasNearbyTitle(content, index)) {
      console.log(`  [UNCHECKED] ${filename}:${lineNum} arXiv:${arxivId} - no quoted title nearby`);
      unchecked++;
      continue;
    }
    
    const info = await checkArxiv(arxivId, content);
    if (!info) {
      console.log(`  [ERROR] ${filename}:${lineNum} arXiv:${arxivId} - could not fetch metadata`);
      errors++;
      continue;
    }
    
    const contextAuthor = extractAuthorFromContext(content, index);
    if (contextAuthor && info.firstAuthor) {
      if (info.firstAuthor.toLowerCase().includes(contextAuthor.toLowerCase()) ||
          contextAuthor.toLowerCase().includes(info.firstAuthor.toLowerCase())) {
        console.log(`  [OK] ${filename}:${lineNum} arXiv:${arxivId} - ${info.firstAuthor}: "${info.title.slice(0, 60)}..."`);
        matched++;
      } else {
        console.log(`  [MISMATCH] ${filename}:${lineNum} arXiv:${arxivId} - context says "${contextAuthor}", paper is by ${info.firstAuthor}`);
        mismatched++;
      }
    } else {
      console.log(`  [OK] ${filename}:${lineNum} arXiv:${arxivId} - "${info.title.slice(0, 60)}..."`);
      matched++;
    }
    
    // Rate limiting: 3s delay
    await sleep(3000);
  }
  
  // Check DOI citations
  const doiMatches = [...content.matchAll(DOI_PATTERN)];
  for (const match of doiMatches) {
    let doi = match[1];
    const index = match.index;
    
    // Balance parentheses in DOI
    let openParens = 0;
    let i = 0;
    for (; i < doi.length; i++) {
      if (doi[i] === '(') openParens++;
      else if (doi[i] === ')') {
        if (openParens > 0) openParens--;
        else break; // Unmatched closing paren, truncate here
      }
    }
    doi = doi.slice(0, i);
    
    // Find line number
    let lineNum = 1;
    let charCount = 0;
    for (let j = 0; j < lines.length; j++) {
      charCount += lines[j].length + 1;
      if (charCount > index) {
        lineNum = j + 1;
        break;
      }
    }
    const citationKey = `doi:${doi}`;
    citationMap.set(citationKey, `${filename}:${lineNum}`);
    
    if (!hasNearbyTitle(content, index)) {
      console.log(`  [UNCHECKED] ${filename}:${lineNum} doi:${doi} - no quoted title nearby`);
      unchecked++;
      continue;
    }
    
    const info = await checkDoi(doi, content);
    if (!info) {
      console.log(`  [ERROR] ${filename}:${lineNum} doi:${doi} - could not fetch metadata`);
      errors++;
      continue;
    }
    
    const contextAuthor = extractAuthorFromContext(content, index);
    if (contextAuthor && info.firstAuthor) {
      if (info.firstAuthor.toLowerCase().includes(contextAuthor.toLowerCase()) ||
          contextAuthor.toLowerCase().includes(info.firstAuthor.toLowerCase())) {
        console.log(`  [OK] ${filename}:${lineNum} doi:${doi} - ${info.firstAuthor}: "${info.title?.slice(0, 60) || 'N/A'}..."`);
        matched++;
      } else {
        console.log(`  [MISMATCH] ${filename}:${lineNum} doi:${doi} - context says "${contextAuthor}", paper is by ${info.firstAuthor}`);
        mismatched++;
      }
    } else {
      console.log(`  [OK] ${filename}:${lineNum} doi:${doi} - "${info.title?.slice(0, 60) || 'N/A'}..."`);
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
  console.log(`  Total:      ${matched + mismatched + unchecked + errors}`);
  console.log('='.repeat(60));
  
  if (errors > 0 || mismatched > 0) {
    console.log('\n⚠️  Found errors or mismatches. Review above output.');
    process.exit(1);
  } else {
    console.log('\n✅ All checked citations are valid.');
  }
}

main().catch(console.error);
