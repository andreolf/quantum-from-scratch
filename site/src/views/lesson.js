import { allLessons } from '../course-data.js';
import { store } from '../store.js';
import { $ } from '../util-dom.js';
import { marked } from 'marked';
import katex from 'katex';

// Configure marked for math
marked.use({
  extensions: [{
    name: 'math',
    level: 'inline',
    start(src) { return src.indexOf('$'); },
    tokenizer(src) {
      const match = src.match(/^\$\$(.+?)\$\$/);
      if (match) {
        return {
          type: 'math',
          raw: match[0],
          text: match[1],
          display: true
        };
      }
      const inline = src.match(/^\$(.+?)\$/);
      if (inline) {
        return {
          type: 'math',
          raw: inline[0],
          text: inline[1],
          display: false
        };
      }
    },
    renderer(token) {
      return katex.renderToString(token.text, {
        displayMode: token.display,
        throwOnError: false
      });
    }
  }]
});

export async function renderLesson(container, lessonId) {
  const lesson = allLessons[lessonId];
  if (!lesson) {
    container.innerHTML = `<div class="lesson-view"><h1>Lesson not found</h1><p>Lesson ${lessonId} does not exist.</p></div>`;
    return 'Lesson not found';
  }
  
  const s = store.get();
  const userDepth = s.lessons[lessonId]?.depth || s.depthPreference || 'standard';
  
  const depths = lesson.depths || {};
  const content = depths[userDepth] || depths.standard || { html: '<p>Content coming soon.</p>', summary: '' };
  
  container.innerHTML = `
    <div class="lesson-view">
      <nav class="lesson-nav">
        <a href="#/course">← All lessons</a>
        <a href="#/learn/${lesson.prev || ''}">Previous</a>
        <a href="#/learn/${lesson.next || ''}">Next</a>
      </nav>
      
      <div class="lesson-head">
        <h1 class="lesson-title">${lesson.title}</h1>
        <p class="lesson-meta">Lesson ${lessonId} · ~${lesson.minutes || 10} minutes</p>
      </div>
      
      <div class="depth-switcher">
        <button class="depth-btn ${userDepth === 'like5' ? 'active' : ''}" data-depth="like5">Like I'm 5</button>
        <button class="depth-btn ${userDepth === 'standard' ? 'active' : ''}" data-depth="standard">Standard</button>
        <button class="depth-btn ${userDepth === 'deeper' ? 'active' : ''}" data-depth="deeper">Go deeper</button>
      </div>
      
      <div class="lesson-content">${content.html}</div>
      
      ${lesson.lab ? renderLabEmbed(lesson.lab) : ''}
      
      ${lesson.quiz ? renderQuiz(lesson.quiz, lessonId) : ''}
      
      <div class="lesson-foot">
        <button class="btn btn-primary" id="mark-done">Mark lesson complete (+10 pts)</button>
      </div>
    </div>
  `;
  
  // Depth switcher
  container.querySelectorAll('.depth-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const newDepth = btn.dataset.depth;
      store.setDepth(lessonId, newDepth);
      store.setDepthPreference(newDepth);
      renderLesson(container, lessonId);
    });
  });
  
  // Mark done
  const doneBtn = container.querySelector('#mark-done');
  if (s.lessons[lessonId]?.done) {
    doneBtn.textContent = 'Lesson complete ✓';
    doneBtn.disabled = true;
  } else {
    doneBtn.addEventListener('click', () => {
      store.completeLesson(lessonId, 10);
      doneBtn.textContent = 'Lesson complete ✓';
      doneBtn.disabled = true;
    });
  }
  
  return lesson.title;
}

function renderLabEmbed(labId) {
  return `
    <div class="lab-embed" id="lab-${labId}">
      <h3>Interactive Lab</h3>
      <div class="lab-stage"></div>
      <div class="lab-controls">
        <button class="btn btn-quiet btn-small">Reset</button>
        <button class="btn btn-quiet btn-small">Present mode</button>
      </div>
      <p class="lab-caption">Lab: ${labId}</p>
    </div>
  `;
}

function renderQuiz(questions, lessonId) {
  const s = store.get();
  const done = s.lessons[lessonId]?.quiz;
  
  return `
    <div class="quiz" id="quiz">
      <h3>Quick quiz</h3>
      ${questions.map((q, i) => `
        <div class="quiz-item" data-q="${i}">
          <p class="quiz-q">${i + 1}. ${q.q}</p>
          <div class="quiz-opts">
            ${q.options.map((opt, j) => `
              <div class="quiz-opt" data-opt="${j}">${opt}</div>
            `).join('')}
          </div>
        </div>
      `).join('')}
      <button class="btn btn-primary" id="check-quiz" ${done ? 'disabled' : ''}>
        ${done ? 'Quiz complete ✓' : 'Check answers (+5 pts)'}
      </button>
    </div>
  `;
}
