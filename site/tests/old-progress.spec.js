import { test, expect } from '@playwright/test';

test.describe('Old/Partial Progress Compatibility', () => {
  test('roadmap renders with empty object', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', '{}');
    });
    
    await page.goto('#/roadmap');
    await page.waitForSelector('.roadmap-page', { state: 'visible' });
    await expect(page.locator('.roadmap-page')).toContainText('Roadmap');
    await expect(page.locator('.roadmap-page')).toContainText('Phase 0');
  });
  
  test('progress renders with empty object', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', '{}');
    });
    
    await page.goto('#/progress');
    await page.waitForSelector('.progress-stats', { state: 'visible' });
    await expect(page.locator('.page-wrap')).toContainText('Your Progress');
  });
  
  test('certificate renders with empty object', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', '{}');
    });
    
    await page.goto('#/certificate');
    await page.waitForSelector('.page-wrap', { state: 'visible' });
    await expect(page.locator('.page-wrap')).toContainText(/Certificate/i);
  });
  
  test('roadmap renders with old-shape object', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        totalPoints: 100,
        streak: 1
      }));
    });
    
    await page.goto('#/roadmap');
    await page.waitForSelector('.roadmap-page', { state: 'visible' });
    await expect(page.locator('.roadmap-page')).toContainText('Roadmap');
    await expect(page.locator('.roadmap-page')).toContainText('Phase 0');
  });
  
  test('progress renders with old-shape object', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        totalPoints: 100
      }));
    });
    
    await page.goto('#/progress');
    await page.waitForSelector('.progress-stats', { state: 'visible' });
    await expect(page.locator('.page-wrap')).toContainText('Your Progress');
  });
  
  test('certificate renders with old-shape object', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        totalPoints: 100
      }));
    });
    
    await page.goto('#/certificate');
    await page.waitForSelector('.page-wrap', { state: 'visible' });
    await expect(page.locator('.page-wrap')).toContainText(/Certificate/i);
  });
});
