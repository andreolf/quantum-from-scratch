import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test('loads and shows hero', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Quantum');
    await expect(page.getByTestId('start-btn')).toBeVisible();
    await expect(page.getByTestId('hero-canvas')).toBeVisible();
  });
  
  test('shows course stats', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('full-count')).toContainText('120');
  });
  
  test('phase grid renders', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('phase-grid')).toBeVisible();
  });
});

test.describe('Lessons', () => {
  test('lesson 0.1 renders with depth switcher', async ({ page }) => {
    await page.goto('/#/learn/0.1');
    await expect(page.locator('h1')).toContainText('What a quantum computer is');
    await expect(page.locator('.depth-switcher')).toBeVisible();
    
    const depthBtns = page.locator('.depth-btn');
    await expect(depthBtns).toHaveCount(3);
  });
  
  test('depth switching works', async ({ page }) => {
    await page.goto('/#/learn/0.1');
    
    // Click "Like I'm 5"
    await page.locator('[data-depth="like5"]').click();
    await expect(page.locator('[data-depth="like5"]')).toHaveClass(/active/);
    
    // Click "Go deeper"
    await page.locator('[data-depth="deeper"]').click();
    await expect(page.locator('[data-depth="deeper"]')).toHaveClass(/active/);
  });
  
  test('mark lesson complete adds points', async ({ page }) => {
    await page.goto('/#/learn/0.1');
    
    const ptsPill = page.locator('#pts-pill');
    const initialPts = await ptsPill.textContent();
    
    await page.locator('#mark-done').click();
    await expect(page.locator('#mark-done')).toContainText('complete');
    
    // Points should increase
    const newPts = await ptsPill.textContent();
    expect(newPts).not.toBe(initialPts);
  });
});

test.describe('Responsive', () => {
  test('mobile viewport has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto('/');
    
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });
  
  test('phone viewport at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    
    await expect(page.getByTestId('start-btn')).toBeVisible();
    await expect(page.locator('.hero')).toBeVisible();
  });
});

test.describe('Progress', () => {
  test('progress persists across navigation', async ({ page }) => {
    await page.goto('/#/learn/0.1');
    await page.locator('#mark-done').click();
    
    await page.goto('/#/course');
    await expect(page.getByTestId('progress')).toContainText(/1 of \d+ lessons done/);
  });
  
  test('reset progress works', async ({ page }) => {
    await page.goto('/#/learn/0.1');
    await page.locator('#mark-done').click();
    
    await page.goto('/#/course');
    
    page.on('dialog', dialog => dialog.accept());
    await page.getByTestId('reset-progress').click();
    
    await expect(page.getByTestId('progress')).toContainText('0 of');
  });
});
