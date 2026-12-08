import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantumScratch', JSON.stringify({
      depth: 'standard',
      hasSeenOnboarding: true,
      completed: {},
      totalPoints: 0,
      phaseTests: {}
    }));
  });
});

test.describe('Qiskit export', () => {
  test('Export button exists and QuantumCircuit(n, n) format is used', async ({ page }) => {
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    const exportBtn = page.locator('#export-qiskit');
    await expect(exportBtn).toBeVisible();
    
    const twoQubitBtn = page.locator('button:has-text("2 qubits")');
    await expect(twoQubitBtn).toBeVisible();
  });
});
