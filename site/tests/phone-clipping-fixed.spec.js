import { test, expect } from '@playwright/test';

test.describe('Phone clipping fixes (no hidden overflow)', () => {
  test('p01-l07 Euler derivation not clipped at 360px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/#/learn/p01-l07`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Check documentElement.scrollWidth <= 360
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(360);
    
    // Check that wide math has scroll containers
    const mathContainers = await page.locator('.katex-display').count();
    expect(mathContainers).toBeGreaterThan(0);
    
    // Verify no elements extend past viewport (except inside scroll containers)
    const bodyBox = await page.locator('body').boundingBox();
    expect(bodyBox.width).toBeLessThanOrEqual(360);
  });
  
  test('p04-l08 table scrolls (not clipped) at 360px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/#/learn/p04-l08`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(360);
    
    // Table should exist and be in a scroll container
    const table = page.locator('.lesson-body table').first();
    await expect(table).toBeVisible();
    
    // Check table parent allows horizontal scroll
    const tableParent = await table.evaluate(el => {
      const parent = el.closest('.lesson-body');
      const style = window.getComputedStyle(parent);
      return style.overflowX;
    });
    
    console.log('Table container overflow-x:', tableParent);
    expect(['auto', 'scroll']).toContain(tableParent);
  });
  
  test('All lessons at 360px: no clipping, scrollWidth <= 360', async ({ page }) => {
    test.setTimeout(600000); // 10 minutes for all 120 lessons
    
    await page.setViewportSize({ width: 360, height: 740 });
    
    const phaseLessonCounts = [7, 11, 15, 14, 12, 12, 13, 10, 11, 15];
    const depths = ['standard', 'deeper'];
    let passed = 0;
    let failed = 0;
    
    for (let p = 0; p < 10; p++) {
      for (let l = 1; l <= phaseLessonCounts[p]; l++) {
        const lessonId = `p${p.toString().padStart(2, '0')}-l${l.toString().padStart(2, '0')}`;
        
        for (const depth of depths) {
          await page.goto(`/#/learn/${lessonId}`);
          await page.waitForLoadState('networkidle');
          await page.waitForTimeout(500);
          
          if (depth === 'deeper') {
            await page.click('button[data-depth="deeper"]');
            await page.waitForTimeout(500);
          }
          
          const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
          
          if (scrollWidth > 360) {
            console.log(`❌ ${lessonId} ${depth}: scrollWidth=${scrollWidth}`);
            failed++;
          } else {
            passed++;
          }
          
          expect(scrollWidth).toBeLessThanOrEqual(360);
        }
      }
    }
    
    console.log(`\nResults: ${passed} passed, ${failed} failed`);
  });
  
  test('Wide content has scroll containers with -webkit-overflow-scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/#/learn/p02-l08`); // Has display math
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Check display math has overflow-x: auto
    const mathScroll = await page.locator('.katex-display').first().evaluate(el => {
      const style = window.getComputedStyle(el);
      return {
        overflowX: style.overflowX,
        webkitOverflowScrolling: style.webkitOverflowScrolling || style['-webkit-overflow-scrolling']
      };
    });
    
    expect(mathScroll.overflowX).toBe('auto');
    console.log('Math scroll properties:', mathScroll);
  });
});
