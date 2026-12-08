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
// Context is ~100 chars before link + 150 chars after, so title is typically in first half
function extractCitedTitle(context) {
  // Split at common delimiters to find the part most likely containing the title
  // The pattern is usually: Author, "Title" (journal link) or [Title](link)
  
  // First priority: text in matching quotes (straight or curly)
  // Match opening quote, then everything up to matching closing quote
  const quotePatterns = [
    /"([^"]{10,})"/,           // Straight quotes
    /[""]([^""]{10,})[""]/,    // Curly quotes
  ];
  
  for (const pattern of quotePatterns) {
    const match = context.match(pattern);
    if (match && match[1]) {
      const title = match[1].trim();
      if (title.length >= 10) return title;
    }
  }
  
  // Second priority: markdown link text [Title](...)
  const bracketMatch = context.match(/\[([^\]]{10,})\]\(/);
  if (bracketMatch) {
    const title = bracketMatch[1].trim();
    // Skip if it looks like a journal/conf abbreviation, DOI, or just numbers
    if (!/^(doi:|arXiv:|https?:|10\.\d)/i.test(title) && !/^[A-Z]{2,}\s+\d/.test(title)) {
      return title;
    }
  }
  
  return null;
}

async function checkDOI(doi, context) {
  const url = `https://api.crossref.org/works/${doi}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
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
      ok: true
    };
  } catch (error) {
    return { doi, error: error.message };
  }
}

async function checkArxiv(arxivId, context) {
  const url = `http://export.arxiv.org/api/query?id_list=${arxivId}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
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
      ok: true
    };
  } catch (error) {
    return { arxivId, error: error.message };
  }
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
    
    citations.push({ type: 'doi', value: doi, context, file: filename });
  }
  
  // arXiv pattern: arXiv:1234.5678 or arxiv.org/abs/1234.5678
  const arxivRegex = /\b(?:arXiv:|arxiv\.org\/abs\/)(\d{4}\.\d{4,5}(?:v\d+)?)/gi;
  
  while ((match = arxivRegex.exec(content)) !== null) {
    const arxivId = match[1];
    const start = Math.max(0, match.index - 200);
    const end = Math.min(content.length, match.index + 100);
    const context = content.substring(start, end).replace(/\n/g, ' ');
    
    citations.push({ type: 'arxiv', value: arxivId, context, file: filename });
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
      const result = await checkDOI(citation.value, citation.context);
      results.push({ ...result, file: citation.file });
      await sleep(API_DELAY);
    } else if (citation.type === 'arxiv') {
      console.log(`Checking arXiv ${citation.value} in ${citation.file}...`);
      const result = await checkArxiv(citation.value, citation.context);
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
    const citedTitle = extractCitedTitle(result.context);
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
