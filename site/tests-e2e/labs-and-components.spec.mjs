import { test, expect } from '@playwright/test';

const MOBILE_WIDTH = 390;
const MOBILE_HEIGHT = 844;

test.describe('Labs and Components @mobile', () => {
  test.use({
    viewport: { width: MOBILE_WIDTH, height: MOBILE_HEIGHT },
  });

  test('Lesson 1.2 (quiz) renders correctly', async ({ page }) => {
    await page.goto('http://localhost:4792/quantum-from-scratch/#/learn/p01-l02');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await expect(page.locator('.lesson h1')).toContainText('Why we need √−1');
    
    // Check quiz is present
    const quizSection = page.locator('.quiz');
    await expect(quizSection).toBeVisible({ timeout: 5000 });
    
    // Check quiz has questions
    const questions = page.locator('.quiz-question');
    await expect(questions.first()).toBeVisible();
    
    // Screenshot
    await page.screenshot({ path: 'screenshots-review/p01-l02-quiz-mobile.png', fullPage: true });
  });

  test('Lesson 1.3 (phasor lab) renders correctly', async ({ page }) => {
    await page.goto('http://localhost:4792/quantum-from-scratch/#/learn/p01-l03');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await expect(page.locator('.lesson h1')).toContainText('The complex plane');
    
    // Check phasor lab is present
    const phasorLab = page.locator('#phasor-playground-lab');
    await expect(phasorLab).toBeVisible({ timeout: 5000 });
    
    // Check canvas rendered
    const canvas = page.locator('#phasor-canvas canvas');
    await expect(canvas).toBeVisible({ timeout: 3000 });
    
    // Check controls
    const angleSlider = page.locator('#phasor-angle');
    await expect(angleSlider).toBeVisible();
    
    // Interact with slider
    await angleSlider.fill('1.57'); // π/2
    
    // Wait for update
    await page.waitForTimeout(500);
    
    // Screenshot
    await page.screenshot({ path: 'screenshots-review/p01-l03-phasor-lab-mobile.png', fullPage: true });
  });

  test('Lesson 3.9 (Bloch sphere lab) renders correctly', async ({ page }) => {
    await page.goto('http://localhost:4792/quantum-from-scratch/#/learn/p03-l09');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await expect(page.locator('.lesson h1')).toContainText('The Bloch sphere');
    
    // Check Bloch lab is present
    const blochLab = page.locator('#bloch-sphere-lab');
    await expect(blochLab).toBeVisible({ timeout: 5000 });
    
    // Check canvas rendered
    const canvas = page.locator('#bloch-canvas canvas');
    await expect(canvas).toBeVisible({ timeout: 3000 });
    
    // Check gate buttons
    const xGate = page.locator('button[data-gate="X"]');
    await expect(xGate).toBeVisible();
    
    // Click X gate
    await xGate.click();
    
    // Check state updated
    const stateDisplay = page.locator('#bloch-state');
    await expect(stateDisplay).toContainText('|1⟩');
    
    // Screenshot after X gate
    await page.screenshot({ path: 'screenshots-review/p03-l09-bloch-after-x-mobile.png', fullPage: true });
    
    // Click H gate
    const hGate = page.locator('button[data-gate="H"]');
    await hGate.click();
    
    // Screenshot after H gate
    await page.screenshot({ path: 'screenshots-review/p03-l09-bloch-after-h-mobile.png', fullPage: true });
  });

  test('Video embeds render correctly', async ({ page }) => {
    await page.goto('http://localhost:4792/quantum-from-scratch/#/learn/p01-l02');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await expect(page.locator('.lesson h1')).toContainText('Why we need √−1');
    
    // Scroll to video
    await page.evaluate(() => {
      const video = document.querySelector('.video-embed');
      if (video) video.scrollIntoView();
    });
    
    // Check video iframe is present
    const videoIframe = page.locator('.video-embed iframe');
    await expect(videoIframe).toBeVisible({ timeout: 3000 });
    
    // Check it's youtube-nocookie.com
    const src = await videoIframe.getAttribute('src');
    expect(src).toContain('youtube-nocookie.com');
    
    // Check loading="lazy"
    const loading = await videoIframe.getAttribute('loading');
    expect(loading).toBe('lazy');
    
    // Screenshot
    await page.screenshot({ path: 'screenshots-review/p01-l02-video-mobile.png', fullPage: true });
  });

  test('External links open in new tab', async ({ page }) => {
    await page.goto('http://localhost:4792/quantum-from-scratch/#/learn/p00-l01');
    
    // Wait for lesson to load
    await page.waitForSelector('.lesson h1', { timeout: 10000 });
    await expect(page.locator('.lesson h1')).toContainText('What a quantum computer is');
    
    // Find an external link
    const externalLink = page.locator('a[href^="https://www.nature.com"]').first();
    await expect(externalLink).toBeVisible();
    
    // Check target="_blank"
    const target = await externalLink.getAttribute('target');
    expect(target).toBe('_blank');
    
    // Check rel="noopener"
    const rel = await externalLink.getAttribute('rel');
    expect(rel).toBe('noopener');
    
    console.log('✓ External links have target="_blank" rel="noopener"');
  });
});
