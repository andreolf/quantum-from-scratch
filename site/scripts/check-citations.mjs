#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Fuzzy match two strings (case-insensitive, ignore punctuation)
function fuzzyMatch(a, b) {
  const normalize = s => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
  const na = normalize(a);
  const nb = normalize(b);
  
  // Check if one contains the other, or they share significant words
  if (na.includes(nb) || nb.includes(na)) return true;
  
  const wordsA = na.split(/\s+/).filter(w => w.length > 3);
  const wordsB = nb.split(/\s+/).filter(w => w.length > 3);
  const common = wordsA.filter(w => wordsB.includes(w));
  
  return common.length >= Math.min(3, Math.min(wordsA.length, wordsB.length));
}

async function fetchArxivMetadata(arxivId) {
  // Support old-style IDs like quant-ph/0205046
  const cleanId = arxivId.replace('arXiv:', '').trim();
  
  try {
    const response = await fetch(`https://export.arxiv.org/api/query?id_list=${cleanId}`);
    const xml = await response.text();
    
    // Parse XML for title
    const titleMatch = xml.match(/<title>(.*?)<\/title>/s);
    if (!titleMatch || titleMatch.length < 2) return null;
    
    // Skip the feed title, get entry title
    const titles = [...xml.matchAll(/<title>(.*?)<\/title>/gs)];
    if (titles.length < 2) return null;
    
    const entryTitle = titles[1][1].replace(/\s+/g, ' ').trim();
    return { title: entryTitle, id: cleanId };
  } catch (err) {
    console.error(`Error fetching ${cleanId}:`, err.message);
    return null;
  }
}

async function checkCitations() {
  const lessonsDir = path.resolve(__dirname, '../../docs/lessons');
  const files = fs.readdirSync(lessonsDir).filter(f => f.endsWith('.json'));
  
  const citations = [];
  const arxivPattern = /(?:arXiv:?\s*)?(\d{4}\.\d{4,5}|[a-z-]+\/\d{7})/gi;
  
  for (const file of files) {
    const content = fs.readFileSync(path.join(lessonsDir, file), 'utf8');
    const lesson = JSON.parse(content);
    const lessonId = file.replace('.json', '');
    
    for (const field of ['like5', 'standard', 'deeper']) {
      const text = lesson[field] || '';
      
      let match;
      while ((match = arxivPattern.exec(text)) !== null) {
        const arxivId = match[1];
        const context = text.slice(Math.max(0, match.index - 50), match.index + 50);
        
        citations.push({
          lessonId,
          field,
          arxivId,
          context: context.replace(/\n/g, ' ').trim()
        });
      }
    }
  }
  
  console.log(`Found ${citations.length} arXiv citations across ${files.length} lessons\n`);
  
  let checked = 0;
  let warnings = 0;
  
  for (const cite of citations) {
    const meta = await fetchArxivMetadata(cite.arxivId);
    
    if (!meta) {
      console.log(`⚠️  ${cite.lessonId} ${cite.field}: Could not fetch ${cite.arxivId}`);
      warnings++;
      continue;
    }
    
    // Extract cited text from context (look for quotes or nearby text)
    const citedTextMatch = cite.context.match(/"([^"]+)"/);
    const citedText = citedTextMatch ? citedTextMatch[1] : '';
    
    if (citedText && !fuzzyMatch(meta.title, citedText)) {
      console.log(`❌ ${cite.lessonId} ${cite.field}:`);
      console.log(`   Cited: "${citedText}"`);
      console.log(`   Actual: "${meta.title}"`);
      console.log(`   ID: ${meta.id}`);
      console.log();
      warnings++;
    } else {
      checked++;
    }
    
    // Rate limit
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  
  console.log(`\n✓ ${checked} citations match`);
  console.log(`⚠️  ${warnings} warnings`);
}

checkCitations().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
