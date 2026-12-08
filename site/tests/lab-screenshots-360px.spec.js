import { test, expect } from '@playwright/test';

test.describe('Lab screenshots at 360px', () => {
  test('Take 360px screenshots of 8 lab lessons', async ({ page }) => {
    test.setTimeout(120000); // 2 minutes
    
    await page.setViewportSize({ width: 360, height: 740 });
    
    const labLessons = [
      { id: 'p03-l09', name: 'bloch-sphere' },
      { id: 'p05-l11', name: 'circuit-builder' },
      { id: 'p06-l06', name: 'chsh-game' },
      { id: 'p06-l10', name: 'teleportation' },
      { id: 'p07-l02', name: 'mach-zehnder' },
      { id: 'p08-l03', name: 'grover' },
      { id: 'p09-l03', name: 'qft-clock' },
      { id: 'p01-l03', name: 'phasor-playground' }
    ];
    
    for (const lab of labLessons) {
      await page.goto(`/#/learn/${lab.id}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000); // Wait for 3D rendering
      
      // Ensure article is visible
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      // Take full page screenshot
      await page.screenshot({
        path: `test-results/lab-${lab.id}-${lab.name}-360px.png`,
        fullPage: true
      });
      
      console.log(`Screenshot saved: lab-${lab.id}-${lab.name}-360px.png`);
    }
  });
});
