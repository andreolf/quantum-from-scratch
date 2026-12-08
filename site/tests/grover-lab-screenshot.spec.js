import { test, expect } from '@playwright/test';

test('Grover lab screenshot at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  
  // Navigate to lesson with Grover lab
  await page.goto('#/learn/p08-l03', { waitUntil: 'networkidle' });
  
  // Wait for lab to actually mount (async import + mount)
  await page.waitForSelector('.grover-lab', { timeout: 10000 });
  await page.waitForTimeout(1000); // Let canvas render
  
  // Take screenshot of the lab
  const labElement = await page.locator('#grover-lab');
  await labElement.screenshot({ 
    path: '../screenshots-review/p08-l03-grover-lab-390px.png',
    animations: 'disabled'
  });
  
  // Verify lab elements are present
  await expect(page.locator('.grover-lab')).toBeVisible();
  await expect(page.locator('#grover-n')).toBeVisible();
  await expect(page.locator('#grover-marked')).toBeVisible();
  await expect(page.locator('#grover-full-step')).toBeVisible();
  await expect(page.locator('.amplitude-display')).toBeVisible();
  
  console.log('Screenshot saved to screenshots-review/p08-l03-grover-lab-390px.png');
});
