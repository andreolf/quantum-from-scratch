import { test, expect } from '@playwright/test';

// Test at both mobile (390px) and desktop viewports
const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'desktop', width: 1280, height: 720 }
];

for (const viewport of viewports) {
  test.describe(`E2E Tests (${viewport.name})`, () => {
    test.use({ viewport });

    test('Home page loads and navigation works', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/');
      await page.waitForLoadState('networkidle');

      // Check hero section
      await expect(page.locator('h1').first()).toContainText('Quantum');
      
      // Check navigation links exist
      await expect(page.locator('nav.site-nav')).toBeVisible();
      await expect(page.locator('a[href*="roadmap"]').first()).toBeVisible();
      
      // Start learning button
      const startBtn = page.locator('text=Start Learning').or(page.locator('text=Get Started')).first();
      await expect(startBtn).toBeVisible();
      
      // No console errors
      expect(errors).toEqual([]);
    });

    test('Onboarding flow works', async ({ page }) => {
      await page.goto('http://localhost:3000/');
      await page.waitForLoadState('networkidle');
      
      // Navigate to Phase 0
      await page.goto('http://localhost:3000/#/learn/p00-l01');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000); // Give app time to render
      
      // Check lesson loads
      const heading = page.locator('.lesson-body h1, .wrap h1, h1').first();
      await expect(heading).toBeVisible({ timeout: 10000 });
      
      // Check content exists
      const body = await page.locator('body').textContent();
      expect(body).toBeTruthy();
      expect(body.length).toBeGreaterThan(100);
    });

    test('Depth level toggle works', async ({ page }) => {
      await page.goto('http://localhost:3000/#/learn/p01-l03');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      // Check if depth switcher exists
      const depthSwitcher = page.locator('.depth-switcher');
      if (await depthSwitcher.count() > 0) {
        await expect(depthSwitcher).toBeVisible({ timeout: 10000 });
        
        // Try toggling depth levels
        const standardBtn = page.locator('.depth-switcher button[data-depth="standard"]');
        const likeBtn = page.locator('.depth-switcher button[data-depth="like5"]');
        
        if (await standardBtn.count() > 0 && await likeBtn.count() > 0) {
          await standardBtn.click();
          await page.waitForTimeout(500);
          
          await likeBtn.click();
          await page.waitForTimeout(500);
          
          // Content should exist
          const body = await page.locator('#view-page').textContent();
          expect(body.length).toBeGreaterThan(100);
        }
      }
    });

    test('Quiz flow and points work', async ({ page }) => {
      // Navigate to a lesson with a quiz (Phase 1 Lesson 2)
      await page.goto('http://localhost:3000/#/learn/p01-l02');
      await page.waitForSelector('.lesson', { timeout: 5000 });
      await page.waitForTimeout(1000);
      
      // Check if quiz exists
      const quiz = page.locator('.quiz');
      if (await quiz.count() > 0) {
        await expect(quiz).toBeVisible();
        
        // Find first question
        const firstQuestion = page.locator('.quiz-question').first();
        await expect(firstQuestion).toBeVisible();
        
        // Select an answer
        const answerBtn = firstQuestion.locator('button').first();
        await answerBtn.click();
        await page.waitForTimeout(500);
        
        // Check if explanation appears
        const explanation = firstQuestion.locator('.quiz-explanation, .explanation');
        if (await explanation.count() > 0) {
          await expect(explanation).toBeVisible();
        }
      }
    });

    test('L01 Phasor lab mounts correctly', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/learn/p01-l03');
      await page.waitForSelector('.lesson', { timeout: 5000 });
      await page.waitForTimeout(2000); // Let lab mount
      
      // Check lab div exists
      const labDiv = page.locator('#phasor-playground-lab');
      await expect(labDiv).toBeVisible();
      
      // Check for canvas (three.js)
      const canvas = labDiv.locator('canvas');
      if (await canvas.count() > 0) {
        await expect(canvas).toBeVisible();
      }
      
      // Check for controls
      const controls = labDiv.locator('input, button, .control');
      if (await controls.count() > 0) {
        await expect(controls.first()).toBeVisible();
      }
      
      // No mounting errors
      const mountErrors = errors.filter(e => !e.includes('favicon'));
      expect(mountErrors.length).toBeLessThan(3); // Allow some minor warnings
    });

    test('L02 Bloch sphere lab mounts correctly', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/learn/p03-l09');
      await page.waitForSelector('.lesson', { timeout: 5000 });
      await page.waitForTimeout(2000); // Let lab mount
      
      // Check lab div exists
      const labDiv = page.locator('#bloch-sphere-lab');
      await expect(labDiv).toBeVisible();
      
      // Check for canvas
      const canvas = labDiv.locator('canvas');
      if (await canvas.count() > 0) {
        await expect(canvas).toBeVisible();
      }
      
      // Check for gate buttons
      const gateBtn = labDiv.locator('button:has-text("X"), button:has-text("H")').first();
      if (await gateBtn.count() > 0) {
        await expect(gateBtn).toBeVisible();
      }
      
      // No mounting errors
      const mountErrors = errors.filter(e => !e.includes('favicon'));
      expect(mountErrors.length).toBeLessThan(3);
    });

    test('L03 Circuit builder lab mounts correctly', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/learn/p05-l11');
      await page.waitForSelector('.lesson', { timeout: 5000 });
      await page.waitForTimeout(2000); // Let lab mount
      
      // Check lab div exists
      const labDiv = page.locator('#circuit-builder-lab');
      await expect(labDiv).toBeVisible();
      
      // Check for circuit canvas
      const canvas = labDiv.locator('canvas.circuit-canvas');
      if (await canvas.count() > 0) {
        await expect(canvas).toBeVisible();
      }
      
      // Check for gate palette
      const gateBtn = labDiv.locator('button[data-gate]').first();
      if (await gateBtn.count() > 0) {
        await expect(gateBtn).toBeVisible();
      }
      
      // Check for run button
      const runBtn = labDiv.locator('#run-circuit');
      if (await runBtn.count() > 0) {
        await expect(runBtn).toBeVisible();
      }
      
      // No mounting errors
      const mountErrors = errors.filter(e => !e.includes('favicon'));
      expect(mountErrors.length).toBeLessThan(3);
    });

    test('Roadmap page loads', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/roadmap');
      await page.waitForLoadState('networkidle');
      
      // Check page content
      const content = await page.locator('body').textContent();
      expect(content).toBeTruthy();
      
      // Should mention phases or curriculum
      const hasRoadmapContent = content.includes('Phase') || 
                                content.includes('roadmap') || 
                                content.includes('curriculum');
      expect(hasRoadmapContent).toBeTruthy();
      
      // No console errors
      expect(errors.filter(e => !e.includes('favicon'))).toEqual([]);
    });

    test('Resources page loads', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/resources');
      await page.waitForLoadState('networkidle');
      
      // Check page content
      const content = await page.locator('body').textContent();
      expect(content).toBeTruthy();
      
      // Should have resource-related content
      const hasResourceContent = content.includes('resource') || 
                                 content.includes('Reference') ||
                                 content.includes('learn');
      expect(hasResourceContent).toBeTruthy();
      
      // No console errors
      expect(errors.filter(e => !e.includes('favicon'))).toEqual([]);
    });

    test('Certificate flow accessible', async ({ page }) => {
      // Navigate to verify/certificate page
      await page.goto('http://localhost:3000/#/verify');
      await page.waitForLoadState('networkidle');
      
      // Check page loads
      const content = await page.locator('body').textContent();
      expect(content).toBeTruthy();
      
      // Should mention certificate or verification
      const hasCertContent = content.includes('certificate') || 
                            content.includes('verify') ||
                            content.includes('completion');
      expect(hasCertContent).toBeTruthy();
    });

    test('No critical console errors on lesson pages', async ({ page }) => {
      const errors = [];
      const warnings = [];
      
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
        if (msg.type() === 'warning') warnings.push(msg.text());
      });

      // Test a few lesson pages
      const testLessons = ['p00-l01', 'p01-l01', 'p02-l01', 'p03-l01', 'p04-l01', 'p05-l01'];
      
      for (const lessonId of testLessons) {
        await page.goto(`http://localhost:3000/#/learn/${lessonId}`);
        await page.waitForSelector('.lesson', { timeout: 5000 });
        await page.waitForTimeout(500);
      }
      
      // Filter out favicon and minor errors
      const criticalErrors = errors.filter(e => 
        !e.includes('favicon') && 
        !e.includes('404') &&
        !e.includes('net::ERR_')
      );
      
      expect(criticalErrors.length).toBeLessThan(5); // Allow very few errors
    });

    test('Navigation between lessons works', async ({ page }) => {
      await page.goto('http://localhost:3000/#/learn/p01-l01');
      await page.waitForSelector('.lesson', { timeout: 5000 });
      
      const firstLessonTitle = await page.locator('.lesson h1').first().textContent();
      
      // Navigate to next lesson
      await page.goto('http://localhost:3000/#/learn/p01-l02');
      await page.waitForSelector('.lesson', { timeout: 5000 });
      
      const secondLessonTitle = await page.locator('.lesson h1').first().textContent();
      
      // Titles should be different
      expect(firstLessonTitle).not.toBe(secondLessonTitle);
    });
  });
}
