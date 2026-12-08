import { test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Take all required screenshots at 390px', async ({ page }) => {
  // Home page
  await page.goto('');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/workspace/screenshots-review/home-390px.png', fullPage: true });
  
  // L01 Phasor lab
  await page.goto('#/learn/p01-l03');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('#phasor-canvas', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L01-phasor-390px.png', fullPage: true });
  
  // L02 Bloch sphere lab
  await page.goto('#/learn/p03-l09');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('#bloch-canvas', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L02-bloch-390px.png', fullPage: true });
  
  // L03 Circuit builder lab
  await page.goto('#/learn/p05-l11');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('.circuit-builder', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L03-circuit-390px.png', fullPage: true });
  
  // L04 Mach-Zehnder lab
  await page.goto('#/learn/p07-l02');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('#mz-canvas', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L04-mach-zehnder-390px.png', fullPage: true });
  
  // L05 CHSH game lab
  await page.goto('#/learn/p06-l06');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('.chsh-lab', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L05-chsh-390px.png', fullPage: true });
  
  // L06 Teleportation lab
  await page.goto('#/learn/p06-l10');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('.teleport-lab', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L06-teleportation-390px.png', fullPage: true });
  
  // L07 Grover lab
  await page.goto('#/learn/p08-l03');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('.grover-lab', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L07-grover-390px.png', fullPage: true });
  
  // L08 QFT clock lab
  await page.goto('#/learn/p09-l03');
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('#qft-clock-lab .lab-container', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/workspace/screenshots-review/L08-qft-clock-390px.png', fullPage: true });
  
  // Depth toggle (on a lesson)
  await page.goto('#/learn/p01-l05');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.screenshot({ path: '/workspace/screenshots-review/depth-toggle-390px.png', fullPage: true });
  
  // Quiz (lesson with quiz)
  await page.goto('#/learn/p01-l02');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  await page.screenshot({ path: '/workspace/screenshots-review/quiz-390px.png', fullPage: true });
  
  // Certificate
  await page.goto('#/verify');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/workspace/screenshots-review/certificate-390px.png', fullPage: true });
});
