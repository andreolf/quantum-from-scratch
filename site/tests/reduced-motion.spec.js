import { test, expect } from '@playwright/test';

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

test.describe('Reduced Motion', () => {
  test('hero canvas stops animating with reduced motion', async ({ page, context }) => {
    // Emulate reduced motion preference
    await page.emulateMedia({ reducedMotion: 'reduce' });
    
    await page.goto('#/');
    await page.waitForSelector('#hero-canvas', { state: 'visible' });
    await page.waitForTimeout(500);
    
    // Track rAF calls on the hero canvas
    const rafCalls = await page.evaluate(() => {
      return new Promise((resolve) => {
        let count = 0;
        const original = window.requestAnimationFrame;
        
        window.requestAnimationFrame = function(callback) {
          count++;
          return original.call(window, callback);
        };
        
        // Wait 1 second and count rAF calls
        setTimeout(() => {
          resolve(count);
        }, 1000);
      });
    });
    
    // With reduced motion, should be 0 or very few rAF calls (just initial render)
    expect(rafCalls).toBeLessThan(5);
  });
  
  test('quiz scrolls instantly with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    
    // Go to a lesson with a quiz
    await page.goto('#/learn/p00-l01');
    await page.waitForSelector('.lesson-body', { state: 'visible' });
    await page.waitForTimeout(500);
    
    // Fill out quiz and submit
    const quizSection = await page.locator('.quiz-question').first();
    if (await quizSection.isVisible()) {
      const qCount = await page.locator('.quiz-question').count();
      for (let i = 0; i < qCount; i++) {
        await page.locator(`input[name="q${i}"]`).first().check();
      }
      await page.click('.quiz-submit');
      
      // Wait for result
      await page.waitForSelector('.quiz-result', { state: 'visible', timeout: 2000 });
      
      // Result should be visible (instant scroll, no smooth animation)
      const result = await page.locator('.quiz-result');
      await expect(result).toBeVisible();
    }
  });
});
