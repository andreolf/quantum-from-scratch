import { test } from '@playwright/test';

test.describe('Mobile screenshots at 390px (simple)', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('1.3 Phasor lab', async ({ page }) => {
    await page.goto('http://localhost:3000/#/learn/p01-l03', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000); // Give time for hash routing and lab mounting
    await page.screenshot({ path: 'screenshots-review/p01-l03-phasor-lab-390px.png', fullPage: true });
  });

  test('3.9 Bloch sphere lab', async ({ page }) => {
    await page.goto('http://localhost:3000/#/learn/p03-l09', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000); // Give time for hash routing and lab mounting
    await page.screenshot({ path: 'screenshots-review/p03-l09-bloch-lab-390px.png', fullPage: true });
  });

  test('1.2 Quiz lesson', async ({ page }) => {
    await page.goto('http://localhost:3000/#/learn/p01-l02', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000); // Give time for hash routing
    await page.screenshot({ path: 'screenshots-review/p01-l02-quiz-390px.png', fullPage: true });
  });
});
