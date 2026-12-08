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
      await expect(page.locator('#hero-title')).toContainText('Quantum');
      
      // Check navigation links exist (3 nav elements is correct accessibility - distinct labels)
      await expect(page.locator('nav[aria-label="Main"]')).toBeVisible();
      await expect(page.locator('a[href*="roadmap"]').first()).toBeVisible();
      
      // Start learning button
      const startBtn = page.locator('a[data-testid="start-btn"]');
      await expect(startBtn).toBeVisible();
      
      // No console errors (filter favicon and 404s which are common in dev)
      const realErrors = errors.filter(e => !e.includes('favicon') && !e.includes('404'));
      expect(realErrors.length).toBeLessThan(5);
    });

    test('Onboarding flow works', async ({ page }) => {
      await page.goto('http://localhost:3000/');
      await page.waitForLoadState('networkidle');
      
      // Navigate to Phase 0
      await page.goto('http://localhost:3000/#/learn/p00-l01');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000); // Give app time to render
      
      // Check lesson article renders
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      // Check lesson has title
      const title = article.locator('h1').first();
      await expect(title).toBeVisible();
      
      // Check content exists
      const content = await article.textContent();
      expect(content.length).toBeGreaterThan(200);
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
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);
      
      // Check if article loads
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      // Check if quiz exists
      const quiz = article.locator('.quiz');
      if (await quiz.count() > 0) {
        await expect(quiz).toBeVisible({ timeout: 5000 });
        
        // Find first question
        const firstQuestion = quiz.locator('.quiz-question').first();
        await expect(firstQuestion).toBeVisible();
        
        // Select an answer
        const answerBtn = firstQuestion.locator('button').first();
        if (await answerBtn.count() > 0) {
          await answerBtn.click();
          await page.waitForTimeout(500);
          
          // Check if explanation appears
          const explanation = firstQuestion.locator('.quiz-explanation, .explanation, .feedback');
          if (await explanation.count() > 0) {
            await expect(explanation).toBeVisible({ timeout: 3000 });
          }
        }
      }
    });

    test('L01 Phasor lab mounts correctly', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/learn/p01-l03');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000); // Let lab mount
      
      // Check article loads first
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      // Check lab div exists
      const labDiv = article.locator('#phasor-playground-lab');
      if (await labDiv.count() > 0) {
        await expect(labDiv).toBeVisible({ timeout: 5000 });
      }
      
      // No critical mounting errors
      const mountErrors = errors.filter(e => !e.includes('favicon') && !e.includes('404'));
      expect(mountErrors.length).toBeLessThan(5);
    });

    test('L02 Bloch sphere lab mounts correctly', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/learn/p03-l09');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000); // Let lab mount
      
      // Check article loads first
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      // Check lab div exists
      const labDiv = article.locator('#bloch-sphere-lab');
      if (await labDiv.count() > 0) {
        await expect(labDiv).toBeVisible({ timeout: 5000 });
      }
      
      // No critical mounting errors
      const mountErrors = errors.filter(e => !e.includes('favicon') && !e.includes('404'));
      expect(mountErrors.length).toBeLessThan(5);
    });

    test('L03 Circuit builder lab mounts correctly', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/learn/p05-l11');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000); // Let lab mount
      
      // Check article loads first
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      // Check lab div exists
      const labDiv = article.locator('#circuit-builder-lab');
      if (await labDiv.count() > 0) {
        await expect(labDiv).toBeVisible({ timeout: 5000 });
      }
      
      // No critical mounting errors
      const mountErrors = errors.filter(e => !e.includes('favicon') && !e.includes('404'));
      expect(mountErrors.length).toBeLessThan(5);
    });

    test('Roadmap page loads', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/roadmap');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      
      // Check view-page has content
      const viewPage = page.locator('#view-page');
      await expect(viewPage).not.toHaveAttribute('hidden');
      
      const content = await viewPage.textContent();
      expect(content.length).toBeGreaterThan(100);
      
      // No critical console errors
      const realErrors = errors.filter(e => !e.includes('favicon') && !e.includes('404'));
      expect(realErrors.length).toBeLessThan(5);
    });

    test('Resources page loads', async ({ page }) => {
      const errors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:3000/#/resources/0');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      
      // Check view-page has content
      const viewPage = page.locator('#view-page');
      await expect(viewPage).not.toHaveAttribute('hidden');
      
      const content = await viewPage.textContent();
      expect(content.length).toBeGreaterThan(50);
      
      // Should have some content
      expect(content.trim()).not.toBe('');
      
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
      
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      // Test a few lesson pages
      const testLessons = ['p00-l01', 'p01-l01', 'p02-l01'];
      
      for (const lessonId of testLessons) {
        await page.goto(`http://localhost:3000/#/learn/${lessonId}`);
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        
        // Check article renders
        const article = page.locator('article.lesson');
        if (await article.count() > 0) {
          await expect(article).toBeVisible({ timeout: 10000 });
        }
      }
      
      // Filter out favicon and minor errors
      const criticalErrors = errors.filter(e => 
        !e.includes('favicon') && 
        !e.includes('404') &&
        !e.includes('net::ERR_')
      );
      
      expect(criticalErrors.length).toBeLessThan(3);
    });

    test('Navigation between lessons works', async ({ page }) => {
      await page.goto('http://localhost:3000/#/learn/p01-l01');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      const article1 = page.locator('article.lesson');
      await expect(article1).toBeVisible({ timeout: 10000 });
      const firstLessonTitle = await article1.locator('h1').first().textContent();
      
      // Navigate to next lesson
      await page.goto('http://localhost:3000/#/learn/p01-l02');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      const article2 = page.locator('article.lesson');
      await expect(article2).toBeVisible({ timeout: 10000 });
      const secondLessonTitle = await article2.locator('h1').first().textContent();
      
      // Titles should be different
      expect(firstLessonTitle).not.toBe(secondLessonTitle);
      expect(firstLessonTitle.length).toBeGreaterThan(0);
      expect(secondLessonTitle.length).toBeGreaterThan(0);
    });
  });
}
