import { test, expect } from '@playwright/test';

test.describe('Mobile overflow at 360px', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  
  test('No horizontal scroll on home page', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(360);
  });
  
  test('No horizontal scroll on lesson page', async ({ page }) => {
    await page.goto('/#/learn/p01-l01');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(360);
  });
  
  test('No horizontal scroll on roadmap page', async ({ page }) => {
    await page.goto('/#/roadmap');
    await page.waitForLoadState('networkidle');
    
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(360);
  });
  
  test('No horizontal scroll on lesson with lab (L01)', async ({ page }) => {
    await page.goto('/#/learn/p01-l03');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(360);
  });
});
