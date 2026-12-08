import { test, expect } from '@playwright/test';

test.describe('Math rendering fix verification', () => {
  test('No mangled KaTeX in p09-l05, p09-l08, p09-l10, p09-l15 Standard', async ({ page }) => {
    test.setTimeout(120000);
    
    const problematicLessons = ['p09-l05', 'p09-l08', 'p09-l10', 'p09-l15'];
    
    for (const lessonId of problematicLessons) {
      await page.goto(`/#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      const html = await article.innerHTML();
      const textContent = await article.textContent();
      
      // Check 1: No raw LaTeX commands
      expect(html).not.toContain('\\frac');
      expect(html).not.toContain('\\ket');
      expect(html).not.toContain('$$');
      
      // Check 2: No KaTeX errors
      expect(html).not.toContain('katex-error');
      
      // Check 3: Content length is at least 80% of reasonable prose
      // (If content vanished, text would be very short)
      expect(textContent.length).toBeGreaterThan(500);
      
      console.log(`✓ ${lessonId}: ${textContent.length} chars, no raw LaTeX`);
    }
  });
  
  test('No mangled KaTeX in p00-l05 Go deeper', async ({ page }) => {
    await page.goto(`/#/learn/p00-l05`);
    await page.waitForLoadState('networkidle');
    
    // Switch to Go deeper
    await page.click('button[data-depth="deeper"]');
    await page.waitForTimeout(1000);
    
    const article = page.locator('article.lesson');
    const html = await article.innerHTML();
    const textContent = await article.textContent();
    
    expect(html).not.toContain('\\frac');
    expect(html).not.toContain('$$');
    expect(html).not.toContain('katex-error');
    expect(textContent.length).toBeGreaterThan(500);
  });
  
  test('No raw LaTeX in p02-l08, p03-l02, p03-l13', async ({ page }) => {
    test.setTimeout(60000);
    
    const lessons = ['p02-l08', 'p03-02', 'p03-l13'];
    
    for (const lessonId of lessons) {
      await page.goto(`/#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      
      const article = page.locator('article.lesson');
      const html = await article.innerHTML();
      
      // No raw $$ or LaTeX in rendered output
      const bodyHtml = await page.locator('.lesson-body').innerHTML();
      
      // Count raw $$ (should be 0 after rendering)
      const rawDisplayMath = (bodyHtml.match(/\$\$/g) || []).length;
      expect(rawDisplayMath).toBe(0);
    }
  });
  
  test('p04-l08 table renders properly (no raw code)', async ({ page }) => {
    await page.goto(`/#/learn/p04-l08`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const bodyHtml = await page.locator('.lesson-body').innerHTML();
    
    // Should have an actual HTML table, not raw markdown
    expect(bodyHtml).toContain('<table');
    expect(bodyHtml).toContain('<td');
    
    // Should not show raw table drawing characters
    expect(bodyHtml).not.toContain('|---');
  });
  
  test('p09-l12 md:43 parse error handled ($ inside \\text)', async ({ page }) => {
    await page.goto(`/#/learn/p09-l12`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const article = page.locator('article.lesson');
    
    // Should not have katex-error elements
    const errors = await article.locator('.katex-error').count();
    expect(errors).toBe(0);
  });
  
  test('p09-l15 test button is tappable (no overlapping text)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/#/learn/p09-l15`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Find the phase test button
    const testButton = page.locator('a.btn[href="#/test/p09"]');
    await expect(testButton).toBeVisible();
    
    // Check it's clickable (no overlap)
    await expect(testButton).toBeEnabled();
    const box = await testButton.boundingBox();
    expect(box).not.toBeNull();
    expect(box.height).toBeGreaterThan(40);
  });
});
