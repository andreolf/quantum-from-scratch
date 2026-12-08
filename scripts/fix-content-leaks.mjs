#!/usr/bin/env node
/**
 * Fix content leaks and em-dashes in lesson files
 */
import fs from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const lessonsDir = join(__dirname, '..', 'lessons');

// Fix p00-l03.md Go deeper section
const p00l03 = join(lessonsDir, 'p00-l03.md');
let content = fs.readFileSync(p00l03, 'utf-8');

// Replace the entire Go deeper section
const oldGoDeeperP00L03Start = content.indexOf('## Go deeper\n\nThis course is Vite + vanilla JS + three.js');
const oldGoDeeperP00L03End = content.indexOf('---QUIZ---', oldGoDeeperP00L03Start);

if (oldGoDeeperP00L03Start !== -1 && oldGoDeeperP00L03End !== -1) {
  const before = content.substring(0, oldGoDeeperP00L03Start);
  const after = content.substring(oldGoDeeperP00L03End);
  
  const newGoDeeperP00L03 = `## Go deeper

This course structure rests on a cognitive principle: **depth should be adjustable, not fixed**. Different backgrounds need different entry points into the same idea.

Each lesson's three versions are pedagogically distinct:
- **Like I'm 5** prioritizes conceptual mapping over precision. Analogies build intuition but sacrifice rigor. The "where the analogy breaks" section is deliberate: it names the limit of the metaphor so you don't carry false models forward.
- **Standard** introduces formalism incrementally: symbols appear after the concept, worked examples show how to use them, and exercises test whether you can apply the method to new cases. Citations point to primary sources (papers, textbooks) so you can trace ideas back to their origin.
- **Go deeper** assumes fluency with the Standard level and adds what a typical textbook would relegate to appendices: full derivations, proofs, asymptotic analysis, references to Nielsen & Chuang by section number, connections to complexity theory or experimental physics.

The choice persists across lessons because switching mid-phase disrupts flow. If Phase 3 Lesson 2 is too hard at Standard, dropping to Like I'm 5 for that lesson alone won't help: the Standard version already assumed you understood Phase 3 Lesson 1 at that level. Better to switch at the phase boundary, or complete the phase at Like I'm 5 and step up for the next one.

### Spaced repetition and quizzes

The 70% threshold for quizzes and phase tests is calibrated to catch shallow understanding. If you pass by guessing, you'll struggle in the next phase. Unlimited retries remove the penalty for failure, so you can use them diagnostically: if you retry three times and still miss 70%, that's a signal to review the lesson's Standard or Go deeper content before moving on.

Phase tests are longer (10 to 15 questions) and mix questions from across the phase. They test retention, not just recognition. If you passed every lesson quiz but fail the phase test, that's interference: you learned each concept in isolation but didn't integrate them.

### The certificate and verification

The certificate requires completion of all 120 lessons plus passing scores on all 10 phase tests (Phases 0 to 9). The verification code is a cryptographic commitment: anyone can check it, but no one can forge it. This makes the certificate portable. You can share it with an employer, a university, or a collaborator, and they can confirm you completed the work without needing access to your account or progress data.

The code format (XXXX-XXXX-XXXX, 12 uppercase alphanumeric characters) gives 36^12 ≈ 4 × 10^18 possible codes, which makes brute-force forgery infeasible.

### Labs and interactive practice

Nine lessons include interactive 3D labs where you can build circuits, manipulate state vectors on the Bloch sphere, visualize quantum gates as rotations, and step through algorithms one operation at a time. These aren't animations you watch; they're tools you control. The goal is to build motor intuition for quantum operations.

Labs are touch-optimized for phones and tablets. You can pinch, drag, and rotate on a small screen as easily as with a mouse. If you're making a video or demo, there's a full-screen presentation mode that removes all UI chrome and gives you just the lab canvas at 9:16 or 16:9 aspect ratio.

### Try it
1. Switch to "Like I'm 5" using the control at the top of this lesson. Notice how the section you're reading changes: the content is rewritten, not just simplified.
2. Switch to "Go deeper." Compare the density of information and the assumed background. If this section feels too abstract, you're seeing the difference in target audience.
3. Take the quiz at the end of this lesson. If you score below 70%, retry it after reviewing the Standard section. Notice which questions you missed: were they definitional (what is X?) or procedural (how do you use X?)?

### Free resources
[Spaced repetition: Piotr Wozniak's 20 rules](https://www.supermemo.com/en/blog/twenty-rules-of-formulating-knowledge) <small>↗</small>, and [Retrieval practice: Roediger & Karpicke (2006)](https://doi.org/10.1111/j.1467-9280.2006.01693.x) <small>↗</small>.

`;
  
  content = before + newGoDeeperP00L03 + after;
  
  // Fix the quiz question about ?present=1 mode
  content = content.replace(
    `  {
    "question": "What is ?present=1 mode for?",
    "options": [
      "It's a secret debugging mode",
      "It makes labs full-screen for recording clips (9:16 or 16:9)",
      "It unlocks bonus exercises"
    ],
    "correct": 1,
    "explanation": "Append ?present=1 to any lab URL to get a full-screen, chrome-free view perfect for TikTok, Reels, YouTube Shorts, or live demos."
  }`,
    `  {
    "question": "What happens if you fail a quiz?",
    "options": [
      "You're locked out for 24 hours",
      "You can retry as many times as you want with no penalty",
      "You have to restart the entire phase"
    ],
    "correct": 1,
    "explanation": "Unlimited retries with no penalty mean you can use quizzes diagnostically. If you're retrying multiple times, that's a signal to review the lesson content before moving on."
  }`
  );
  
  fs.writeFileSync(p00l03, content);
  console.log('Fixed p00-l03.md');
}

// Replace em-dashes (—) with regular dashes (-) in all quiz text
const lessons = fs.readdirSync(lessonsDir).filter(f => f.endsWith('.md'));

for (const lesson of lessons) {
  const path = join(lessonsDir, lesson);
  let content = fs.readFileSync(path, 'utf-8');
  
  // Replace em-dashes in quiz sections only
  const quizStart = content.indexOf('---QUIZ---');
  if (quizStart !== -1) {
    const quizEnd = content.indexOf('---END-QUIZ---', quizStart);
    if (quizEnd !== -1) {
      const before = content.substring(0, quizStart);
      const quizSection = content.substring(quizStart, quizEnd + '---END-QUIZ---'.length);
      const after = content.substring(quizEnd + '---END-QUIZ---'.length);
      
      const fixedQuiz = quizSection.replace(/—/g, '-');
      
      if (quizSection !== fixedQuiz) {
        content = before + fixedQuiz + after;
        fs.writeFileSync(path, content);
        console.log(`Fixed em-dashes in ${lesson}`);
      }
    }
  }
}

console.log('\nDone! Now fix remaining lessons...');
