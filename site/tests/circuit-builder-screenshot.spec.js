import { test } from '@playwright/test';

test('Circuit builder lab 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  
  await page.goto('#/learn/p05-l11', { waitUntil: 'networkidle' });
  
  // Wait for lab to actually mount (async import + mount)
  await page.waitForSelector('.circuit-builder', { timeout: 10000 });
  await page.waitForTimeout(1000); // Let canvas render
  
  // Interact with circuit builder to show it's working using JS clicks
  // Select 2 qubits
  await page.evaluate(() => document.querySelector('button[data-qubits="2"]').click());
  await page.waitForTimeout(500);
  
  // Select H gate
  await page.evaluate(() => document.querySelector('button[data-gate="H"]').click());
  await page.waitForTimeout(300);
  
  // Click on canvas to place H (approximate q0 wire position) with force
  await page.locator('.circuit-canvas').click({ position: { x: 120, y: 50 }, force: true });
  await page.waitForTimeout(500);
  
  // Select CNOT
  await page.evaluate(() => document.querySelector('button[data-gate="CNOT"]').click());
  await page.waitForTimeout(300);
  
  // Click to place CNOT with force
  await page.locator('.circuit-canvas').click({ position: { x: 200, y: 110 }, force: true });
  await page.waitForTimeout(500);
  
  // Run circuit
  await page.evaluate(() => document.querySelector('#run-circuit').click());
  await page.waitForTimeout(1000);
  
  await page.screenshot({ 
    path: '/workspace/screenshots-review/p05-l11-circuit-builder-390px.png', 
    fullPage: true 
  });
});
