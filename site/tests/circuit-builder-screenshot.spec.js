import { test } from '@playwright/test';

test('Circuit builder lab 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  
  await page.goto('http://localhost:3000/#/learn/p05-l11', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000); // Let lab mount
  
  // Interact with circuit builder to show it's working
  // Select 2 qubits
  await page.click('button[data-qubits="2"]');
  await page.waitForTimeout(500);
  
  // Select H gate
  await page.click('button[data-gate="H"]');
  await page.waitForTimeout(300);
  
  // Click on canvas to place H (approximate q0 wire position)
  await page.click('.circuit-canvas', { position: { x: 120, y: 50 } });
  await page.waitForTimeout(500);
  
  // Select CNOT
  await page.click('button[data-gate="CNOT"]');
  await page.waitForTimeout(300);
  
  // Click to place CNOT
  await page.click('.circuit-canvas', { position: { x: 200, y: 110 } });
  await page.waitForTimeout(500);
  
  // Run circuit
  await page.click('#run-circuit');
  await page.waitForTimeout(1000);
  
  await page.screenshot({ 
    path: '/workspace/screenshots-review/p05-l11-circuit-builder-390px.png', 
    fullPage: true 
  });
});
