import { test, expect } from '@playwright/test';

test.describe('Math rendering', () => {
  test('No raw dollar signs in rendered lesson HTML', async ({ page }) => {
    // Test a few lessons that have math
    const lessonsToTest = ['p01-l02', 'p03-l01', 'p04-l01'];
    
    for (const lessonId of lessonsToTest) {
      await page.goto(`/#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      // Check that article.lesson exists
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      // Get the rendered HTML content
      const content = await article.innerHTML();
      
      // Check for unprocessed inline math: $...$ (but not $$)
      // Should not find standalone $ followed by text followed by $ 
      const inlineMathPattern = /\$[^\$\n]+\$/;
      const hasRawInlineMath = inlineMathPattern.test(content.replace(/\$\$/g, ''));
      
      if (hasRawInlineMath) {
        console.log(`Found raw $ in ${lessonId}`);
        const matches = content.match(/\$[^\$\n]{1,50}\$/g);
        console.log('Examples:', matches?.slice(0, 3));
      }
      
      expect(hasRawInlineMath).toBe(false);
      
      // Check for unprocessed display math: $$...$$
      const displayMathPattern = /\$\$[^\$]+\$\$/;
      const hasRawDisplayMath = displayMathPattern.test(content);
      
      if (hasRawDisplayMath) {
        console.log(`Found raw $$ in ${lessonId}`);
      }
      
      expect(hasRawDisplayMath).toBe(false);
    }
  });
});
