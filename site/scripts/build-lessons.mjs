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
  // New lab placement contract: each depth carries its own placeholder, no injection
  // Match both old R1 format (<div id="xxx-lab"></div>) and new format (<div class="lab-embed" id="xxx-lab">...</div>)
  const labPattern = /<div[^>]*id="([^"]*-lab)"[^>]*>(?:[\s\S]*?<\/div>)?/g;
  
  // Check if this lesson has labs in standard section
  const standardLabs = new Set();
  if (lesson.standard) {
    const matches = [...lesson.standard.matchAll(labPattern)];
    matches.forEach(match => standardLabs.add(match[1]));
  }
  
  // If this lesson has labs, verify each depth has them
  if (standardLabs.size > 0) {
    ['like5', 'deeper'].forEach(section => {
      if (!lesson[section]) return;
      
      standardLabs.forEach(labId => {
        if (!lesson[section].includes(`id="${labId}"`)) {
          throw new Error(
            `BUILD FAILED: Lesson ${path.basename(lessonPath, '.md')} has lab ${labId} in standard section but not in ${section} section. ` +
            `Each depth must have its own lab placeholder where the author wants it.`
          );
        }
      });
    });
  }
  
  // Validate lab-embed divs are closed and balanced
  ['standard', 'like5', 'deeper'].forEach(section => {
    if (!lesson[section]) return;
    
    const content = lesson[section];
    
    // Count opening lab-embed divs
    const openMatches = content.match(/<div[^>]*class="lab-embed"[^>]*>/g) || [];
    const openCount = openMatches.length;
    
    if (openCount > 0) {
      // For each opening div, check if it's immediately followed by </div> (self-closing on same line)
      // or if there's a matching standalone </div> somewhere after it
      let unclosed = [];
      
      openMatches.forEach((openTag, idx) => {
        // Check if this open tag is self-closing (has ></div> immediately after)
        const selfClosing = openTag.match(/<div[^>]*class="lab-embed"[^>]*><\/div>/);
        if (!selfClosing) {
          // Not self-closing, check if there's content after this tag
          const tagPos = content.indexOf(openTag);
          const afterTag = content.substring(tagPos + openTag.length);
          
          // Look for the closing </div> - it should be standalone (not part of the opening tag)
          // Extract the lab ID to make error messages clearer
          const labIdMatch = openTag.match(/id="([^"]*-lab)"/);
          const labId = labIdMatch ? labIdMatch[1] : `lab ${idx + 1}`;
          
          // Check if there's a standalone </div> after this opening tag
          // This is a simplified check: we look for </div> that's not on the same line as the opening
          if (!afterTag.includes('</div>')) {
            unclosed.push(labId);
          }
        }
      });
      
      if (unclosed.length > 0) {
        throw new Error(
          `BUILD FAILED: Lesson ${path.basename(lessonPath, '.md')} ${section} section has unclosed lab-embed div(s): ${unclosed.join(', ')}. ` +
          `Each <div class="lab-embed" id="..."> must have a matching </div> (use self-closing <div ...></div> for empty placeholders).`
        );
      }
    }
  });
  
  // Validate lab placement: not immediately after ':' or inside list
  ['standard', 'like5', 'deeper'].forEach(section => {
    if (!lesson[section]) return;
    
    const lines = lesson[section].split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Check if this line is a lab placeholder
      if (line.match(/<div[^>]*id="[^"]*-lab"[^>]*>/)) {
        // Check previous non-empty line
        let prevIdx = i - 1;
        while (prevIdx >= 0 && !lines[prevIdx].trim()) prevIdx--;
        
        if (prevIdx >= 0) {
          const prevLine = lines[prevIdx].trim();
          const hasBlankLineBefore = (i - prevIdx > 1);
          
          // Fail if previous non-empty line ends with ':' AND immediately precedes the lab
          // (no blank line separator). A blank line breaks the block, so "text:\n\nlab" is OK.
          if (prevLine.endsWith(':') && !hasBlankLineBefore) {
            throw new Error(
              `BUILD FAILED: Lesson ${path.basename(lessonPath, '.md')} ${section} section has lab immediately after line ending with ':' with no blank line separator (line ${prevIdx + 1}). ` +
              `Labs must not render between a line ending in ':' and the following block (e.g., formula). Add a blank line or move the lab.`
            );
          }
          
          // Fail if inside a list: previous non-empty line is a list item AND no blank line separator
          if ((prevLine.match(/^[-*+]\s/) || prevLine.match(/^\d+\.\s/)) && !hasBlankLineBefore) {
            throw new Error(
              `BUILD FAILED: Lesson ${path.basename(lessonPath, '.md')} ${section} section has lab inside a list (line ${i + 1}). ` +
              `Labs must not render inside lists. Add a blank line to end the list first.`
            );
          }
        }
      }
    }
  });
  
  return lesson;
}

// Beginner pilot lessons live in ../../beginner/<id>.md:
// "# Title", "kicker: ...", body, ---RECAP--- bullets ---END-RECAP---, ---QUIZ--- JSON ---END-QUIZ---.
// Every quiz question names the recap bullet that teaches it ("recap": index).
const beginnerDir = path.join(__dirname, '../../beginner');
function buildBeginner(lessonId) {
  const file = path.join(beginnerDir, `${lessonId}.md`);
  if (!fs.existsSync(file)) return {};
  const src = fs.readFileSync(file, 'utf8');
  const title = (src.match(/^# (.+)$/m) || [])[1];
  const kicker = (src.match(/^kicker: (.+)$/m) || [])[1] || '';
  const recapM = src.match(/---RECAP---\n([\s\S]*?)\n---END-RECAP---/);
  const quizM = src.match(/---QUIZ---\n([\s\S]*?)\n---END-QUIZ---/);
  if (!title || !recapM || !quizM) {
    throw new Error(`BUILD FAILED: beginner/${lessonId}.md needs a title, a RECAP block and a QUIZ block`);
  }
  const body = src
    .slice(0, src.indexOf('---RECAP---'))
    .replace(/^# .+\n/m, '')
    .replace(/^kicker: .+\n/m, '')
    .trim();
  const recap = recapM[1].split('\n').map(l => l.replace(/^-\s+/, '').trim()).filter(Boolean);
  const quiz = JSON.parse(quizM[1]);
  quiz.forEach((q, i) => {
    if (!(q.recap >= 0 && q.recap < recap.length)) {
      throw new Error(`BUILD FAILED: beginner/${lessonId}.md question ${i + 1} must point at a recap bullet`);
    }
  });
  return { beginner: body, beginnerTitle: title, beginnerKicker: kicker, beginnerRecap: recap, beginnerQuiz: quiz };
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
    Object.assign(lesson, buildBeginner(lessonId));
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

// End of grade quizzes for the Beginner pilot
const gradesSrc = path.join(beginnerDir, 'grades.json');
if (fs.existsSync(gradesSrc)) {
  const gradesOut = path.join(__dirname, '../public/beginner');
  fs.mkdirSync(gradesOut, { recursive: true });
  fs.copyFileSync(gradesSrc, path.join(gradesOut, 'grades.json'));
}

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
