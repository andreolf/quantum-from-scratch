import { store } from './store.js';

export function renderQuiz(container, questions, lessonId) {
  const quizId = `quiz-${lessonId}`;
  const saved = store.get('quizAttempts') || {};
  const attempt = saved[quizId];
  
  let html = '<div class="quiz">';
  
  if (attempt && attempt.submitted) {
    html += `<div class="quiz-result">
      <div class="quiz-score ${attempt.passed ? 'pass' : 'fail'}">
        Score: ${attempt.score}/${questions.length} 
        ${attempt.passed ? '✓ Passed' : '✗ Try again'}
      </div>
    </div>`;
  }
  
  questions.forEach((q, idx) => {
    html += `<div class="quiz-question" data-qid="${idx}">
      <h4>Question ${idx + 1}</h4>
      <p>${q.question}</p>
      <div class="quiz-options">`;
    
    q.options.forEach((opt, oidx) => {
      const checked = attempt && attempt.answers[idx] === oidx ? 'checked' : '';
      const disabled = attempt && attempt.submitted ? 'disabled' : '';
      html += `
        <label class="quiz-option">
          <input type="radio" name="q${idx}" value="${oidx}" ${checked} ${disabled} />
          <span>${opt}</span>
        </label>`;
    });
    
    html += `</div>`;
    
    if (attempt && attempt.submitted) {
      const userAnswer = attempt.answers[idx];
      const correct = q.correct;
      if (userAnswer === correct) {
        html += `<div class="quiz-feedback correct">✓ Correct</div>`;
      } else {
        html += `<div class="quiz-feedback incorrect">✗ Incorrect. ${q.explanation || ''}</div>`;
      }
    }
    
    html += `</div>`;
  });
  
  if (!attempt || !attempt.submitted) {
    html += `<button class="btn btn-primary quiz-submit" data-quiz="${quizId}">Submit Quiz</button>`;
  } else if (!attempt.passed) {
    html += `<button class="btn btn-quiet quiz-retry" data-quiz="${quizId}">Try Again</button>`;
  }
  
  html += '</div>';
  container.innerHTML = html;
  
  const submitBtn = container.querySelector('.quiz-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const answers = questions.map((q, idx) => {
        const selected = container.querySelector(`input[name="q${idx}"]:checked`);
        return selected ? parseInt(selected.value) : -1;
      });
      
      const score = answers.filter((a, idx) => a === questions[idx].correct).length;
      const passed = score >= Math.ceil(questions.length * 0.7);
      const points = passed ? 10 : 0;
      
      const attempts = store.get('quizAttempts') || {};
      attempts[quizId] = { answers, score, submitted: true, passed, timestamp: Date.now() };
      store.set('quizAttempts', attempts);
      
      if (passed) {
        store.completeLesson(lessonId, points);
      }
      
      renderQuiz(container, questions, lessonId);
    });
  }
  
  const retryBtn = container.querySelector('.quiz-retry');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      const attempts = store.get('quizAttempts') || {};
      delete attempts[quizId];
      store.set('quizAttempts', attempts);
      renderQuiz(container, questions, lessonId);
    });
  }
}

export function renderPhaseTest(container, phaseId, questions) {
  const testId = `phase-test-${phaseId}`;
  const saved = store.get('phaseTests') || {};
  const attempt = saved[testId];
  
  let html = `<div class="phase-test">
    <h2>Phase ${phaseId} Test</h2>
    <p class="lede">Pass with 70% or better to unlock the certificate for this phase.</p>`;
  
  if (attempt && attempt.submitted) {
    const pct = Math.round((attempt.score / questions.length) * 100);
    html += `<div class="test-result ${attempt.passed ? 'pass' : 'fail'}">
      <div class="test-score">Score: ${attempt.score}/${questions.length} (${pct}%)</div>
      ${attempt.passed ? '<div class="test-pass">✓ Passed! Certificate unlocked.</div>' : '<div class="test-fail">✗ Not quite. Review the lessons and try again.</div>'}
    </div>`;
  }
  
  questions.forEach((q, idx) => {
    html += `<div class="test-question" data-qid="${idx}">
      <h4>Question ${idx + 1}</h4>
      <p>${q.question}</p>
      <div class="quiz-options">`;
    
    q.options.forEach((opt, oidx) => {
      const checked = attempt && attempt.answers[idx] === oidx ? 'checked' : '';
      const disabled = attempt && attempt.submitted ? 'disabled' : '';
      html += `
        <label class="quiz-option">
          <input type="radio" name="q${idx}" value="${oidx}" ${checked} ${disabled} />
          <span>${opt}</span>
        </label>`;
    });
    
    html += `</div>`;
    
    if (attempt && attempt.submitted) {
      const userAnswer = attempt.answers[idx];
      const correct = q.correct;
      if (userAnswer === correct) {
        html += `<div class="quiz-feedback correct">✓ Correct</div>`;
      } else {
        html += `<div class="quiz-feedback incorrect">✗ Incorrect. The correct answer is: ${q.options[correct]}</div>`;
      }
    }
    
    html += `</div>`;
  });
  
  if (!attempt || !attempt.submitted) {
    html += `<button class="btn btn-primary test-submit" data-test="${testId}">Submit Test</button>`;
  }
  
  html += '</div>';
  container.innerHTML = html;
  
  const submitBtn = container.querySelector('.test-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const answers = questions.map((q, idx) => {
        const selected = container.querySelector(`input[name="q${idx}"]:checked`);
        return selected ? parseInt(selected.value) : -1;
      });
      
      const score = answers.filter((a, idx) => a === questions[idx].correct).length;
      const passed = score >= Math.ceil(questions.length * 0.7);
      const points = passed ? 50 : 0;
      
      const tests = store.get('phaseTests') || {};
      tests[testId] = { answers, score, submitted: true, passed, timestamp: Date.now() };
      store.set('phaseTests', tests);
      
      if (passed) {
        const data = store.data;
        data.totalPoints += points;
        store.save();
      }
      
      renderPhaseTest(container, phaseId, questions);
    });
  }
}
