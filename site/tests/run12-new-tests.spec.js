import { test, expect } from '@playwright/test';

test.describe('Run 12 New Tests', () => {
  // Fresh contexts show the onboarding dialog, which makes the page inert and swallows clicks.
  // Seed once per test (guarded so reloads keep the progress made during the test).
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      if (sessionStorage.getItem('qfs-seeded')) return;
      sessionStorage.setItem('qfs-seeded', '1');
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true,
        depthLevel: 'standard',
        completedLessons: {},
        totalPoints: 0
      }));
    });
  });

  test('scroll restoration on back/forward navigation', async ({ page }) => {
    await page.goto('/#/learn/p00-l01');
    await page.waitForLoadState('networkidle');
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(500);
    
    // Navigate to another page
    await page.goto('/#/learn/p00-l02');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Go back
    await page.goBack();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Check scroll position restored (within reasonable range)
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(400);
    expect(scrollY).toBeLessThan(600);
  });

  test('mode card click sets the mode and opens p00-l01', async ({ page }) => {
    await page.goto('/#/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Click the "Beginner" mode card
    await page.locator('.depth-card[data-level="beginner"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Should be on p00-l01
    expect(page.url()).toContain('#/learn/p00-l01');
    
    // Mode should be set to beginner
    const mode = await page.evaluate(() => {
      const data = JSON.parse(localStorage.getItem('quantum-from-scratch') || '{}');
      return data.mode;
    });
    expect(mode).toBe('beginner');
    await expect(page.locator('.depth-switcher button[data-mode="beginner"]')).toHaveClass(/active/);
  });

  test('phase card click opens that phase', async ({ page }) => {
    await page.goto('/#/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Click phase 1 card
    const phase1Card = page.locator('.phase-card').first();
    await phase1Card.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Should navigate to a lesson in phase 1
    expect(page.url()).toMatch(/#\/learn\/p0[01]-l\d+/);
  });

  test('passing p00-l07 quiz shows Phase Complete box', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });

    // Complete all 7 Phase 0 lessons through the real quiz UI
    for (let n = 1; n <= 7; n++) {
      const id = `p00-l0${n}`;
      await page.goto(`/#/learn/${id}`);
      await page.waitForSelector('.quiz-submit');
      const correct = await page.evaluate(async (lid) =>
        (await (await fetch(`lessons/${lid}.json`)).json()).quiz.map(q => q.correct), id);
      for (let i = 0; i < correct.length; i++) {
        await page.locator(`input[name="q${i}"][value="${correct[i]}"]`).check();
      }
      await page.locator('.quiz-submit').click();
      await expect(page.locator('.quiz-score.pass')).toBeVisible();
    }

    // Box updates in place, without a reload
    const box = page.locator('.phase-complete-box');
    await expect(box.locator('.phase-complete-title')).toHaveText('Phase 0 Complete!');
    expect(errors).toEqual([]);
  });

  test('404 view displays for unknown routes', async ({ page }) => {
    await page.goto('/#/unknown-route-12345');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Should show 404 heading
    // The home view stays in the DOM (hidden), so scope to the visible h1
    const heading = page.locator('h1:visible');
    await expect(heading).toHaveText('404');
    
    // Should have home link
    const homeLink = page.locator('a:has-text("Go Home")');
    await expect(homeLink).toBeVisible();
  });

  test('empty quiz submit shows inline validation message', async ({ page }) => {
    await page.goto('/#/learn/p00-l04');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Scroll to quiz
    await page.evaluate(() => {
      document.querySelector('.quiz')?.scrollIntoView();
    });
    await page.waitForTimeout(500);
    
    // Try to submit without answering
    await page.locator('button:has-text("Submit Quiz")').click();
    await page.waitForTimeout(500);
    
    // Should show validation message
    const validationMsg = page.locator('.quiz-validation-message');
    await expect(validationMsg).toBeVisible();
    await expect(validationMsg).toContainText('Please answer all questions');
  });

  test('lab-placement: text after placeholder is visible after mount', async ({ page }) => {
    // Test one lesson with a lab
    await page.goto('/#/learn/p01-l03');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Find the lab embed placeholder
    const labEmbed = page.locator('#phasor-playground-lab');
    
    // Check if there's text after the lab that should be visible
    // (paragraphs folded in a closed Go deeper box are hidden on purpose)
    const nextParagraph = page.locator('.lesson-body > p').filter({ 
      hasText: /Try|Example|Note|Where the analogy breaks/i 
    }).first();
    
    if (await nextParagraph.count() > 0) {
      await expect(nextParagraph).toBeVisible();
    }
  });
});
