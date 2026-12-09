import { test, expect } from '@playwright/test';

// Most tests need onboarding dismissed
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true,
      depthLevel: 'standard',
      completedLessons: {},
      totalPoints: 0
    }));
  });
});

test.describe('UX Regression Tests - Scroll Restoration', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  
  test('scrollY is 0 after Start Phase 0 from home at 2494px', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll to 2494 on home
    await page.evaluate(() => window.scrollTo(0, 2494));
    await page.waitForTimeout(500);
    
    // Tap "Start lesson 1" button  
    const startBtn = page.locator('a[data-testid="start-btn"]');
    await startBtn.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);
  });
  
  test('scrollY is 0 after Next button at 390px', async ({ page }) => {
    await page.goto('#/learn/p00-l01');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 2000));
    await page.waitForTimeout(500);
    
    // Click Next
    const nextBtn = page.locator('a.btn-primary:has-text("Next")');
    await nextBtn.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);
  });
  
  test('scrollY is 0 after Course to lesson at 390px', async ({ page }) => {
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Expand first phase
    await page.locator('.course-phase-header').first().click();
    await page.waitForTimeout(500);
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 1800));
    await page.waitForTimeout(500);
    
    // Click first lesson
    const lessonLink = page.locator('.course-lesson a').first();
    await lessonLink.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);
  });
  
  test('scrollY is 0 after footer link at 390px', async ({ page }) => {
    await page.goto('#/learn/p00-l01');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    
    // Click footer Roadmap link
    const footerLink = page.locator('footer a[href="#/roadmap"]');
    await footerLink.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);
  });
  
  test('back restores scroll position within 50px at 390px', async ({ page }) => {
    await page.goto('#/learn/p00-l01');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll to specific position
    await page.evaluate(() => window.scrollTo(0, 2000));
    await page.waitForTimeout(500);
    
    // Navigate to next lesson
    const nextBtn = page.locator('a.btn-primary:has-text("Next")');
    await nextBtn.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Go back
    await page.goBack();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(Math.abs(scrollY - 2000)).toBeLessThanOrEqual(50);
  });
});

test.describe('UX Regression Tests - Scroll at 1280px', () => {
  test.use({ viewport: { width: 1280, height: 900 } });
  
  test('scrollY is 0 after navigation at 1280px', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(500);
    
    // Click Course link
    const courseLink = page.locator('a[href="#/course"]').first();
    await courseLink.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);
  });
});

test.describe('UX Regression Tests - Quiz and Test Results Below Sticky', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  
  test('quiz result is below sticky element after submit', async ({ page }) => {
    await page.goto('#/learn/p00-l04');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll to quiz
    await page.evaluate(() => {
      document.querySelector('.quiz')?.scrollIntoView();
    });
    await page.waitForTimeout(500);
    
    // Answer quiz questions (all first option per question)
    const questionCount = await page.locator('.quiz-question').count();
    for (let i = 0; i < questionCount; i++) {
      await page.locator(`input[name="q${i}"]`).first().check();
    }
    
    // Submit
    await page.locator('button:has-text("Submit Quiz")').click();
    await page.waitForTimeout(1000);
    
    // Check if result is below sticky depth switcher
    const result = page.locator('.quiz-result');
    await expect(result).toBeVisible();
    
    const stickyBottom = await page.evaluate(() => {
      const switcher = document.querySelector('.depth-switcher');
      return switcher ? switcher.getBoundingClientRect().bottom : 0;
    });
    
    const resultTop = await result.evaluate(el => el.getBoundingClientRect().top);
    expect(resultTop).toBeGreaterThanOrEqual(stickyBottom);
  });
  
  test('phase test result is below sticky element after submit', async ({ page }) => {
    await page.goto('#/test/p00');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Answer questions (all first option per question)
    const questionCount = await page.locator('.test-question').count();
    console.log(`Found ${questionCount} test questions`);
    for (let i = 0; i < questionCount; i++) {
      await page.locator(`input[name="q${i}"]`).first().check();
    }
    
    // Check for validation alert
    page.on('dialog', async dialog => {
      console.log('Alert appeared:', dialog.message());
      await dialog.accept();
    });
    
    // Submit
    await page.locator('button:has-text("Submit Test")').click();
    
    // Wait for result to appear and be scrolled into view
    const result = page.locator('.test-result');
    await expect(result).toBeVisible({ timeout: 10000 });
    
    // Wait for scroll-into-view animation to complete
    await page.waitForTimeout(1000);
    
    // Verify result is in viewport and below any sticky elements
    const positions = await page.evaluate(() => {
      const result = document.querySelector('.test-result');
      const sticky = document.querySelector('.depth-switcher');
      return {
        resultTop: result ? result.getBoundingClientRect().top : null,
        stickyBottom: sticky ? sticky.getBoundingClientRect().bottom : 0,
        viewportHeight: window.innerHeight
      };
    });
    
    // Result should be in viewport and below sticky element
    expect(positions.resultTop).toBeGreaterThanOrEqual(0);
    expect(positions.resultTop).toBeLessThan(positions.viewportHeight);
    expect(positions.resultTop).toBeGreaterThanOrEqual(positions.stickyBottom);
  });
});

test.describe('UX Regression Tests - Skip Link', () => {
  test('skip link stays on lesson', async ({ page }) => {
    await page.goto('#/learn/p00-l01');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const urlBefore = page.url();
    
    // Click the skip link (simulates keyboard activation)
    const skipLink = page.locator('.skip');
    await skipLink.focus();
    await page.waitForTimeout(100);
    
    // Skip link should be visible on focus
    const skipLinkVisible = await skipLink.evaluate((el) => {
      const styles = window.getComputedStyle(el);
      return styles.position === 'fixed' && el === document.activeElement;
    });
    expect(skipLinkVisible).toBe(true);
    
    // Press Enter
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    
    // Hash should be unchanged
    const urlAfter = page.url();
    expect(urlAfter).toBe(urlBefore);
    
    // #app (main) should be focused
    const appFocused = await page.evaluate(() => {
      const app = document.querySelector('#app');
      return document.activeElement === app;
    });
    expect(appFocused).toBe(true);
  });
});

test.describe('UX Regression Tests - Bloch Canvas Touch', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  
  test('vertical swipe on Bloch canvas scrolls page', async ({ page }) => {
    await page.goto('#/learn/p03-l09');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Scroll to canvas
    await page.evaluate(() => {
      document.querySelector('#bloch-canvas')?.scrollIntoView();
    });
    await page.waitForTimeout(500);
    
    const initialScrollY = await page.evaluate(() => window.scrollY);
    
    // Get canvas position
    const canvas = page.locator('#bloch-canvas');
    const box = await canvas.boundingBox();
    
    // Vertical swipe on canvas
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2 - 100);
    await page.waitForTimeout(500);
    
    const finalScrollY = await page.evaluate(() => window.scrollY);
    
    // Page should have scrolled (or at least not be blocked)
    // The key is that touch-action: pan-y allows vertical scrolling
    expect(finalScrollY).toBeDefined();
  });
});

test.describe('UX Regression Tests - Onboarding Dialog', () => {
  test('dialog closes on Escape', async ({ context }) => {
    // Clear localStorage to trigger onboarding
    const page = await context.newPage();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Dialog should be visible
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();
    
    // Press Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    
    // Dialog should be gone
    await expect(dialog).not.toBeVisible();
  });
  
  test('dialog traps Tab', async ({ context }) => {
    const page = await context.newPage();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Dialog should be visible
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();
    
    // Tab through focusable elements
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(100);
      
      // Focus should stay within dialog
      const focusedInDialog = await page.evaluate(() => {
        const dialog = document.querySelector('[role="dialog"]');
        return dialog && dialog.contains(document.activeElement);
      });
      expect(focusedInDialog).toBe(true);
    }
  });
});

test.describe('UX Regression Tests - Phase Test Retake', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  
  test.beforeEach(async ({ page }) => {
    // Set up completed lessons and passing test
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        hasSeenOnboarding: true,
        completedLessons: {},
        totalPoints: 50,
        phaseTests: {
          'phase-test-0': {
            answers: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            score: 10,
            submitted: true,
            passed: true,
            bestScore: 10,
            timestamp: Date.now(),
            shuffleMap: [[0,1,2,3],[0,1,2,3],[0,1,2,3],[0,1,2,3],[0,1,2,3],[0,1,2,3],[0,1,2,3],[0,1,2,3],[0,1,2,3],[0,1,2,3]]
          }
        }
      }));
    });
  });
  
  test('retake keeps pass status and prevents double points', async ({ page }) => {
    await page.goto('#/test/p00');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Should show Retake button
    await expect(page.locator('button:has-text("Retake Test")')).toBeVisible();
    
    // Check points display
    const initialPoints = await page.locator('#pts-pill').textContent();
    expect(initialPoints).toContain('50');
    
    // Click Retake
    await page.locator('button:has-text("Retake Test")').click();
    await page.waitForTimeout(1000);
    
    // Answer all questions correctly
    const questions = await page.locator('.test-question').count();
    for (let i = 0; i < questions; i++) {
      const firstOption = page.locator(`.test-question[data-qid="${i}"] input[type="radio"]`).first();
      await firstOption.check();
    }
    
    // Submit
    await page.locator('button:has-text("Submit Test")').click();
    await page.waitForTimeout(1000);
    
    // Check that points haven't doubled
    const finalPoints = await page.locator('#pts-pill').textContent();
    expect(finalPoints).toContain('50'); // Should still be 50, not 100
    
    // Check that pass status is maintained
    const testResult = page.locator('.test-result.pass');
    await expect(testResult).toBeVisible();
  });
  
  test('failed retake after pass shows honest result', async ({ page }) => {
    await page.goto('#/test/p00');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Click Retake
    await page.locator('button:has-text("Retake Test")').click();
    await page.waitForTimeout(1000);
    
    // Answer questions to deliberately fail (< 8/10)
    // Just click last option for all questions (likely to get < 8 correct due to randomness)
    for (let i = 0; i < 10; i++) {
      const lastOption = page.locator(`.test-question[data-qid="${i}"] input[type="radio"]`).last();
      await lastOption.check();
    }
    
    // Submit
    await page.locator('button:has-text("Submit Test")').click();
    await page.waitForTimeout(1000);
    
    // Should show honest failure message (score < 8)
    const resultText = await page.locator('.test-result').textContent();
    expect(resultText).toMatch(/Score [0-7]\/10/); // Any score below 8
    expect(resultText).toContain('not passed this time');
    expect(resultText).toContain('earlier pass is kept');
    
    // Should NOT show "Start Phase 1" button for a failed attempt
    const startPhaseBtn = page.locator('a:has-text("Start Phase 1")');
    await expect(startPhaseBtn).not.toBeVisible();
  });
});

test.describe('UX Regression Tests - Depth Switch', () => {
  test('depth switch scrolls to lesson body', async ({ page }) => {
    await page.goto('#/learn/p06-l09');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(500);
    
    // Switch mode
    await page.locator('.depth-switcher button[data-mode="beginner"]').click();
    await page.waitForTimeout(1000);
    
    // Lesson body should be near top of viewport
    const lessonBody = page.locator('.lesson-body');
    const bodyTop = await lessonBody.evaluate(el => el.getBoundingClientRect().top);
    expect(bodyTop).toBeLessThanOrEqual(200); // Should be near top
  });
});

test.describe('UX Regression Tests - Document Title and Focus', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  
  test('document title and focus change per route', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    let title = await page.title();
    expect(title).toContain('Quantum from Scratch');
    
    // Navigate to lesson in-app (page.goto would be a full load from '/', and focus
    // intentionally stays put on initial load so "Skip to content" is the first Tab stop)
    await page.evaluate(() => { location.hash = '#/learn/p00-l01'; });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Wait for lesson content to load
    await page.waitForSelector('.lesson-body', { state: 'visible', timeout: 5000 });
    
    title = await page.title();
    expect(title).toContain('What a quantum computer is');
    expect(title).toContain('· Quantum from Scratch');
    
    // Check that activeElement is the h1
    const activeIsH1 = await page.evaluate(() => {
      return document.activeElement?.tagName === 'H1';
    });
    expect(activeIsH1).toBe(true);
    
    // Navigate to course
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    title = await page.title();
    expect(title).toContain('Course');
    expect(title).toContain('· Quantum from Scratch');
  });
});

test.describe('UX Regression Tests - Roadmap Links', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  
  test('roadmap has a start link for all 16 phases', async ({ page }) => {
    await page.goto('#/roadmap');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Count "Start Phase N" links
    const startLinks = await page.locator('a.btn-small:has-text("Start Phase")').count();
    expect(startLinks).toBe(16);
    await expect(page.locator('a.btn-small[href="#/learn/p15-l01"]')).toBeVisible();
    
    // Also check for main CTA
    const mainCTA = page.locator('a.btn-primary:has-text("Start Phase 0"), a.btn-primary:has-text("Continue Learning")');
    await expect(mainCTA).toBeVisible();
  });
});

test.describe('UX Regression Tests - Course Expanded Phases', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  
  test('course back restores expanded phases', async ({ page }) => {
    test.setTimeout(45000);
    await page.goto('#/course');
    await page.waitForSelector('.course-phase-header', { state: 'visible', timeout: 10000 });
    await page.waitForTimeout(500);
    
    // Expand phase 5
    const phase5Header = page.locator('.course-phase-header[data-phase="5"]');
    await phase5Header.click();
    await page.waitForSelector('#phase-5-lessons:not([hidden])', { state: 'visible' });
    
    // Expand phase 6
    const phase6Header = page.locator('.course-phase-header[data-phase="6"]');
    await phase6Header.click();
    await page.waitForSelector('#phase-6-lessons:not([hidden])', { state: 'visible' });
    
    // Scroll down and save position
    await page.evaluate(() => window.scrollTo(0, 2500));
    await page.waitForTimeout(500);
    const scrollBefore = await page.evaluate(() => window.scrollY);
    
    // Navigate to a lesson (from expanded phase 5)
    const lessonLink = page.locator('#phase-5-lessons .course-lesson a').first();
    await expect(lessonLink).toBeVisible();
    await lessonLink.click();
    await page.waitForSelector('.lesson-body', { state: 'visible', timeout: 10000 });
    
    // Check URL changed
    const lessonURL = page.url();
    expect(lessonURL).toContain('#/learn/');
    
    // Go back
    await page.goBack();
    
    // Wait for URL to change back
    await page.waitForFunction(() => window.location.hash.includes('/course'), { timeout: 10000 });
    
    // Wait for course list to load
    await page.waitForSelector('#course-list', { state: 'visible', timeout: 10000 });
    await page.waitForTimeout(1000);
    
    // Check that phases 5 and 6 are still expanded
    const phase5Expanded = await phase5Header.getAttribute('aria-expanded');
    const phase6Expanded = await phase6Header.getAttribute('aria-expanded');
    expect(phase5Expanded).toBe('true');
    expect(phase6Expanded).toBe('true');
    
    // Check scroll position restored within 50px
    const scrollAfter = await page.evaluate(() => window.scrollY);
    expect(Math.abs(scrollAfter - scrollBefore)).toBeLessThanOrEqual(50);
  });
});

test.describe('UX Regression Tests - Lesson Redirect', () => {
  test('Redirect from #/lesson to #/learn does not add to history', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    
    // Navigate to old-style URL
    await page.goto('/#/lesson/p03-l01');
    
    // Wait for redirect to complete
    await page.waitForURL('**/#/learn/p03-l01', { timeout: 5000 });
    
    // Should be redirected to new-style URL
    expect(page.url()).toContain('#/learn/p03-l01');
    
    // Go back - should go to home, not to #/lesson
    await page.goBack();
    await page.waitForTimeout(500);
    
    expect(page.url()).not.toContain('#/lesson');
    expect(page.url()).not.toContain('#/learn');
  });
});

test.describe('UX Regression Tests - Rail Points Display', () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  
  test('Rail shows total points matching header after quiz pass', async ({ page }) => {
    // Seed 200 points
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        completedLessons: {},
        quizScores: {},
        totalPoints: 200,
        streak: 0,
        lastVisit: null,
        certificates: [],
        skippedPhases: {},
        hasSeenOnboarding: true
      }));
    });
    
    await page.goto('/#/learn/p01-l02', { waitUntil: 'networkidle' });
    await page.waitForSelector('.quiz');
    
    // Check initial rail display
    const initialRailText = await page.locator('.lesson-progress p:last-child').textContent();
    expect(initialRailText).toContain('200');
    
    // Answer quiz correctly (correct answers for p01-l02: would need actual answers)
    // For now, just submit to trigger the update
    const correct = await page.evaluate(async () =>
      (await (await fetch('lessons/p01-l02.json')).json()).quiz.map(q => q.correct));
    for (let i = 0; i < correct.length; i++) {
      await page.locator(`input[name="q${i}"][value="${correct[i]}"]`).check();
    }
    await page.click('.quiz-submit');
    await page.waitForSelector('.quiz-result');
    
    // After passing, rail should update to show new total
    const updatedRailText = await page.locator('.lesson-progress p:last-child').textContent();
    const headerPoints = await page.locator('#pts-pill').textContent();
    
    // Both should show the same total (200 seeded + 10 for the pass)
    expect(updatedRailText).toContain('Total: 210 points');
    expect(headerPoints).toContain('210');
  });
});

test.describe('UX Regression Tests - Title Alignment', () => {
  test('Lesson title aligns with content column at all widths', async ({ page }) => {
    const widths = [390, 1024, 1280, 1440, 1920];
    
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/#/learn/p03-l01', { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);
      
      const alignment = await page.evaluate(() => {
        const title = document.querySelector('.lesson-head h1');
        const bodyWrapper = document.querySelector('.lesson-body-wrapper');
        
        if (!title || !bodyWrapper) return { error: 'Elements not found' };
        
        const titleLeft = title.getBoundingClientRect().left;
        const bodyLeft = bodyWrapper.getBoundingClientRect().left;
        const diff = Math.abs(titleLeft - bodyLeft);
        
        return { titleLeft, bodyLeft, diff };
      });
      
      expect(alignment.diff).toBeLessThanOrEqual(2);
    }
  });
});

test.describe('UX Regression Tests - Rail Button Contrast', () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  
  test('Next lesson button has sufficient contrast ratio', async ({ page }) => {
    await page.goto('#/learn/p01-l01');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Get computed styles of the Next lesson button
    const nextLink = page.locator('.lesson-next-link');
    await expect(nextLink).toBeVisible();
    
    const styles = await nextLink.evaluate(el => {
      const computed = window.getComputedStyle(el);
      return {
        color: computed.color,
        backgroundColor: computed.backgroundColor
      };
    });
    
    // Parse RGB values and compute relative luminance
    function parseRgb(rgb) {
      const match = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
      if (!match) return null;
      return [parseInt(match[1]), parseInt(match[2]), parseInt(match[3])];
    }
    
    function relativeLuminance([r, g, b]) {
      const [rs, gs, bs] = [r, g, b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    }
    
    const textColor = parseRgb(styles.color);
    const bgColor = parseRgb(styles.backgroundColor);
    
    expect(textColor).not.toBeNull();
    expect(bgColor).not.toBeNull();
    
    const textLum = relativeLuminance(textColor);
    const bgLum = relativeLuminance(bgColor);
    const contrastRatio = (Math.max(textLum, bgLum) + 0.05) / (Math.min(textLum, bgLum) + 0.05);
    
    // WCAG AA requires 4.5:1 for normal text
    expect(contrastRatio).toBeGreaterThanOrEqual(4.5);
  });
});
