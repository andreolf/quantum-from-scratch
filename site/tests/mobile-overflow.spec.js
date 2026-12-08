import { test, expect } from '@playwright/test';

test.describe('Mobile overflow at 360px', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  
  test('No horizontal scroll on home page', async ({ page }) => {
    await page.goto('');
    await page.waitForLoadState('networkidle');
    
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(360);
  });
  
  // Test 5 sample lessons
  const sampleLessons = ['p01-l01', 'p03-l05', 'p05-l07', 'p07-l04', 'p09-l10'];
  for (const lessonId of sampleLessons) {
    test(`No horizontal scroll on ${lessonId}`, async ({ page }) => {
      await page.goto(`#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForSelector('.lesson', { timeout: 10000 });
      
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      expect(bodyWidth).toBeLessThanOrEqual(360);
    });
  }
  
  // Test all 8 lab lessons
  const labLessons = [
    'p01-l03', // L01 Phasor
    'p03-l09', // L02 Bloch
    'p05-l11', // L03 Circuit
    'p07-l02', // L04 Mach-Zehnder
    'p06-l06', // L05 CHSH
    'p06-l10', // L06 Teleportation
    'p08-l03', // L07 Grover
    'p09-l03', // L08 QFT
  ];
  
  for (const lessonId of labLessons) {
    test(`No horizontal scroll on lab ${lessonId}`, async ({ page }) => {
      await page.goto(`#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForSelector('.lesson', { timeout: 10000 });
      await page.waitForTimeout(2000); // Let lab mount
      
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      expect(bodyWidth).toBeLessThanOrEqual(360);
    });
  }
});
