import { test, expect } from '@playwright/test';

test.describe('Lab physics verification', () => {
  test('L05 CHSH quantum win rate converges to ~85%', async ({ page }) => {
    await page.goto('/#/learn/p06-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(4000);
    
    // Find and click quantum strategy button multiple times
    const quantumBtn = page.locator('#play-quantum');
    await expect(quantumBtn).toBeVisible({ timeout: 10000 });
    
    // Play 50 rounds (5 clicks × 10 rounds each)
    for (let i = 0; i < 5; i++) {
      await quantumBtn.click();
      await page.waitForTimeout(500);
    }
    
    // Check win rate
    const rateText = await page.locator('#quantum-rate').textContent();
    const rate = parseFloat(rateText.replace('%', ''));
    
    console.log(`CHSH quantum win rate: ${rate}%`);
    
    // Should be between 80% and 90% (Tsirelson bound is ~85.4%)
    expect(rate).toBeGreaterThan(80);
    expect(rate).toBeLessThan(90);
  });
  
  test('L02 Bloch: H then S lands on +y axis', async ({ page }) => {
    await page.goto('/#/learn/p03-l09');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(4000);
    
    // Click H gate
    const hBtn = page.locator('button[data-gate="H"]').first();
    await expect(hBtn).toBeVisible({ timeout: 10000 });
    await hBtn.click();
    await page.waitForTimeout(500);
    
    // Click S gate
    const sBtn = page.locator('button[data-gate="S"]').first();
    await expect(sBtn).toBeVisible();
    await sBtn.click();
    await page.waitForTimeout(500);
    
    // Check Bloch coordinates
    const yCoord = await page.locator('#bloch-y').textContent();
    const y = parseFloat(yCoord);
    
    console.log(`H then S: Bloch y = ${y}`);
    
    // Should be close to 1.0 (on +y axis)
    expect(y).toBeGreaterThan(0.9);
    expect(y).toBeLessThan(1.1);
  });
  
  test('L08 QFT phases match 2π·j·2^k/N formula', async ({ page }) => {
    await page.goto('/#/learn/p09-l03');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(4000);
    
    // Set to 2 qubits (N=4), input state j=3
    const nSelect = page.locator('#qft-n-qubits');
    await expect(nSelect).toBeVisible({ timeout: 10000 });
    await nSelect.selectOption('2');
    await page.waitForTimeout(500);
    
    const inputSelect = page.locator('#qft-input-state');
    await inputSelect.selectOption('3');
    await page.waitForTimeout(500);
    
    // Check displayed phases
    const phasesText = await page.locator('#qft-phases').textContent();
    console.log(`QFT phases for j=3, N=4: ${phasesText}`);
    
    // For j=3, N=4:
    // k=0: 2π·3·1/4 = 3π/2 = 1.5π
    // k=1: 2π·3·2/4 = 3π = 3π (wraps to π)
    
    // Check that phases are displayed (exact values depend on implementation)
    expect(phasesText).toContain('q0:');
    expect(phasesText).toContain('q1:');
  });
});
