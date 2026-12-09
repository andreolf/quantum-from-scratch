// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Skip Gates', () => {
  test.beforeEach(async ({ page }) => {
    // Set context for all tests
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        completedLessons: {},
        quizScores: {},
        totalPoints: 0,
        streak: 0,
        lastVisit: null,
        certificates: [],
        skippedPhases: {},
        hasSeenOnboarding: true
      }));
    });
  });

  test('p01-l01 self-check: shows skip gate at 6/8 (75%)', async ({ page }) => {
    await page.goto('/#/learn/p01-l01', { waitUntil: 'networkidle' });
    await page.waitForSelector('.quiz');
    
    // Correct answers for p01-l01: 1,0,0,0,1,1,1,1
    // Select 6 correct: 1,0,0,0,1,1,?,? - answer exactly 6/8
    const correctAnswers = [1, 0, 0, 0, 1, 1, 1, 1];
    for (let i = 0; i < 6; i++) {
      await page.locator(`input[name="q${i}"][value="${correctAnswers[i]}"]`).check();
    }
    // Answer last 2 incorrectly to get exactly 6/8
    await page.locator(`input[name="q6"][value="0"]`).check(); // wrong
    await page.locator(`input[name="q7"][value="0"]`).check(); // wrong
    
    await page.click('.quiz-submit');
    await page.waitForSelector('.quiz-result');
    
    // Should show skip gate (6/8 = 75%)
    await expect(page.locator('.skip-gate')).toBeVisible();
    await expect(page.locator('.skip-phase-btn')).toBeVisible();
  });

  test('p01-l01 self-check: no skip gate at 5/8 (62.5%)', async ({ page }) => {
    await page.goto('/#/learn/p01-l01', { waitUntil: 'networkidle' });
    await page.waitForSelector('.quiz');
    
    // Correct answers: 1,0,0,0,1,1,1,1
    // Select 5 correct: 1,0,0,0,1,0,0,0
    const answers = [1, 0, 0, 0, 1, 0, 0, 0];
    for (let i = 0; i < 8; i++) {
      await page.locator(`input[name="q${i}"][value="${answers[i]}"]`).check();
    }
    
    await page.click('.quiz-submit');
    await page.waitForSelector('.quiz-result');
    
    // Should NOT show skip gate (5/8 = 62.5% < 75%)
    await expect(page.locator('.skip-gate')).not.toBeVisible();
  });

  test('skip button navigates to next phase', async ({ page }) => {
    // Set up a passed quiz attempt before first page load
    await page.addInitScript(() => {
      const quizAttempts = {
        'quiz-p01-l01': {
          answers: [1, 1, 1, 1, 1, 1, 0, 0],
          score: 6,
          submitted: true,
          passed: true,
          pointsEarned: 10,
          shuffledIndices: [[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2]],
          timestamp: Date.now()
        }
      };
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        completedLessons: {},
        quizScores: {},
        totalPoints: 0,
        streak: 0,
        lastVisit: null,
        certificates: [],
        skippedPhases: {},
        hasSeenOnboarding: true,
        quizAttempts
      }));
    });
    
    await page.goto('/#/learn/p01-l01', { waitUntil: 'networkidle' });
    await page.waitForSelector('.skip-gate', { timeout: 10000 });
    
    // Click skip button (force: true because it may be under sticky header)
    await page.click('.skip-phase-btn', { force: true });
    
    // Should navigate to the first theory lesson of Phase 2
    await page.waitForURL('**/#/learn/p02-l02');
    expect(page.url()).toContain('#/learn/p02-l02');
  });

  test('skipped phase shows in course view', async ({ page }) => {
    // Set up skipped phase before first page load
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        completedLessons: {},
        quizScores: {},
        totalPoints: 0,
        streak: 0,
        lastVisit: null,
        certificates: [],
        hasSeenOnboarding: true,
        skippedPhases: {
          '1': {
            skippedAt: Date.now(),
            selfCheckLesson: 'p01-l01'
          }
        }
      }));
    });
    
    await page.goto('/#/course', { waitUntil: 'networkidle' });
    
    // Expand Phase 1
    await page.click('.course-phase-header[data-phase="1"]');
    
    // Should show skipped status
    await expect(page.locator('.phase-skipped')).toBeVisible();
    await expect(page.locator('.phase-skipped')).toContainText('Skipped (test-out passed)');
  });

  test('skipped phase shows in roadmap', async ({ page }) => {
    // Set up skipped phases before first page load
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        completedLessons: {},
        quizScores: {},
        totalPoints: 0,
        streak: 0,
        lastVisit: null,
        certificates: [],
        hasSeenOnboarding: true,
        skippedPhases: {
          '1': { skippedAt: Date.now(), selfCheckLesson: 'p01-l01' },
          '2': { skippedAt: Date.now(), selfCheckLesson: 'p02-l01' }
        }
      }));
    });
    
    await page.goto('/#/roadmap', { waitUntil: 'networkidle' });
    
    // Should show skip badges for phases 1 and 2
    const skipBadges = page.locator('.skip-badge');
    await expect(skipBadges).toHaveCount(2);
    
    const phase1Skipped = page.locator('.roadmap-phase.phase-skipped').nth(0);
    await expect(phase1Skipped).toBeVisible();
  });

  test('p02-l01 self-check: shows skip gate at 7/10 (70%)', async ({ page }) => {
    await page.goto('/#/learn/p02-l01', { waitUntil: 'networkidle' });
    await page.waitForSelector('.quiz');
    
    // Correct answers for p02-l01: 0,0,1,1,0,0,1,1,1,0
    // Answer exactly 7/10 correctly
    const correctAnswers = [0, 0, 1, 1, 0, 0, 1, 1, 1, 0];
    for (let i = 0; i < 7; i++) {
      await page.locator(`input[name="q${i}"][value="${correctAnswers[i]}"]`).check();
    }
    // Last 3: get 3 wrong to have exactly 7/10
    await page.locator(`input[name="q7"][value="0"]`).check(); // wrong
    await page.locator(`input[name="q8"][value="0"]`).check(); // wrong  
    await page.locator(`input[name="q9"][value="1"]`).check(); // wrong
    
    await page.click('.quiz-submit');
    await page.waitForSelector('.quiz-result');
    
    // Should show skip gate (7/10 = 70%)
    await expect(page.locator('.skip-gate')).toBeVisible();
    await expect(page.locator('.skip-phase-btn')).toBeVisible();
  });

  test('p02-l01 self-check: no skip gate at 6/10 (60%)', async ({ page }) => {
    await page.goto('/#/learn/p02-l01', { waitUntil: 'networkidle' });
    await page.waitForSelector('.quiz');
    
    // Correct answers: 0,0,1,1,0,0,1,1,1,0
    // Select 6 correct: 0,0,1,1,0,1,0,0,0,0 (Q5 wrong, Q6-Q8 wrong)
    const answers = [0, 0, 1, 1, 0, 1, 0, 0, 0, 0];
    for (let i = 0; i < 10; i++) {
      await page.locator(`input[name="q${i}"][value="${answers[i]}"]`).check();
    }
    
    await page.click('.quiz-submit');
    await page.waitForSelector('.quiz-result');
    
    // Should NOT show skip gate (6/10 = 60% < 70%)
    await expect(page.locator('.skip-gate')).not.toBeVisible();
  });

  test('onboarding depth selection applies to current lesson immediately', async ({ page }) => {
    // Clear onboarding flag to trigger modal
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        completedLessons: {},
        quizScores: {},
        totalPoints: 0,
        streak: 0,
        lastVisit: null,
        certificates: [],
        skippedPhases: {},
        hasSeenOnboarding: false
      }));
    });
    
    await page.goto('/#/learn/p03-l01', { waitUntil: 'networkidle' });
    
    // Onboarding modal should appear
    await expect(page.locator('.onboarding-overlay')).toBeVisible();
    
    // Select "Beginner"
    await page.locator('.onboarding-opt[data-level="beginner"]').click();
    
    // Modal should close
    await expect(page.locator('.onboarding-overlay')).not.toBeVisible();
    
    // Mode switch should show "Beginner" as active
    await expect(page.locator('.depth-switcher button[data-mode="beginner"]')).toHaveClass(/active/);
    await expect(page.locator('.lesson-body details.go-deeper')).toHaveCount(0);
    
    // Content should be the Beginner version
    await expect(page.locator('.lesson-body')).toBeVisible();
  });

  test('skip gate shows correct next phase links', async ({ page }) => {
    // Set up passed quiz before first page load
    await page.addInitScript(() => {
      const quizAttempts = {
        'quiz-p01-l01': {
          answers: [1, 1, 1, 1, 1, 1, 0, 0],
          score: 6,
          submitted: true,
          passed: true,
          pointsEarned: 10,
          shuffledIndices: [[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2]],
          timestamp: Date.now()
        }
      };
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        completedLessons: {},
        quizScores: {},
        totalPoints: 0,
        streak: 0,
        lastVisit: null,
        certificates: [],
        skippedPhases: {},
        hasSeenOnboarding: true,
        quizAttempts
      }));
    });
    
    // Test p01-l01 -> Phase 2
    await page.goto('/#/learn/p01-l01', { waitUntil: 'networkidle' });
    
    // Check skip gate appears and links to Phase 2
    const skipBtn = page.locator('.skip-phase-btn');
    await expect(skipBtn).toBeVisible();
    await expect(skipBtn).toContainText('Phase 2');
    
    expect(await skipBtn.getAttribute('data-next')).toBe('p02-l02');
    expect(await skipBtn.getAttribute('data-phase')).toBe('1');
  });
});
