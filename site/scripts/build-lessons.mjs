import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lessonsDir = path.join(__dirname, '../../lessons');
const outputDir = path.join(__dirname, '../src/generated/lessons');
const publicDir = path.join(__dirname, '../public/lessons');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

function buildLesson(lessonPath) {
  const content = fs.readFileSync(lessonPath, 'utf-8');
  
  // Extract quiz JSON if present
  const quizMatch = content.match(/---QUIZ---\s*\n([\s\S]*?)(?:\n---END-QUIZ---|$)/);
  let quizData = [];
  let mainContent = content;
  
  if (quizMatch) {
    try {
      quizData = JSON.parse(quizMatch[1].trim());
      mainContent = content.replace(quizMatch[0], '');
    } catch (e) {
      console.error(`Error parsing quiz in ${lessonPath}:`, e.message);
    }
  }
  
  const lines = mainContent.split('\n');
  
  let lesson = {
    title: '',
    like5: '',
    standard: '',
    deeper: '',
    quiz: quizData,
    prev: null,
    next: null
  };
  
  let currentSection = null;
  let buffer = [];
  
  for (const line of lines) {
    if (line.startsWith('# ') && !lesson.title) {
      lesson.title = line.slice(2).trim();
    } else if (line.startsWith('## Like I\'m 5')) {
      if (currentSection && buffer.length) {
        lesson[currentSection] = buffer.join('\n').trim();
        buffer = [];
      }
      currentSection = 'like5';
    } else if (line.startsWith('## Standard')) {
      if (currentSection && buffer.length) {
        lesson[currentSection] = buffer.join('\n').trim();
        buffer = [];
      }
      currentSection = 'standard';
    } else if (line.startsWith('## Go deeper')) {
      if (currentSection && buffer.length) {
        lesson[currentSection] = buffer.join('\n').trim();
        buffer = [];
      }
      currentSection = 'deeper';
    } else {
      buffer.push(line);
    }
  }
  
  if (currentSection && buffer.length) {
    lesson[currentSection] = buffer.join('\n').trim();
  }
  
  // Extract labs from all sections and ensure they appear in every section
  const labPattern = /<div[^>]*class="lab-embed"[^>]*id="([^"]+)"[^>]*>[\s\S]*?<\/div>/g;
  const allLabsMap = new Map(); // labId -> labHtml
  
  ['standard', 'like5', 'deeper'].forEach(section => {
    if (lesson[section]) {
      const matches = [...lesson[section].matchAll(labPattern)];
      matches.forEach(match => {
        const labId = match[1];
        if (!allLabsMap.has(labId)) {
          allLabsMap.set(labId, match[0]);
        }
      });
    }
  });
  
  // Inject missing labs into each section
  ['like5', 'deeper'].forEach(section => {
    if (lesson[section]) {
      allLabsMap.forEach((labHtml, labId) => {
        if (!lesson[section].includes(`id="${labId}"`)) {
          // Insert after first paragraph (after first blank line or after first heading)
          // This puts lab near the top, within 300px of the section heading
          const lines = lesson[section].split('\n');
          let insertLineIndex = 0;
          
          // Skip past the first paragraph or heading to find a good insertion point
          for (let i = 0; i < lines.length; i++) {
            if (i > 0 && lines[i] === '' && lines[i-1] !== '') {
              insertLineIndex = i + 1;
              break;
            }
          }
          
          // If no good spot found, insert at beginning
          if (insertLineIndex === 0) {
            insertLineIndex = Math.min(3, lines.length);
          }
          
          lines.splice(insertLineIndex, 0, '', labHtml, '');
          lesson[section] = lines.join('\n');
        }
      });
    }
  });
  
  return lesson;
}

function getAllLessons() {
  const lessons = [];
  
  if (!fs.existsSync(lessonsDir)) {
    console.log('No lessons directory found, skipping...');
    return lessons;
  }
  
  const files = fs.readdirSync(lessonsDir).filter(f => f.endsWith('.md')).sort();
  
  for (const file of files) {
    const lessonPath = path.join(lessonsDir, file);
    const lessonId = file.replace('.md', '');
    const lesson = buildLesson(lessonPath);
    lesson.id = lessonId;
    lessons.push(lesson);
  }
  
  for (let i = 0; i < lessons.length; i++) {
    if (i > 0) lessons[i].prev = lessons[i - 1].id;
    if (i < lessons.length - 1) lessons[i].next = lessons[i + 1].id;
  }
  
  return lessons;
}

const lessons = getAllLessons();

for (const lesson of lessons) {
  const jsonContent = JSON.stringify(lesson, null, 2);
  
  // Write to src/generated for development
  const outputPath = path.join(outputDir, `${lesson.id}.json`);
  fs.writeFileSync(outputPath, jsonContent);
  
  // Write to public for production build
  const publicPath = path.join(publicDir, `${lesson.id}.json`);
  fs.writeFileSync(publicPath, jsonContent);
}

console.log(`Built ${lessons.length} lessons`);

const indexPath = path.join(__dirname, '../src/generated/index.json');
const index = {};
for (const lesson of lessons) {
  index[lesson.id] = {
    title: lesson.title,
    hasLike5: !!lesson.like5,
    hasStandard: !!lesson.standard,
    hasDeeper: !!lesson.deeper
  };
}
fs.writeFileSync(indexPath, JSON.stringify(index, null, 2));
