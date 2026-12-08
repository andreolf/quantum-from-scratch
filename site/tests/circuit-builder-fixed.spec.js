import { test, expect } from '@playwright/test';

test.describe('Circuit builder fixes', () => {
  test('H then CNOT gives 50/50 |00⟩/|11⟩ Bell pair', async ({ page }) => {
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Add qubit (should now have 2 qubits)
    await page.click('button:has-text("Add qubit")');
    await page.waitForTimeout(500);
    
    // Apply H to q0
    await page.click('button:has-text("H")');
    await page.waitForTimeout(500);
    
    // Apply CNOT
    await page.click('button:has-text("CNOT")');
    await page.waitForTimeout(500);
    
    // Run circuit
    await page.click('button:has-text("Run")');
    await page.waitForTimeout(1000);
    
    // Check histogram
    const histogram = page.locator('.histogram-canvas');
    await expect(histogram).toBeVisible();
    
    // Check that state display shows superposition (not stuck at |00⟩)
    const stateText = await page.locator('#circuit-state').textContent();
    console.log('State after H+CNOT:', stateText);
    
    // Should show |00⟩ and |11⟩ with ~0.71 amplitude each (1/√2)
    expect(stateText).toContain('|00⟩');
    expect(stateText).toContain('|11⟩');
  });
  
  test('X gives |1⟩', async ({ page }) => {
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Clear any gates
    await page.click('button:has-text("Clear")');
    await page.waitForTimeout(300);
    
    // Apply X
    await page.click('button:has-text("X")');
    await page.waitForTimeout(300);
    
    // Run
    await page.click('button:has-text("Run")');
    await page.waitForTimeout(500);
    
    const stateText = await page.locator('#circuit-state').textContent();
    expect(stateText).toContain('|1⟩');
  });
  
  test('H, Z, H gives |1⟩', async ({ page }) => {
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.click('button:has-text("Clear")');
    await page.waitForTimeout(300);
    
    // H then Z then H
    await page.click('button:has-text("H")');
    await page.waitForTimeout(200);
    await page.click('button:has-text("Z")');
    await page.waitForTimeout(200);
    await page.click('button:has-text("H")');
    await page.waitForTimeout(200);
    
    await page.click('button:has-text("Run")');
    await page.waitForTimeout(500);
    
    const stateText = await page.locator('#circuit-state').textContent();
    expect(stateText).toContain('|1⟩');
  });
  
  test('GHZ on 3 qubits gives 50/50 |000⟩/|111⟩', async ({ page }) => {
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await page.click('button:has-text("Clear")');
    
    // Add 2 more qubits (total 3)
    await page.click('button:has-text("Add qubit")');
    await page.waitForTimeout(300);
    await page.click('button:has-text("Add qubit")');
    await page.waitForTimeout(300);
    
    // H on q0
    await page.click('button:has-text("H")');
    await page.waitForTimeout(300);
    
    // CNOT from q0 to q1
    await page.click('button:has-text("CNOT")');
    await page.waitForTimeout(300);
    
    // CNOT from q0 to q2 (will need to be applied)
    await page.click('button:has-text("CNOT")');
    await page.waitForTimeout(300);
    
    await page.click('button:has-text("Run")');
    await page.waitForTimeout(1000);
    
    const stateText = await page.locator('#circuit-state').textContent();
    expect(stateText).toContain('|000⟩');
    expect(stateText).toContain('|111⟩');
  });
  
  test('Zero console errors on circuit lab load', async ({ page }) => {
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Click a gate to trigger any errors
    await page.click('button:has-text("H")');
    await page.waitForTimeout(500);
    
    console.log('Console errors:', errors);
    expect(errors.length).toBe(0);
  });
  
  test('All 3 wires visible at 360px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Add 2 more qubits
    await page.click('button:has-text("Add qubit")');
    await page.waitForTimeout(300);
    await page.click('button:has-text("Add qubit")');
    await page.waitForTimeout(1000);
    
    // Check canvas is visible and sized properly
    const canvas = page.locator('.circuit-canvas');
    await expect(canvas).toBeVisible();
    
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    
    // Height should be at least 50 + 3*60 + 50 = 280px
    expect(box.height).toBeGreaterThan(250);
    
    // Width should fit in viewport
    expect(box.width).toBeLessThanOrEqual(360);
  });
});
