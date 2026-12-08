import { test, expect } from '@playwright/test';

test.describe('Mobile screenshots at 390px', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('1.3 Phasor lab', async ({ page }) => {
    await page.goto('http://localhost:3000/#/learn/p01-l03');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await page.waitForTimeout(1000); // Let lab mount
    
    // Verify phasor lab is present
    const labDiv = await page.locator('#phasor-playground-lab');
    await expect(labDiv).toBeVisible();
    
    // Check for three.js canvas
    const canvas = await page.locator('#phasor-playground-lab canvas');
    await expect(canvas).toBeVisible();
    
    await page.screenshot({ path: 'screenshots-review/p01-l03-phasor-lab-390px.png', fullPage: true });
  });

  test('3.9 Bloch sphere lab', async ({ page }) => {
    await page.goto('http://localhost:3000/#/learn/p03-l09');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await page.waitForTimeout(1000); // Let lab mount
    
    // Verify Bloch lab is present
    const labDiv = await page.locator('#bloch-sphere-lab');
    await expect(labDiv).toBeVisible();
    
    // Check for three.js canvas
    const canvas = await page.locator('#bloch-sphere-lab canvas');
    await expect(canvas).toBeVisible();
    
    // Check for gate buttons
    const xButton = await page.locator('#bloch-sphere-lab button:has-text("X")');
    await expect(xButton).toBeVisible();
    
    await page.screenshot({ path: 'screenshots-review/p03-l09-bloch-lab-390px.png', fullPage: true });
  });

  test('1.2 Quiz lesson', async ({ page }) => {
    await page.goto('http://localhost:3000/#/learn/p01-l02');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await page.waitForTimeout(500);
    
    // Scroll to quiz section
    const quizSection = await page.locator('.quiz');
    await expect(quizSection).toBeVisible();
    
    // Check quiz has questions
    const quizQuestions = await page.locator('.quiz-question');
    await expect(quizQuestions.first()).toBeVisible();
    
    await page.screenshot({ path: 'screenshots-review/p01-l02-quiz-390px.png', fullPage: true });
  });
});
