import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true,
      depthLevel: 'standard',
      completedLessons: {},
      totalPoints: 0
    }));
  });
});

test.describe('Memory Leak Tests', () => {
  test('DOM nodes stay within 1.5x after 20 depth switches', async ({ page }) => {
    await page.goto('#/learn/p03-l09');
    await page.waitForSelector('.lesson-body', { state: 'visible' });
    await page.waitForTimeout(2000);
    
    // Get baseline DOM node count
    const baselineDomCount = await page.evaluate(() => {
      return document.querySelectorAll('*').length;
    });
    
    // Perform 20 depth switches
    for (let i = 0; i < 20; i++) {
      const depths = ['like5', 'standard', 'deeper'];
      const targetDepth = depths[i % 3];
      
      await page.click(`.depth-switcher button[data-depth="${targetDepth}"]`);
      await page.waitForTimeout(300);
    }
    
    // Force garbage collection if available
    await page.evaluate(() => {
      if (window.gc) window.gc();
    });
    await page.waitForTimeout(1000);
    
    // Get final DOM node count
    const finalDomCount = await page.evaluate(() => {
      return document.querySelectorAll('*').length;
    });
    
    const ratio = finalDomCount / baselineDomCount;
    expect(ratio).toBeLessThanOrEqual(1.5);
  });
  
  test('DOM nodes and WebGL contexts stay within limits after 10 lesson navigations', async ({ page }) => {
    // Start with a lesson that has a WebGL lab
    await page.goto('#/learn/p03-l09');
    await page.waitForSelector('.lesson-body', { state: 'visible' });
    await page.waitForTimeout(2000);
    
    // Get baseline
    const baselineDomCount = await page.evaluate(() => {
      return document.querySelectorAll('*').length;
    });
    
    const baselineWebGLCount = await page.evaluate(() => {
      const canvases = document.querySelectorAll('canvas');
      let liveContexts = 0;
      canvases.forEach(canvas => {
        try {
          const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');
          if (gl && !gl.isContextLost()) liveContexts++;
        } catch (e) {}
      });
      return liveContexts;
    });
    
    // Navigate between lessons with labs (including p01-l03 phasor)
    const lessons = ['p03-l09', 'p01-l03', 'p01-l04', 'p05-l08', 'p08-l03'];
    for (let i = 0; i < 10; i++) {
      const lessonId = lessons[i % lessons.length];
      await page.goto(`#/learn/${lessonId}`);
      await page.waitForSelector('.lesson-body', { state: 'visible' });
      await page.waitForTimeout(500);
    }
    
    // Force garbage collection if available
    await page.evaluate(() => {
      if (window.gc) window.gc();
    });
    await page.waitForTimeout(1000);
    
    // Get final counts
    const finalDomCount = await page.evaluate(() => {
      return document.querySelectorAll('*').length;
    });
    
    const finalWebGLCount = await page.evaluate(() => {
      const canvases = document.querySelectorAll('canvas');
      let liveContexts = 0;
      canvases.forEach(canvas => {
        try {
          const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');
          if (gl && !gl.isContextLost()) liveContexts++;
        } catch (e) {}
      });
      return liveContexts;
    });
    
    const domRatio = finalDomCount / baselineDomCount;
    expect(domRatio).toBeLessThanOrEqual(1.5);
    expect(finalWebGLCount).toBeLessThanOrEqual(1);
  });
});
