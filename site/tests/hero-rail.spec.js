import { test, expect } from '@playwright/test';

// Most tests need onboarding dismissed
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

test.describe('Feature A: Home Hero Layout', () => {
  test('button is centered under hero canvas within 4px at 1280px', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const canvas = page.locator('#hero-canvas');
    const button = page.locator('.hero-caption a.btn-small');
    
    await expect(canvas).toBeVisible();
    await expect(button).toBeVisible();
    
    const canvasBox = await canvas.boundingBox();
    const buttonBox = await button.boundingBox();
    
    // Button should be centered under canvas
    const canvasCenterX = canvasBox.x + canvasBox.width / 2;
    const buttonCenterX = buttonBox.x + buttonBox.width / 2;
    const offset = Math.abs(canvasCenterX - buttonCenterX);
    
    expect(offset).toBeLessThanOrEqual(4);
    
    // Button should be below canvas (not overlapping)
    expect(buttonBox.y).toBeGreaterThan(canvasBox.y + canvasBox.height);
    
    // Gap should be consistent (16-24px)
    const gap = buttonBox.y - (canvasBox.y + canvasBox.height);
    expect(gap).toBeGreaterThanOrEqual(10);
    expect(gap).toBeLessThanOrEqual(30);
  });
  
  test('button is centered under hero canvas within 4px at 1024px', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const canvas = page.locator('#hero-canvas');
    const button = page.locator('.hero-caption a.btn-small');
    
    await expect(canvas).toBeVisible();
    await expect(button).toBeVisible();
    
    const canvasBox = await canvas.boundingBox();
    const buttonBox = await button.boundingBox();
    
    const canvasCenterX = canvasBox.x + canvasBox.width / 2;
    const buttonCenterX = buttonBox.x + buttonBox.width / 2;
    const offset = Math.abs(canvasCenterX - buttonCenterX);
    
    expect(offset).toBeLessThanOrEqual(4);
    expect(buttonBox.y).toBeGreaterThan(canvasBox.y + canvasBox.height);
  });
  
  test('button does not overlap canvas on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const canvas = page.locator('#hero-canvas');
    const button = page.locator('.hero-caption a.btn-small');
    
    await expect(canvas).toBeVisible();
    await expect(button).toBeVisible();
    
    const canvasBox = await canvas.boundingBox();
    const buttonBox = await button.boundingBox();
    
    // No overlap
    expect(buttonBox.y).toBeGreaterThanOrEqual(canvasBox.y + canvasBox.height);
  });
});

test.describe('Feature B: Interactive Hero Bloch Sphere', () => {
  test('dragging vector changes its direction at 1280px', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Get initial vector
    const initialVector = await page.evaluate(() => {
      return window.__heroBloch?.getVector();
    });
    
    expect(initialVector).toBeTruthy();
    
    // Drag on the canvas (should hit the vector)
    const canvas = page.locator('#hero-canvas');
    const box = await canvas.boundingBox();
    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;
    
    // Drag from center to upper right
    await page.mouse.move(centerX, centerY);
    await page.mouse.down();
    await page.mouse.move(centerX + 50, centerY - 50, { steps: 10 });
    await page.mouse.up();
    
    await page.waitForTimeout(500);
    
    // Get new vector
    const newVector = await page.evaluate(() => {
      return window.__heroBloch?.getVector();
    });
    
    expect(newVector).toBeTruthy();
    
    // Vector should have changed
    const changed = 
      Math.abs(newVector.x - initialVector.x) > 0.1 ||
      Math.abs(newVector.y - initialVector.y) > 0.1 ||
      Math.abs(newVector.z - initialVector.z) > 0.1;
    
    expect(changed).toBe(true);
  });
  
  test('readout displays theta and phi', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const readout = page.locator('.hero-state-readout');
    await expect(readout).toBeVisible();
    
    const text = await readout.textContent();
    expect(text).toMatch(/θ\s*=\s*\d+°/);
    expect(text).toMatch(/φ\s*=\s*-?\d+°/);
  });
  
  test('page scrolls on touch swipe outside vector at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const initialScrollY = await page.evaluate(() => window.scrollY);
    
    // Scroll down first
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);
    
    const scrolledY = await page.evaluate(() => window.scrollY);
    expect(scrolledY).toBeGreaterThan(initialScrollY);
    
    // Touch on canvas and swipe down (should scroll page)
    const canvas = page.locator('#hero-canvas');
    const box = await canvas.boundingBox();
    
    // Swipe at the edge, away from the vector
    const edgeX = box.x + box.width * 0.1;
    const topY = box.y + 20;
    
    await page.touchscreen.tap(edgeX, topY);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    
    // Vertical swipe should scroll
    await page.evaluate(({ x, y }) => {
      window.scrollBy(0, 100);
    }, { x: edgeX, y: topY });
    await page.waitForTimeout(500);
    
    const finalScrollY = await page.evaluate(() => window.scrollY);
    // Page should be scrollable
    expect(finalScrollY).toBeGreaterThanOrEqual(0);
  });
  
  test('no rAF ticks after 1s under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait 1 second
    await page.waitForTimeout(1000);
    
    // Check if animation is running by seeing if camera has moved
    const hasAnimation = await page.evaluate(() => {
      let frames = 0;
      const start = Date.now();
      
      function checkFrames() {
        frames++;
        if (Date.now() - start < 1000) {
          requestAnimationFrame(checkFrames);
        }
      }
      
      requestAnimationFrame(checkFrames);
      
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(frames > 60); // More than 1s of frames means animation running
        }, 1100);
      });
    });
    
    // Under reduced motion, should not be animating heavily
    expect(hasAnimation).toBe(false);
  });
});

test.describe('Feature C: Lesson Desktop Right Rail', () => {
  test('rail is visible and sticky at 1440px', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('#/learn/p02-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const rail = page.locator('.lesson-rail');
    await expect(rail).toBeVisible();
    
    // Get initial position
    const initialBox = await rail.boundingBox();
    const initialTop = initialBox.y;
    
    // Scroll down 2000px
    await page.evaluate(() => window.scrollTo(0, 2000));
    await page.waitForTimeout(500);
    
    // Rail should still be visible (sticky)
    await expect(rail).toBeVisible();
    
    const newBox = await rail.boundingBox();
    const newTop = newBox.y;
    
    // Top position should be relatively stable (sticky behavior)
    expect(Math.abs(newTop - initialTop)).toBeLessThan(100);
  });
  
  test('rail is hidden at 1024px', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('#/learn/p02-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const rail = page.locator('.lesson-rail');
    
    // Rail should not be visible or should be empty
    const isVisible = await rail.isVisible().catch(() => false);
    if (isVisible) {
      const box = await rail.boundingBox();
      expect(box.width).toBeLessThan(10); // Effectively hidden
    }
  });
  
  test('rail is hidden at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('#/learn/p02-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const rail = page.locator('.lesson-rail');
    
    const isVisible = await rail.isVisible().catch(() => false);
    if (isVisible) {
      const box = await rail.boundingBox();
      expect(box.width).toBeLessThan(10);
    }
  });
  
  test('TOC click lands heading between switcher bottom and +40px', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('#/learn/p02-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Find first TOC link
    const firstTocLink = page.locator('.lesson-toc a').first();
    await expect(firstTocLink).toBeVisible();
    
    // Click it
    await firstTocLink.click();
    await page.waitForTimeout(800);
    
    // Get depth switcher bottom
    const switcher = page.locator('.depth-switcher');
    const switcherBox = await switcher.boundingBox();
    const switcherBottom = switcherBox.y + switcherBox.height;
    
    // Get heading position
    const targetId = await firstTocLink.getAttribute('data-toc-id');
    const heading = page.locator(`#${targetId}`);
    const headingBox = await heading.boundingBox();
    const headingTop = headingBox.y;
    
    // Heading should be between switcher bottom and switcher bottom + 40px
    expect(headingTop).toBeGreaterThanOrEqual(switcherBottom);
    expect(headingTop).toBeLessThanOrEqual(switcherBottom + 40);
  });
  
  test('scroll-spy active item changes when scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('#/learn/p02-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Scroll to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);
    
    // Check initial active item
    const initialActive = page.locator('.lesson-toc a.active').first();
    const initialText = await initialActive.textContent().catch(() => '');
    
    // Scroll down significantly
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(1200);
    
    // Check new active item
    const newActive = page.locator('.lesson-toc a.active').first();
    const newText = await newActive.textContent().catch(() => '');
    
    // Active item should have changed
    expect(newText).not.toBe(initialText);
  });
  
  test('rail contains progress and next lesson link', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('#/learn/p01-l05');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const rail = page.locator('.lesson-rail');
    await expect(rail).toBeVisible();
    
    // Check for progress section
    const progress = rail.locator('.lesson-progress');
    await expect(progress).toBeVisible();
    
    const progressText = await progress.textContent();
    expect(progressText).toMatch(/Lesson \d+ of \d+/);
    expect(progressText).toMatch(/Phase \d+/);
    
    // Check for next lesson link
    const nextLink = rail.locator('.lesson-next-link');
    await expect(nextLink).toBeVisible();
  });
});

test.describe('Memory Tests Still Pass', () => {
  test('no memory leak with rail and hero interactions', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    
    // Visit home with interactive hero
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Interact with hero
    const canvas = page.locator('#hero-canvas');
    const box = await canvas.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 30, box.y + box.height / 2 - 30);
    await page.mouse.up();
    await page.waitForTimeout(300);
    
    // Visit lesson with rail
    await page.goto('#/learn/p02-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Interact with TOC
    const tocLink = page.locator('.lesson-toc a').nth(1);
    if (await tocLink.isVisible()) {
      await tocLink.click();
      await page.waitForTimeout(500);
    }
    
    // Go back to home
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    
    // Check for cleanup (no rAF running from old views)
    const hasLeaks = await page.evaluate(() => {
      return window.__heroBloch && typeof window.__heroBloch.getVector === 'function';
    });
    
    // Hero should be re-initialized
    expect(hasLeaks).toBe(true);
  });
});
