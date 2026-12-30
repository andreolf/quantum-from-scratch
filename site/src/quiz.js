import { feedbackHtml, wireFeedback } from './feedback.js';
import { store } from './store.js';
import { quizReactionHtml } from './fun.js';
import { logEvent } from './events.js';
import { TEST_OUTS, firstLessonOf, countsTowardCourse, stageOfPhase } from './course.js';
import { milestoneHtml, stageStatus } from './stages.js';
import { scrollBehavior } from './main.js';
import { canUnlockCertificate } from './certificate.js';
import katex from 'katex';

// Quiz text is plain text with LaTeX between dollar signs, like the lesson
// body. A literal dollar sign (a price) is written \$.
export function renderMathText(text) {
  if (!text || !text.includes('$')) return text || '';
  return text.replace(/\\\$|\$([^$\n]+?)\$/g, (match, tex) => {
    if (match === '\\$') return '$';
    return katex.renderToString(tex, { throwOnError: false });
  });
}

let courseIndexCache = null;

async function getCourseIndex() {
  if (courseIndexCache) return courseIndexCache;
  try {
    const response = await fetch(`${import.meta.env.BASE_URL || '/'}course-index.json`);
    if (!response.ok) return null;
    courseIndexCache = await response.json();
    return courseIndexCache;
  } catch {
    return null;
  }
}

// Fisher-Yates shuffle
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// opts (all optional): quizKey overrides the saved-attempt key; noSkipGate hides
// the self-check skip offer; noComplete records the attempt without completing
// the lesson; onPass runs after a passing submit.
export function renderQuiz(container, questions, lessonId, opts = {}) {
  const quizId = opts.quizKey || `quiz-${lessonId}`;
  const saved = store.get('quizAttempts') || {};
  const attempt = saved[quizId];
  
  // Generate or restore shuffled order
  let shuffledIndices;
  if (attempt && attempt.shuffledIndices) {
    shuffledIndices = attempt.shuffledIndices;
  } else {
    shuffledIndices = questions.map(q => shuffle(q.options.map((_, i) => i)));
  }
  
  let html = '<div class="quiz">';
  
  if (attempt && attempt.submitted) {
    html += `<div class="quiz-result" role="status" tabindex="-1">
      <div class="quiz-score ${attempt.passed ? 'pass' : 'fail'}">
        Score: ${attempt.score}/${questions.length} 
        ${attempt.passed ? '✓ Passed' : '✗ Try again'}
        ${attempt.pointsEarned ? `<span class="points-earned">+${attempt.pointsEarned} points</span>` : ''}
      </div>
      ${quizReactionHtml(attempt.passed, lessonId.length + attempt.score + (attempt.attempts || 0))}
      ${attempt.passed && !opts.noComplete && countsTowardCourse(lessonId) ? milestoneHtml() : ''}
    </div>`;
    
    // Show skip gate for self-check lessons
    const skipGates = Object.fromEntries(Object.entries(TEST_OUTS).map(([id, t]) =>
      [id, { phase: t.phase, nextLesson: t.next, phaseName: t.nextName, threshold: t.threshold }]));
    
    if (attempt.passed && !opts.noSkipGate && skipGates[lessonId]) {
      const gate = skipGates[lessonId];
      const scorePercent = attempt.score / questions.length;
      
      if (scorePercent >= gate.threshold) {
        html += `<div class="skip-gate">
          <p class="skip-gate-message">
            You scored ${Math.round(scorePercent * 100)}% on this self-check. 
            You can skip to ${gate.phaseName} if you're already familiar with this material.
          </p>
          <button class="btn btn-primary skip-phase-btn" data-phase="${gate.phase}" data-next="${gate.nextLesson}">
            Skip to ${gate.phaseName}
          </button>
          <p class="skip-gate-note">
            Skipping means you won't earn points from Phase ${gate.phase}, 
            but you can come back to it anytime. Skipped lessons still count toward your certificate when you complete them.
          </p>
        </div>`;
      }
    }
  }
  
  questions.forEach((q, idx) => {
    html += `<div class="quiz-question" data-qid="${idx}">
      <h4>Question ${idx + 1}</h4>
      <p>${renderMathText(q.question)}</p>
      <div class="quiz-options">`;
    
    const shuffled = shuffledIndices[idx];
    
    shuffled.forEach((originalIdx) => {
      const opt = q.options[originalIdx];
      const checked = attempt && attempt.answers[idx] === originalIdx ? 'checked' : '';
      const disabled = attempt && attempt.submitted ? 'disabled' : '';
      
      // Highlight correct answer if user answered wrong
      let highlightClass = '';
      if (attempt && attempt.submitted) {
        const userAnswer = attempt.answers[idx];
        if (originalIdx === q.correct && userAnswer !== q.correct) {
          highlightClass = ' correct';
        } else if (originalIdx === userAnswer && userAnswer !== q.correct) {
          highlightClass = ' incorrect';
        }
      }
      
      html += `
        <label class="quiz-option${highlightClass}">
          <input type="radio" name="q${idx}" value="${originalIdx}" ${checked} ${disabled} />
          <span>${renderMathText(opt)}</span>
        </label>`;
    });
    
    html += `</div>`;
    
    if (attempt && attempt.submitted) {
      const userAnswer = attempt.answers[idx];
      const correct = q.correct;
      if (userAnswer === correct) {
        html += `<div class="quiz-feedback correct">✓ Correct</div>`;
      } else {
        html += `<div class="quiz-feedback incorrect">✗ Incorrect. ${renderMathText(q.explanation)}</div>`;
      }
    }
    
    html += `</div>`;
  });
  
  if (!attempt || !attempt.submitted) {
    html += `<div id="quiz-validation-${quizId}" class="quiz-validation-message" role="alert" aria-live="assertive" style="display: none; color: var(--error); margin: 1rem 0; font-weight: 600;"></div>`;
    html += `<button class="btn btn-primary quiz-submit" data-quiz="${quizId}">Submit Quiz</button>`;
  } else if (!attempt.passed) {
    html += `<button class="btn btn-quiet quiz-retry" data-quiz="${quizId}">Try Again</button>`;
  }
  
  html += '</div>';
  container.innerHTML = html;
  
  // Store shuffled indices for submit handler
  container._shuffledIndices = shuffledIndices;
  
  const submitBtn = container.querySelector('.quiz-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const answers = questions.map((q, idx) => {
        const selected = container.querySelector(`input[name="q${idx}"]:checked`);
        return selected ? parseInt(selected.value) : -1;
      });
      
      // Validate all questions answered
      const validationMsg = container.querySelector(`#quiz-validation-${quizId}`);
      if (answers.includes(-1)) {
        if (validationMsg) {
          validationMsg.textContent = 'Please answer all questions before submitting.';
          validationMsg.style.display = 'block';
          validationMsg.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
        }
        return;
      }
      if (validationMsg) validationMsg.style.display = 'none';
      
      const score = answers.filter((a, idx) => a === questions[idx].correct).length;
      const passed = score >= Math.ceil(questions.length * 0.7);
      const points = passed && !opts.noComplete ? 10 : 0;
      
      const attempts = store.get('quizAttempts') || {};
      attempts[quizId] = { 
        answers, 
        score, 
        submitted: true, 
        passed, 
        pointsEarned: points,
        shuffledIndices: container._shuffledIndices,
        timestamp: Date.now() 
      };
      store.set('quizAttempts', attempts);
      logEvent(passed ? 'Quiz passed' : 'Quiz missed', { lesson: lessonId, mode: store.getMode() });
      
      if (passed && !opts.noComplete) {
        store.completeLesson(lessonId, points);
        // Someone who has passed a quiz no longer needs the first-visit note
        if (!store.get('hasSeenOnboarding')) store.set('hasSeenOnboarding', true);
        
        // Update points pill immediately
        const pill = document.getElementById('pts-pill');
        if (pill) {
          const totalPts = store.get('totalPoints') || 0;
          pill.textContent = `${totalPts} points`;
        }
        
        // Update rail progress if visible
        const railProgress = document.querySelector('.lesson-progress p:last-child');
        if (railProgress) {
          const totalPts = store.get('totalPoints') || 0;
          railProgress.textContent = `Total: ${totalPts} points`;
        }
        
        // Dispatch event so lesson view can re-render if this completed a phase
        window.dispatchEvent(new CustomEvent('lessonCompleted', { detail: { lessonId } }));
      }
      
      if (passed && typeof opts.onPass === 'function') opts.onPass(score);
      renderQuiz(container, questions, lessonId, opts);
      
      // Scroll result into view and focus it (accounting for sticky switcher)
      requestAnimationFrame(() => {
        const result = container.querySelector('.quiz-result');
        const switcher = document.querySelector('.depth-switcher');
        
        if (result) {
          // Update switcher height CSS var
          if (switcher) {
            const height = switcher.offsetHeight;
            document.documentElement.style.setProperty('--switcher-h', `${height}px`);
            
            // Scroll result into view, then adjust for switcher height
            result.scrollIntoView({ block: 'start', behavior: 'auto' });
            const switcherHeight = switcher.getBoundingClientRect().height;
            window.scrollBy(0, -switcherHeight - 8); // 8px extra padding
            
            // Now apply smooth scroll to final position if preferred
            if (scrollBehavior() === 'smooth') {
              result.scrollIntoView({ block: 'start', behavior: 'smooth' });
              window.scrollBy({ top: -switcherHeight - 8, behavior: 'smooth' });
            }
          } else {
            result.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
          }
          
          result.focus({ preventScroll: true });
        }
      });
    });
  }
  
  const retryBtn = container.querySelector('.quiz-retry');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      const attempts = store.get('quizAttempts') || {};
      delete attempts[quizId];
      store.set('quizAttempts', attempts);
      renderQuiz(container, questions, lessonId, opts);
      
      // Scroll to first question
      requestAnimationFrame(() => {
        const firstQuestion = container.querySelector('.quiz-question');
        if (firstQuestion) {
          firstQuestion.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
        }
      });
    });
  }
  
  const skipBtn = container.querySelector('.skip-phase-btn');
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      const phase = parseInt(skipBtn.dataset.phase);
      const nextLesson = skipBtn.dataset.next;
      
      // Record the skip
      store.skipPhase(phase, lessonId);
      
      // Navigate to next phase
      window.location.hash = `#/learn/${nextLesson}`;
    });
  }
}

export async function renderPhaseTest(container, phaseId, questions, title = null, description = null, passThreshold = 0.8) {
  const courseIndex = await getCourseIndex();
  const totalPhases = courseIndex ? courseIndex.phases.filter(p => !p.elective).length : 16;
  const maxPhaseId = totalPhases - 1;
  
  const testId = `phase-test-${phaseId}`;
  const saved = store.get('phaseTests') || {};
  let attempt = saved[testId];
  
  // Create shuffled questions if no attempt or new attempt
  if (!attempt || !attempt.shuffleMap) {
    const shuffleMap = questions.map((q, idx) => {
      const indices = q.options.map((_, i) => i);
      const shuffled = shuffle(indices);
      return shuffled;
    });
    if (attempt) {
      attempt.shuffleMap = shuffleMap;
      saved[testId] = attempt;
      store.set('phaseTests', saved);
    } else {
      attempt = { shuffleMap };
    }
  }
  
  const displayTitle = title || `Phase ${phaseId} Test`;
  
  // Phase tests get their own single-column layout (not the lesson grid with its rail)
  let html = `<article class="phase-test">
    <header class="phase-test-head"><div class="phase-test-col">
      <h1><span class="phase-test-kicker">Phase ${phaseId} test<span class="sr-only">: </span></span>${displayTitle.replace(/^Phase \d+ (Test:\s*)?/, '')}</h1>
      <p class="phase-test-desc">${questions.length} questions. Pass with ${Math.round(passThreshold * 100)}% or better.</p>
    </div></header>
    <div class="phase-test-body phase-test-col">`;
  
  if (attempt && attempt.submitted) {
    const pct = Math.round((attempt.score / questions.length) * 100);
    const passingScore = Math.ceil(questions.length * passThreshold);
    const currentAttemptPassed = attempt.score >= passingScore;
    const everPassed = attempt.passed; // This is the stored "ever passed" flag
    const tests = store.get('phaseTests') || {};
    const passedCount = Object.values(tests).filter(t => t.passed).length;
    const canUnlock = canUnlockCertificate();
    const nextPhaseId = phaseId + 1;
    const hasNextPhase = nextPhaseId <= maxPhaseId;
    const nextPhaseLesson = hasNextPhase ? firstLessonOf(nextPhaseId) : null;
    
    let statusMsg = '';
    if (currentAttemptPassed) {
      statusMsg = canUnlock ? '✓ Passed! Certificate unlocked.' : `✓ Passed! (${passedCount}/${totalPhases} phase tests complete)`;
    } else if (everPassed) {
      statusMsg = `Score ${attempt.score}/${questions.length}, not passed this time. Your earlier pass is kept.`;
    } else {
      statusMsg = '✗ Not quite. Review the lessons and try again.';
    }
    
    let nextSteps = '';
    // Only show Start Phase CTA if either this attempt passed OR they ever passed and unlocked the next phase
    if (currentAttemptPassed || (everPassed && canUnlock)) {
      if (canUnlock) {
        nextSteps = '<div style="margin-top: 1rem;"><a href="#/certificate" class="btn btn-primary">Get Your Certificate</a></div>';
      } else if (nextPhaseLesson && everPassed) {
        nextSteps = `<div style="margin-top: 1rem;"><a href="#/learn/${nextPhaseLesson}" class="btn btn-primary">Start Phase ${nextPhaseId}</a></div>`;
      }
    }
    if (!nextSteps || !currentAttemptPassed) {
      const reviewLesson = firstLessonOf(phaseId);
      nextSteps += `<div style="margin-top: ${nextSteps ? '0.5' : '1'}rem;"><a href="#/learn/${reviewLesson}" class="btn btn-quiet">Review Phase ${phaseId} Lessons</a></div>`;
    }
    
    // A passed test may finish a stage: offer its certificate, or show what is left.
    let stageHtml = '';
    const stage = stageOfPhase(phaseId);
    if (everPassed && stage && !stage.optional) {
      stageHtml = stageStatus(stage).complete
        ? `<div class="stage-earned" data-testid="stage-earned">
            <p><strong>Stage ${stage.id} complete: ${stage.title}.</strong> You have earned its certificate.</p>
            <a href="#/certificate/stage/${stage.id}" class="btn btn-primary">Get your stage ${stage.id} certificate</a>
          </div>`
        : milestoneHtml();
    }

    html += `<div class="test-result ${everPassed ? 'pass' : 'fail'}" role="status" tabindex="-1">
      <div class="test-score">Score: ${attempt.score}/${questions.length} (${pct}%)</div>
      <div class="${currentAttemptPassed ? 'test-pass' : 'test-fail'}">${statusMsg}</div>
      ${stageHtml}
      ${nextSteps}
    </div>`;
    // Anyone who has passed this test has something to say about the phase.
    if (everPassed) html += feedbackHtml({ title: `How was phase ${phaseId}?` });
  }
  
  questions.forEach((q, idx) => {
    html += `<div class="test-question" data-qid="${idx}">
      <h4>Question ${idx + 1}</h4>
      <p>${renderMathText(q.question)}</p>
      <div class="quiz-options">`;
    
    const shuffleMap = attempt.shuffleMap[idx];
    shuffleMap.forEach(originalIdx => {
      const opt = q.options[originalIdx];
      const checked = attempt && attempt.answers && attempt.answers[idx] === originalIdx ? 'checked' : '';
      const disabled = attempt && attempt.submitted ? 'disabled' : '';
      html += `
        <label class="quiz-option">
          <input type="radio" name="q${idx}" value="${originalIdx}" ${checked} ${disabled} />
          <span>${renderMathText(opt)}</span>
        </label>`;
    });
    
    html += `</div>`;
    
    if (attempt && attempt.submitted) {
      const userAnswer = attempt.answers[idx];
      const correct = q.correct;
      if (userAnswer === correct) {
        html += `<div class="quiz-feedback correct">✓ Correct</div>`;
      } else {
        html += `<div class="quiz-feedback incorrect">✗ Incorrect. The correct answer is: ${renderMathText(q.options[correct])}</div>`;
      }
    }
    
    html += `</div>`;
  });
  
  if (!attempt || !attempt.submitted) {
    html += `<div id="test-validation-${testId}" class="test-validation-message" role="alert" aria-live="assertive" style="display: none; color: var(--error); margin: 1rem 0; font-weight: 600;"></div>`;
    html += `<button class="btn btn-primary test-submit" data-test="${testId}">Submit Test</button>`;
  } else {
    html += `<button class="btn btn-quiet test-retake" data-test="${testId}">Retake Test</button>`;
  }
  
  html += '</div></article>';
  container.innerHTML = html;
  wireFeedback(container, { where: `phase ${phaseId} test` });
  
  const submitBtn = container.querySelector('.test-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const answers = questions.map((q, idx) => {
        const selected = container.querySelector(`input[name="q${idx}"]:checked`);
        return selected ? parseInt(selected.value) : -1;
      });
      
      // Validate all questions answered
      if (answers.includes(-1)) {
        const validationMsg = container.querySelector(`#test-validation-${testId}`);
        if (validationMsg) {
          validationMsg.textContent = 'Please answer all questions before submitting.';
          validationMsg.style.display = 'block';
          validationMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }
      
      const score = answers.filter((a, idx) => a === questions[idx].correct).length;
      const passed = score >= Math.ceil(questions.length * passThreshold);
      
      const tests = store.get('phaseTests') || {};
      const previouslyPassed = tests[testId]?.passed || false;
      const points = (passed && !previouslyPassed) ? 50 : 0;
      
      tests[testId] = { 
        answers, 
        score, 
        submitted: true, 
        passed: passed || previouslyPassed, // Keep pass if previously passed
        bestScore: Math.max(score, tests[testId]?.bestScore || 0),
        timestamp: Date.now(),
        shuffleMap: attempt.shuffleMap 
      };
      store.set('phaseTests', tests);
      logEvent(passed ? 'Phase test passed' : 'Phase test missed', { phase: String(phaseId) });
      if (passed && !previouslyPassed && canUnlockCertificate()) logEvent('Certificate unlocked');
      const doneStage = stageOfPhase(phaseId);
      if (passed && !previouslyPassed && doneStage && !doneStage.optional && stageStatus(doneStage).complete) {
        logEvent('Stage certificate unlocked', { stage: String(doneStage.id) });
      }
      
      if (points > 0) {
        const data = store.data;
        data.totalPoints += points;
        store.save();
      }
      
      // Update points display immediately
      const pointsPill = document.querySelector('#pts-pill');
      if (pointsPill) {
        pointsPill.textContent = `${store.data.totalPoints} points`;
      }
      
      renderPhaseTest(container, phaseId, questions, title, description, passThreshold);
      
      // Scroll result into view and focus it (accounting for sticky switcher)
      requestAnimationFrame(() => {
        const result = container.querySelector('.test-result');
        const switcher = document.querySelector('.depth-switcher');
        
        if (result) {
          // Update switcher height CSS var
          if (switcher) {
            const height = switcher.offsetHeight;
            document.documentElement.style.setProperty('--switcher-h', `${height}px`);
            
            // Scroll result into view, then adjust for switcher height
            result.scrollIntoView({ block: 'start', behavior: 'auto' });
            const switcherHeight = switcher.getBoundingClientRect().height;
            window.scrollBy(0, -switcherHeight - 8); // 8px extra padding
            
            // Now apply smooth scroll to final position if preferred
            if (scrollBehavior() === 'smooth') {
              result.scrollIntoView({ block: 'start', behavior: 'smooth' });
              window.scrollBy({ top: -switcherHeight - 8, behavior: 'smooth' });
            }
          } else {
            result.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
          }
          
          result.focus({ preventScroll: true });
        }
      });
    });
  }
  
  const retakeBtn = container.querySelector('.test-retake');
  if (retakeBtn) {
    retakeBtn.addEventListener('click', () => {
      const tests = store.get('phaseTests') || {};
      
      // Keep pass and bestScore, only clear answers and submitted state
      if (tests[testId]) {
        tests[testId] = {
          ...tests[testId],
          answers: undefined,
          submitted: false,
          shuffleMap: questions.map((q, idx) => {
            const indices = q.options.map((_, i) => i);
            return shuffle(indices);
          })
        };
        store.set('phaseTests', tests);
      }
      
      renderPhaseTest(container, phaseId, questions, title, description, passThreshold);
      
      // Scroll to first question
      requestAnimationFrame(() => {
        const firstQuestion = container.querySelector('.test-question');
        if (firstQuestion) {
          firstQuestion.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
        }
      });
    });
  }
}
