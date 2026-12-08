import { test, expect } from '@playwright/test';

test('QFT clock lab screenshot at 390px', async ({ page }) => {
  // Set viewport to 390px (mobile-first)
  await page.setViewportSize({ width: 390, height: 844 });
  
  // Navigate to Lesson 9.3
  await page.goto('http://localhost:5173/#/learn/p09-l03');
  
  // Dismiss the depth selector welcome modal if it appears
  const skipButton = await page.$('text=Skip (use Standard)');
  if (skipButton) {
    await skipButton.click();
    await page.waitForTimeout(500);
  }
  
  // Wait for lesson to load
  await page.waitForSelector('.lesson', { timeout: 5000 });
  
  // Wait for the QFT clock lab to mount
  await page.waitForSelector('#qft-clock-lab', { timeout: 5000 });
  
  // Wait for Three.js to initialize (canvas should appear)
  await page.waitForSelector('#qft-clock-lab canvas', { timeout: 10000 });
  
  // Wait a bit for rendering
  await page.waitForTimeout(2000);
  
  // Take screenshot of the lab container
  const labElement = await page.$('#qft-clock-lab');
  
  await labElement.screenshot({
    path: '../screenshots-review/p09-l03-qft-clock-390px.png',
  });
  
  console.log('Screenshot saved to screenshots-review/p09-l03-qft-clock-390px.png');
});
