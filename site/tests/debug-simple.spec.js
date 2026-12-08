import { test, expect } from '@playwright/test';

test('Debug: Check if app loads', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.waitForLoadState('networkidle');
  
  // Check if title is correct
  const title = await page.title();
  console.log('Title:', title);
  expect(title).toContain('Quantum');
  
  // Check if main app div exists
  const app = page.locator('#app');
  await expect(app).toBeVisible();
  
  // Check if view-home exists
  const viewHome = page.locator('#view-home');
  await expect(viewHome).toBeVisible();
  
  console.log('Home page loaded successfully');
});

test('Debug: Check if lesson loads', async ({ page }) => {
  await page.goto('http://localhost:3000/#/learn/p01-l01');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Check view-page becomes visible
  const viewPage = page.locator('#view-page');
  const isHidden = await viewPage.getAttribute('hidden');
  console.log('view-page hidden attribute:', isHidden);
  
  // Check if view-page has content
  const content = await viewPage.textContent();
  console.log('view-page content length:', content.length);
  expect(content.length).toBeGreaterThan(100);
  
  // Check for lesson article
  const lesson = page.locator('.lesson');
  const lessonCount = await lesson.count();
  console.log('Lesson elements found:', lessonCount);
  
  if (lessonCount > 0) {
    await expect(lesson).toBeVisible({ timeout: 5000 });
  }
});

test('Debug: Check lesson JSON loads', async ({ page }) => {
  const response = await page.goto('http://localhost:3000/lessons/p01-l01.json');
  expect(response.status()).toBe(200);
  const json = await response.json();
  console.log('Lesson JSON title:', json.title);
  expect(json.title).toBeTruthy();
});
