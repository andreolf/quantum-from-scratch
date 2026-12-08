import { test } from '@playwright/test';

test('Circuit builder lab 390px (simple)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  
  await page.goto('http://localhost:3000/#/learn/p05-l11', { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000); // Let lab mount and render
  
  await page.screenshot({ 
    path: '/workspace/screenshots-review/p05-l11-circuit-builder-390px.png', 
    fullPage: true 
  });
});
