#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Citation patterns
const ARXIV_PATTERN = /arXiv:(\d{4}\.\d{4,5}|[a-z\-]+\/\d{7})/gi;
const DOI_PATTERN = /doi:(10\.\d{4,}\/[^\s\)]+)/gi;

let matched = 0;
let titleMismatched = 0;
let authorMismatched = 0;
let unchecked = 0;
let errors = 0;

const review = [];

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, maxRetries = 3, delayMs = 3000) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        if (attempt === maxRetries) return null;
        await sleep(delayMs);
        continue;
      }
      return response;
    } catch (err) {
      if (attempt === maxRetries) {
        console.error(`Failed after ${maxRetries} attempts: ${err.message}`);
        return null;
      }
      await sleep(delayMs);
    }
  }
  return null;
}

async function checkArxiv(arxivId) {
  const response = await fetchWithRetry(`https://export.arxiv.org/api/query?id_list=${arxivId}`);
  if (!response) {
    return null;
  }
  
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
}

async function checkDoi(doi) {
  const response = await fetchWithRetry(`https://api.crossref.org/works/${doi}`);
  if (!response) {
    return null;
  }
  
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
}

function extractContext(content, index, range = 200) {
  const start = Math.max(0, index - range);
  const end = Math.min(content.length, index + range);
  return content.slice(start, end);
}

function extractQuotedTitle(content, index) {
  const context = extractContext(content, index, 300);
  const titleMatch = context.match(/"([^"]{10,})"/);
  return titleMatch ? titleMatch[1].trim() : null;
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

function normalizeTitle(title) {
  return title.toLowerCase()
    .replace(/[.,;:!?'"—–-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function titlesMatch(title1, title2) {
  const norm1 = normalizeTitle(title1);
  const norm2 = normalizeTitle(title2);
  
  // Exact match
  if (norm1 === norm2) return true;
  
  // One contains the other (for subtitles)
  if (norm1.includes(norm2) || norm2.includes(norm1)) return true;
  
  // 90% similarity (allow for small differences)
  const words1 = norm1.split(' ');
  const words2 = norm2.split(' ');
  const commonWords = words1.filter(w => words2.includes(w)).length;
  const similarity = (2 * commonWords) / (words1.length + words2.length);
  
  return similarity >= 0.9;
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
    
    const quotedTitle = extractQuotedTitle(content, index);
    if (!quotedTitle) {
      console.log(`  [UNCHECKED] arXiv:${arxivId} - no quoted title nearby`);
      unchecked++;
      review.push({
        file: filename,
        id: `arXiv:${arxivId}`,
        status: 'UNCHECKED',
        reason: 'no quoted title nearby'
      });
      continue;
    }
    
    const info = await checkArxiv(arxivId);
    if (!info) {
      console.log(`  [ERROR] arXiv:${arxivId} - could not fetch metadata`);
      errors++;
      review.push({
        file: filename,
        id: `arXiv:${arxivId}`,
        status: 'ERROR',
        reason: 'could not fetch metadata',
        quotedTitle
      });
      continue;
    }
    
    // Check title match
    if (!titlesMatch(quotedTitle, info.title)) {
      console.log(`  [TITLE MISMATCH] arXiv:${arxivId}`);
      console.log(`    Quoted: "${quotedTitle.slice(0, 80)}..."`);
      console.log(`    Actual: "${info.title.slice(0, 80)}..."`);
      titleMismatched++;
      review.push({
        file: filename,
        id: `arXiv:${arxivId}`,
        status: 'TITLE_MISMATCH',
        quotedTitle,
        actualTitle: info.title,
        authors: info.authors
      });
    } else {
      // Check author
      const contextAuthor = extractAuthorFromContext(content, index);
      if (contextAuthor && info.firstAuthor) {
        if (info.firstAuthor.toLowerCase().includes(contextAuthor.toLowerCase()) ||
            contextAuthor.toLowerCase().includes(info.firstAuthor.toLowerCase())) {
          console.log(`  [OK] arXiv:${arxivId} - ${info.firstAuthor}: "${info.title.slice(0, 60)}..."`);
          matched++;
        } else {
          console.log(`  [AUTHOR MISMATCH] arXiv:${arxivId} - context says "${contextAuthor}", paper is by ${info.firstAuthor}`);
          authorMismatched++;
          review.push({
            file: filename,
            id: `arXiv:${arxivId}`,
            status: 'AUTHOR_MISMATCH',
            contextAuthor,
            actualAuthor: info.firstAuthor,
            title: info.title
          });
        }
      } else {
        console.log(`  [OK] arXiv:${arxivId} - "${info.title.slice(0, 60)}..."`);
        matched++;
      }
    }
    
    // Rate limiting: 3s delay
    await sleep(3000);
  }
  
  // Check DOI citations
  const doiMatches = [...content.matchAll(DOI_PATTERN)];
  for (const match of doiMatches) {
    const doi = match[1];
    const index = match.index;
    
    const quotedTitle = extractQuotedTitle(content, index);
    if (!quotedTitle) {
      console.log(`  [UNCHECKED] doi:${doi} - no quoted title nearby`);
      unchecked++;
      review.push({
        file: filename,
        id: `doi:${doi}`,
        status: 'UNCHECKED',
        reason: 'no quoted title nearby'
      });
      continue;
    }
    
    const info = await checkDoi(doi);
    if (!info) {
      console.log(`  [ERROR] doi:${doi} - could not fetch metadata`);
      errors++;
      review.push({
        file: filename,
        id: `doi:${doi}`,
        status: 'ERROR',
        reason: 'could not fetch metadata',
        quotedTitle
      });
      continue;
    }
    
    // Check title match
    if (!titlesMatch(quotedTitle, info.title)) {
      console.log(`  [TITLE MISMATCH] doi:${doi}`);
      console.log(`    Quoted: "${quotedTitle.slice(0, 80)}..."`);
      console.log(`    Actual: "${info.title?.slice(0, 80) || 'N/A'}..."`);
      titleMismatched++;
      review.push({
        file: filename,
        id: `doi:${doi}`,
        status: 'TITLE_MISMATCH',
        quotedTitle,
        actualTitle: info.title,
        authors: info.authors
      });
    } else {
      // Check author
      const contextAuthor = extractAuthorFromContext(content, index);
      if (contextAuthor && info.firstAuthor) {
        if (info.firstAuthor.toLowerCase().includes(contextAuthor.toLowerCase()) ||
            contextAuthor.toLowerCase().includes(info.firstAuthor.toLowerCase())) {
          console.log(`  [OK] doi:${doi} - ${info.firstAuthor}: "${info.title?.slice(0, 60) || 'N/A'}..."`);
          matched++;
        } else {
          console.log(`  [AUTHOR MISMATCH] doi:${doi} - context says "${contextAuthor}", paper is by ${info.firstAuthor}`);
          authorMismatched++;
          review.push({
            file: filename,
            id: `doi:${doi}`,
            status: 'AUTHOR_MISMATCH',
            contextAuthor,
            actualAuthor: info.firstAuthor,
            title: info.title
          });
        }
      } else {
        console.log(`  [OK] doi:${doi} - "${info.title?.slice(0, 60) || 'N/A'}..."`);
        matched++;
      }
    }
    
    // Rate limiting: 3s delay
    await sleep(3000);
  }
}

function writeReviewFile() {
  const outputPath = path.join(__dirname, 'citation-review.txt');
  let output = '# Citation Review\n\n';
  output += '## Summary\n';
  output += `- Matched: ${matched}\n`;
  output += `- Title Mismatched: ${titleMismatched}\n`;
  output += `- Author Mismatched: ${authorMismatched}\n`;
  output += `- Unchecked: ${unchecked}\n`;
  output += `- Errors: ${errors}\n\n`;
  
  output += '## Title Mismatches\n\n';
  const titleIssues = review.filter(r => r.status === 'TITLE_MISMATCH');
  for (const issue of titleIssues) {
    output += `### ${issue.file}: ${issue.id}\n`;
    output += `**Quoted:** "${issue.quotedTitle}"\n`;
    output += `**Actual:** "${issue.actualTitle}"\n`;
    output += `**Verdict:** `;
    // Placeholder for manual review
    output += `[TODO: Correct quoted title OR allowlist with reason]\n\n`;
  }
  
  output += '## Author Mismatches\n\n';
  const authorIssues = review.filter(r => r.status === 'AUTHOR_MISMATCH');
  for (const issue of authorIssues) {
    output += `### ${issue.file}: ${issue.id}\n`;
    output += `**Context author:** ${issue.contextAuthor}\n`;
    output += `**Actual author:** ${issue.actualAuthor}\n`;
    output += `**Title:** "${issue.title}"\n`;
    output += `**Verdict:** `;
    output += `[TODO: Fix citation OR allowlist]\n\n`;
  }
  
  output += '## Errors\n\n';
  const errorIssues = review.filter(r => r.status === 'ERROR');
  for (const issue of errorIssues) {
    output += `### ${issue.file}: ${issue.id}\n`;
    output += `**Reason:** ${issue.reason}\n`;
    if (issue.quotedTitle) {
      output += `**Quoted:** "${issue.quotedTitle}"\n`;
    }
    output += `**Verdict:** `;
    output += `[TODO: Fix ID OR remove citation]\n\n`;
  }
  
  output += '## Unchecked\n\n';
  const uncheckedIssues = review.filter(r => r.status === 'UNCHECKED');
  for (const issue of uncheckedIssues) {
    output += `- ${issue.file}: ${issue.id} - ${issue.reason}\n`;
  }
  
  fs.writeFileSync(outputPath, output);
  console.log(`\nReview file written to: ${outputPath}`);
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: node check-citations-improved.mjs <lesson-files>');
    console.log('Example: node check-citations-improved.mjs lessons/p*.md');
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
  console.log(`  Matched:           ${matched}`);
  console.log(`  Title Mismatched:  ${titleMismatched}`);
  console.log(`  Author Mismatched: ${authorMismatched}`);
  console.log(`  Unchecked:         ${unchecked}`);
  console.log(`  Errors:            ${errors}`);
  console.log('='.repeat(60));
  
  writeReviewFile();
  
  if (errors + titleMismatched + authorMismatched > 0) {
    process.exit(1);
  }
}

main().catch(console.error);
