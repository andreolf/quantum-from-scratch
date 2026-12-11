import { test, expect } from '@playwright/test';

test.describe('Become a quantum engineer page', () => {
  test('shows four roles, each linked to phases, with progress', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true, mode: 'beginner',
      completedLessons: { 'p13-l01': { completedAt: 1, points: 10 }, 'p00-l01': { completedAt: 1, points: 10 } },
    })));
    await page.goto('./#/engineer');
    await expect(page.getByRole('heading', { level: 1, name: 'Become a quantum engineer' })).toBeVisible();
    const roles = page.getByTestId('eng-role');
    await expect(roles).toHaveCount(4);
    for (let i = 0; i < 4; i++) expect(await roles.nth(i).locator('.eng-phases a').count()).toBeGreaterThan(2);
    await expect(page.locator('.eng-core [data-testid="eng-meter"]')).toContainText('1 of 118 lessons');
    await expect(page.locator('#role-software [data-testid="eng-meter"]')).toContainText('1 of 31 lessons');
  });

  test('is linked from the footer and its lesson links open lessons', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('quantum-from-scratch', JSON.stringify({ hasSeenOnboarding: true, mode: 'beginner' })));
    await page.goto('./');
    await page.locator('footer a[href="#/engineer"]').click();
    await expect(page.getByTestId('eng-role').first()).toBeVisible();
    await page.locator('#role-security .eng-lessons a').first().click();
    await expect(page).toHaveURL(/#\/learn\/p14-l12/);
  });
});
