import { test, expect } from '@playwright/test';

test.describe('Certificate flow', () => {
  test('Certificate/verify page is reachable and renders', async ({ page }) => {
    await page.goto('#/verify');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Check that view-page is visible (not hidden)
    const viewPage = page.locator('#view-page');
    await expect(viewPage).not.toHaveAttribute('hidden');
    
    // Check that some content exists
    const content = await viewPage.textContent();
    expect(content.length).toBeGreaterThan(50);
    
    // Should have some certificate-related content
    const hasVerifyContent = content.toLowerCase().includes('verif') || 
                             content.toLowerCase().includes('certificate');
    expect(hasVerifyContent).toBe(true);
  });
  
  test('Certificate page link works from navigation', async ({ page }) => {
    await page.goto('');
    await page.waitForLoadState('networkidle');
    
    // Find link to verify/certificate and click using JS
    const verifyLink = page.locator('a[href*="verify"]').first();
    if (await verifyLink.count() > 0) {
      await page.evaluate(() => document.querySelector('a[href*="verify"]').click());
      await page.waitForTimeout(1000);
      
      // Should navigate to verify page
      expect(page.url()).toContain('#/verify');
    }
  });
});
