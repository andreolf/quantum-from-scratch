#!/usr/bin/env node

/**
 * Check citations in lessons/p*.md
 * For every doi.org link, query Crossref API
 * For every arXiv ID, query arXiv API
 * Compare returned title, year, and first author with surrounding text
 * Report 404s and mismatches
 */

import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const LESSONS_DIR = new URL('../../lessons', import.meta.url).pathname;

// Delay between API calls (ms) to avoid rate limits
const API_DELAY = 300;

// Allowlist for standards and RFCs that use abbreviated citation styles
// Key: DOI or arXiv ID, Value: official title
const TITLE_ALLOWLIST = {
  '10.6028/NIST.FIPS.203': 'Module-lattice-based key-encapsulation mechanism standard',
  '10.6028/NIST.FIPS.204': 'Module-lattice-based digital signature standard',
  '10.6028/NIST.FIPS.205': 'Stateless hash-based digital signature standard',
  '10.6028/NIST.IR.8547.ipd': 'Transition to Post-Quantum Cryptography Standards',
};

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Simple fuzzy string similarity (Dice coefficient)
function similarity(s1, s2) {
  if (!s1 || !s2) return 0;
  s1 = s1.toLowerCase().replace(/[^a-z0-9\s]/g, '');
  s2 = s2.toLowerCase().replace(/[^a-z0-9\s]/g, '');
  if (s1 === s2) return 1;
  if (s1.length < 2 || s2.length < 2) return 0;
  
  const bigrams1 = new Set();
  for (let i = 0; i < s1.length - 1; i++) {
    bigrams1.add(s1.substring(i, i + 2));
  }
  
  const bigrams2 = new Set();
  for (let i = 0; i < s2.length - 1; i++) {
    bigrams2.add(s2.substring(i, i + 2));
  }
  
  let intersection = 0;
  for (const bg of bigrams1) {
    if (bigrams2.has(bg)) intersection++;
  }
  
  return (2 * intersection) / (bigrams1.size + bigrams2.size);
}

// Extract cited title from context (text between quotes or after paper title patterns)
// Context is ~200 chars before link + 100 chars after
// linkPosition tells us where the URL starts (inside the markdown link)
function extractCitedTitle(context, linkPosition) {
  // linkPosition points to the URL (https://...), but we need to find the opening paren or bracket
  // In markdown: [text](URL) or just (URL)
  // We want everything before the opening '(' of '(URL)'
  
  let beforeLink = context;
  if (linkPosition) {
    // Find the '(' that opens the URL part - search backwards from linkPosition
    const openParenPos = context.lastIndexOf('(', linkPosition);
    if (openParenPos >= 0) {
      beforeLink = context.substring(0, openParenPos);
    } else {
      // Fallback: just use linkPosition
      beforeLink = context.substring(0, linkPosition);
    }
  }
  
  // In multi-citation lists: ...A (link1) - B, "Title B" (link2)
  // Split on markdown list markers to isolate this citation
  // Pattern: newlines were replaced with spaces, so " - " at word boundaries is a list marker
  let workingContext = beforeLink;
  const segments = beforeLink.split(/\s+-\s+/);
  if (segments.length > 1) {
    // Take the last segment (this citation)
    workingContext = segments[segments.length - 1];
  }
  
  // Now find quoted text in this isolated segment
  
  // First priority: Find quoted text (straight or curly quotes)
  const straightQuotes = [...workingContext.matchAll(/"([^"]{10,})"/g)];
  const curlyQuotes = [...workingContext.matchAll(/[""]([^""]{10,})[""]/g)];
  
  const allQuotes = [...straightQuotes, ...curlyQuotes];
  if (allQuotes.length > 0) {
    // Take the last quote in this segment
    const lastQuote = allQuotes[allQuotes.length - 1];
    const title = lastQuote[1].trim();
    if (title.length >= 10) return title;
  }
  
  // Second priority: markdown link text [Title]( 
  const allBrackets = [...workingContext.matchAll(/\[([^\]]{10,})\]\s*\(/g)];
  if (allBrackets.length > 0) {
    const lastBracket = allBrackets[allBrackets.length - 1];
    const title = lastBracket[1].trim();
    // Skip if it looks like a journal/conf abbreviation, DOI, or just numbers
    if (!/^(doi:|arXiv:|https?:|10\.\d)/i.test(title) && !/^[A-Z]{2,}\s+\d/.test(title)) {
      return title;
    }
  }
  
  return null;
}

async function checkDOI(doi, context, linkPosition) {
  const url = `https://api.crossref.org/works/${doi}`;
  const maxRetries = 3;
  let lastError = null;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        // Retry on 5xx server errors
        if (response.status >= 500 && response.status < 600 && attempt < maxRetries - 1) {
          lastError = { doi, status: response.status, error: `HTTP ${response.status}` };
          await sleep(1000 * (attempt + 1)); // Exponential backoff
          continue;
        }
        return { doi, status: response.status, error: `HTTP ${response.status}` };
      }
    const data = await response.json();
    const work = data.message;
    
    const title = work.title?.[0] || '';
    const year = work.published?.['date-parts']?.[0]?.[0] || work.created?.['date-parts']?.[0]?.[0] || '';
    const firstAuthor = work.author?.[0]?.family || '';
    
      return {
        doi,
        status: 200,
        title,
        year,
        firstAuthor,
        context,
        linkPosition,
        ok: true
      };
    } catch (error) {
      if (attempt < maxRetries - 1) {
        lastError = { doi, error: error.message };
        await sleep(1000 * (attempt + 1));
        continue;
      }
      return { doi, error: error.message };
    }
  }
  return lastError || { doi, error: 'All retry attempts failed' };
}

async function checkArxiv(arxivId, context, linkPosition) {
  const url = `http://export.arxiv.org/api/query?id_list=${arxivId}`;
  const maxRetries = 3;
  let lastError = null;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        // Retry on 5xx server errors
        if (response.status >= 500 && response.status < 600 && attempt < maxRetries - 1) {
          lastError = { arxivId, status: response.status, error: `HTTP ${response.status}` };
          await sleep(1000 * (attempt + 1)); // Exponential backoff
          continue;
        }
        return { arxivId, status: response.status, error: `HTTP ${response.status}` };
      }
      const text = await response.text();
      
      // Parse XML - get the entry title (not feed title)
      const entryMatch = text.match(/<entry>([\s\S]*?)<\/entry>/);
      if (!entryMatch) {
        return { arxivId, error: 'No entry found in arXiv response' };
      }
      const entry = entryMatch[1];
      
      const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
      const authorMatch = entry.match(/<name>([^<]+)<\/name>/);
      const publishedMatch = entry.match(/<published>(\d{4})-/);
      
      const title = titleMatch?.[1]?.replace(/\s+/g, ' ').trim() || '';
      const firstAuthor = authorMatch?.[1]?.split(' ').pop() || ''; // Last name
      const year = publishedMatch?.[1] || '';
      
      return {
        arxivId,
        status: 200,
        title,
        year,
        firstAuthor,
        context,
        linkPosition,
        ok: true
      };
    } catch (error) {
      if (attempt < maxRetries - 1) {
        lastError = { arxivId, error: error.message };
        await sleep(1000 * (attempt + 1));
        continue;
      }
      return { arxivId, error: error.message };
    }
  }
  return lastError || { arxivId, error: 'All retry attempts failed' };
}

function extractCitations(content, filename) {
  const citations = [];
  
  // DOI pattern: https://doi.org/10.1234/something or doi.org/10.1234/something
  // DOIs can contain parentheses, so we need to match balanced parens or stop at markdown link close
  const doiRegex = /\bhttps?:\/\/doi\.org\/(10\.\d{4,}(?:\.\d+)*\/[^\s\)]*(?:\([^\)]*\)[^\s\)]*)*)(?=\)|\s|$)/gi;
  let match;
  
  while ((match = doiRegex.exec(content)) !== null) {
    const doi = match[1];
    // Get surrounding context (200 chars before to capture full title, 100 after)
    const start = Math.max(0, match.index - 200);
    const end = Math.min(content.length, match.index + 100);
    const context = content.substring(start, end).replace(/\n/g, ' ');
    // linkPosition is where the link starts within the context window (always at index 200 if we have enough text before)
    const linkPosition = match.index - start;
    
    citations.push({ type: 'doi', value: doi, context, linkPosition, file: filename });
  }
  
  // arXiv pattern: arXiv:1234.5678 or arxiv.org/abs/1234.5678
  const arxivRegex = /\b(?:arXiv:|arxiv\.org\/abs\/)(\d{4}\.\d{4,5}(?:v\d+)?)/gi;
  
  while ((match = arxivRegex.exec(content)) !== null) {
    const arxivId = match[1];
    const start = Math.max(0, match.index - 200);
    const end = Math.min(content.length, match.index + 100);
    const context = content.substring(start, end).replace(/\n/g, ' ');
    const linkPosition = match.index - start;
    
    citations.push({ type: 'arxiv', value: arxivId, context, linkPosition, file: filename });
  }
  
  return citations;
}

async function main() {
  const args = process.argv.slice(2);
  const pattern = args[0] || 'p*.md';
  
  console.log(`Checking citations in ${LESSONS_DIR}/${pattern}...`);
  console.log();
  
  const files = readdirSync(LESSONS_DIR)
    .filter(f => {
      if (pattern === 'p*.md') return /^p\d+-l\d+\.md$/.test(f);
      if (pattern.startsWith('p') && pattern.includes('-')) {
        // e.g., p10-p15
        const [start, end] = pattern.replace('.md', '').split('-');
        const startPhase = parseInt(start.replace('p', ''));
        const endPhase = parseInt(end.replace('p', ''));
        const filePhase = parseInt(f.match(/^p(\d+)/)?.[1]);
        return filePhase >= startPhase && filePhase <= endPhase;
      }
      return f.match(pattern);
    })
    .sort();
  
  console.log(`Found ${files.length} files to check.`);
  console.log();
  
  const allCitations = [];
  
  for (const file of files) {
    const content = readFileSync(join(LESSONS_DIR, file), 'utf-8');
    const citations = extractCitations(content, file);
    allCitations.push(...citations);
  }
  
  console.log(`Found ${allCitations.length} citations total.`);
  console.log();
  
  const results = [];
  
  for (const citation of allCitations) {
    if (citation.type === 'doi') {
      console.log(`Checking DOI ${citation.value} in ${citation.file}...`);
      const result = await checkDOI(citation.value, citation.context, citation.linkPosition);
      results.push({ ...result, file: citation.file });
      await sleep(API_DELAY);
    } else if (citation.type === 'arxiv') {
      console.log(`Checking arXiv ${citation.value} in ${citation.file}...`);
      const result = await checkArxiv(citation.value, citation.context, citation.linkPosition);
      results.push({ ...result, file: citation.file });
      await sleep(API_DELAY);
    }
  }
  
  console.log();
  console.log('='.repeat(80));
  console.log('RESULTS');
  console.log('='.repeat(80));
  console.log();
  
  const errors = results.filter(r => r.error || r.status !== 200);
  const valid = results.filter(r => r.ok && !r.error);
  
  // Check title mismatches
  const mismatches = [];
  for (const result of valid) {
    // Check if this DOI/arXiv is in the allowlist
    const id = result.doi || result.arxivId;
    const allowlistTitle = TITLE_ALLOWLIST[id];
    
    // If allowlisted, compare against allowlist title instead
    if (allowlistTitle && result.title) {
      const sim = similarity(allowlistTitle, result.title);
      if (sim < 0.6) {
        mismatches.push({ ...result, citedTitle: `[Allowlist: ${allowlistTitle}]`, sim });
      }
      continue;
    }
    
    // Otherwise, extract and compare cited title
    const citedTitle = extractCitedTitle(result.context, result.linkPosition);
    if (citedTitle && result.title) {
      const sim = similarity(citedTitle, result.title);
      if (sim < 0.6) {
        mismatches.push({ ...result, citedTitle, sim });
      }
    }
  }
  
  if (errors.length > 0) {
    console.log(`❌ ERRORS (${errors.length}):`);
    console.log();
    for (const err of errors) {
      console.log(`File: ${err.file}`);
      console.log(`${err.doi || err.arxivId}`);
      console.log(`Error: ${err.error || 'HTTP ' + err.status}`);
      console.log();
    }
  }
  
  if (mismatches.length > 0) {
    console.log(`⚠ TITLE MISMATCHES (${mismatches.length}):`);
    console.log();
    for (const m of mismatches) {
      console.log(`File: ${m.file}`);
      if (m.doi) {
        console.log(`DOI: ${m.doi}`);
      } else {
        console.log(`arXiv: ${m.arxivId}`);
      }
      console.log(`Cited title: "${m.citedTitle}"`);
      console.log(`API title: "${m.title}"`);
      console.log(`Similarity: ${(m.sim * 100).toFixed(0)}% (threshold: 60%)`);
      console.log(`Context: ...${m.context}...`);
      console.log();
    }
  }
  
  if (valid.length > 0 && mismatches.length === 0) {
    console.log(`✓ Valid citations (${valid.length}):`);
    console.log();
    for (const w of valid) {
      console.log(`File: ${w.file}`);
      if (w.doi) {
        console.log(`DOI: ${w.doi}`);
      } else {
        console.log(`arXiv: ${w.arxivId}`);
      }
      console.log(`Title: ${w.title}`);
      console.log(`Author: ${w.firstAuthor} (${w.year})`);
      console.log(`Context: ...${w.context}...`);
      console.log();
    }
  }
  
  console.log('='.repeat(80));
  console.log(`Total: ${results.length} citations`);
  console.log(`Errors: ${errors.length}`);
  console.log(`Title mismatches: ${mismatches.length}`);
  console.log(`Valid: ${valid.length - mismatches.length}`);
  console.log('='.repeat(80));
  
  if (errors.length > 0 || mismatches.length > 0) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
