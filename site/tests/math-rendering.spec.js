import { test, expect } from '@playwright/test';

test.describe('Math rendering', () => {
  test('No raw dollar signs in rendered lesson HTML (all 120 lessons)', async ({ page }) => {
    test.setTimeout(300000); // 5 minutes for 120 lessons
    
    // Generate all 120 lesson IDs (p00-l01 through p09-l15, varies by phase)
    const phaseLessonCounts = [7, 11, 15, 14, 12, 12, 13, 10, 11, 15]; // actual counts per phase
    const lessonsToTest = [];
    for (let p = 0; p < 10; p++) {
      for (let l = 1; l <= phaseLessonCounts[p]; l++) {
        const lessonId = `p${p.toString().padStart(2, '0')}-l${l.toString().padStart(2, '0')}`;
        lessonsToTest.push(lessonId);
      }
    }
    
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
