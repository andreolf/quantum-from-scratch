import { test, expect } from '@playwright/test';

// Moved here from tests-e2e/labs-and-components.spec.mjs, which never ran
// (it pointed at port 4792 and lived outside testDir). The video embed and
// external link checks aren't covered anywhere else.

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem('lc-seeded')) return;
    sessionStorage.setItem('lc-seeded', '1');
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true,
      depthLevel: 'standard',
      completedLessons: {},
      totalPoints: 0
    }));
  });
});

test.describe('Labs and components at 390px', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('Lesson 1.2 renders its quiz', async ({ page }) => {
    await page.goto('#/learn/p01-l02');
    await expect(page.locator('.lesson h1')).toContainText('Why we need √−1', { timeout: 10000 });
    await expect(page.locator('.quiz-question').first()).toBeVisible();
  });

  test('Lesson 1.3 phasor lab responds to the angle slider', async ({ page }) => {
    await page.goto('#/learn/p01-l03');
    await expect(page.locator('.lesson h1')).toContainText('The complex plane', { timeout: 10000 });
    const lab = page.locator('#phasor-playground-lab');
    await expect(lab.locator('#phasor-canvas canvas')).toBeVisible({ timeout: 5000 });
    await lab.locator('#phasor-angle').fill('1.57');
    await expect(lab.locator('#phasor-angle-display')).toHaveText('1.57');
  });

  test('Lesson 3.9 Bloch lab: X takes |0⟩ to |1⟩', async ({ page }) => {
    await page.goto('#/learn/p03-l09');
    const lab = page.locator('#bloch-sphere-lab');
    await expect(lab.locator('#bloch-canvas canvas')).toBeVisible({ timeout: 10000 });
    await lab.locator('.gate-btn[data-gate="X"]').click();
    await expect(lab.locator('#bloch-state')).toContainText('|1⟩');
  });

  test('Video embeds use youtube-nocookie and lazy loading', async ({ page }) => {
    await page.goto('#/learn/p01-l02');
    await expect(page.locator('.lesson h1')).toContainText('Why we need √−1', { timeout: 10000 });
    const iframe = page.locator('.lesson-body .video-embed iframe').first();
    await iframe.scrollIntoViewIfNeeded();
    await expect(iframe).toBeVisible();
    expect(await iframe.getAttribute('src')).toContain('youtube-nocookie.com');
    expect(await iframe.getAttribute('loading')).toBe('lazy');
  });

  test('External lesson links open in a new tab with rel=noopener', async ({ page }) => {
    await page.goto('#/learn/p00-l01');
    await expect(page.locator('.lesson h1')).toContainText('What a quantum computer is', { timeout: 10000 });
    const link = page.locator('.lesson-body a[href^="https://www.nature.com"]').first();
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener');
  });
});
