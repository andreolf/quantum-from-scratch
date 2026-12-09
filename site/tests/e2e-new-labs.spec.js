import { test, expect } from '@playwright/test';

// Test new labs at 360px mobile viewport
test.describe('New Labs (Release 2) at 360px', () => {
  test.use({ viewport: { width: 360, height: 640 } });

  test('L10 Decoherence lab mounts and responds to controls', async ({ page }) => {
    // Seed localStorage to skip onboarding modal
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true
      }));
    });
    
    await page.goto('/#/learn/p10-l03');
    await page.waitForLoadState('networkidle');
    
    // Wait for lab to fully mount (Three.js needs time to initialize)
    await page.waitForFunction(() => {
      const canvas = document.querySelector('#decohere-canvas canvas');
      return canvas && canvas.width > 0;
    }, { timeout: 10000 });

    // Check canvas renders
    const canvas = page.locator('#decohere-canvas canvas');
    await expect(canvas).toBeVisible();
    
    // Check canvas has content (non-zero dimensions)
    const canvasBox = await canvas.boundingBox();
    expect(canvasBox.width).toBeGreaterThan(100);
    expect(canvasBox.height).toBeGreaterThan(100);
    
    // Test T1 slider
    const t1Slider = page.locator('#t1-slider');
    await expect(t1Slider).toBeVisible();
    await t1Slider.fill('150');
    
    // Verify slider value updated
    const t1Value = page.locator('#t1-value');
    await expect(t1Value).toHaveText('150');

    // Test start button
    const startBtn = page.locator('#start-decay');
    await expect(startBtn).toBeVisible();
    await startBtn.click();
    await page.waitForTimeout(500);
    await expect(startBtn).toHaveText(/Pause/i);
  });

  test('L11 Surface code lab renders grid and responds to inject', async ({ page }) => {
    // Seed localStorage to skip onboarding modal
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true
      }));
    });
    
    await page.goto('/#/learn/p11-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Check SVG renders
    const svg = page.locator('#surface-grid');
    await expect(svg).toBeVisible({ timeout: 10000 });
    
    // Check SVG has viewBox (non-blank)
    const viewBox = await svg.getAttribute('viewBox');
    expect(viewBox).toBeTruthy();

    // Check data qubits render
    const dataQubits = svg.locator('circle[data-qubit]');
    const qubitCount = await dataQubits.count();
    expect(qubitCount).toBe(9);

    // Test inject error button
    const injectBtn = page.locator('#inject-error');
    await expect(injectBtn).toBeVisible();
    await injectBtn.click();
    
    // Verify status changed
    const status = page.locator('#status');
    await expect(status).toContainText(/Error injected/i);

    // Test measure syndrome button
    const measureBtn = page.locator('#measure-syndrome');
    await expect(measureBtn).toBeVisible();
    await measureBtn.click();
    await page.waitForTimeout(500);
    await expect(status).toContainText(/Syndrome measured/i);
  });

  test('L12 Dilution fridge lab renders 3D and responds to explode', async ({ page }) => {
    // Seed localStorage to skip onboarding modal
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true
      }));
    });
    
    await page.goto('/#/learn/p12-l03');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Check canvas renders
    const canvas = page.locator('#fridge-canvas canvas');
    await expect(canvas).toBeVisible({ timeout: 10000 });
    
    // Check canvas has content
    const canvasBox = await canvas.boundingBox();
    expect(canvasBox.width).toBeGreaterThan(100);
    expect(canvasBox.height).toBeGreaterThan(200);

    // Test explode button
    const explodeBtn = page.locator('#explode-btn');
    await expect(explodeBtn).toBeVisible();
    await explodeBtn.click();
    await page.waitForTimeout(1000);
    
    // Verify button state changed
    await expect(explodeBtn).toBeDisabled();

    // Test stage info displays
    const stageName = page.locator('#stage-name');
    await expect(stageName).toBeVisible();
    await expect(stageName).toContainText(/K/); // Should contain temperature unit
  });

  test('L13 Ion trap lab renders 3D and toggles modes', async ({ page }) => {
    // Seed localStorage to skip onboarding modal
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true
      }));
    });
    
    await page.goto('/#/learn/p12-l06');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Check canvas renders
    const canvas = page.locator('#ion-canvas canvas');
    await expect(canvas).toBeVisible({ timeout: 10000 });
    
    // Check canvas has content
    const canvasBox = await canvas.boundingBox();
    expect(canvasBox.width).toBeGreaterThan(100);
    expect(canvasBox.height).toBeGreaterThan(200);

    // Test mode toggle
    const tweezersBtn = page.locator('#show-tweezers');
    await expect(tweezersBtn).toBeVisible();
    await tweezersBtn.click();
    await page.waitForTimeout(500);
    
    // Verify mode info changed
    const modeName = page.locator('#mode-name');
    await expect(modeName).toContainText(/Tweezers|Atom/i);

    // Test ion mode button
    const ionsBtn = page.locator('#show-ions');
    await expect(ionsBtn).toBeVisible();
    await ionsBtn.click();
    await page.waitForTimeout(500);
    await expect(modeName).toContainText(/Ion/i);
  });

  test('L14 Transpiler viz lab renders and steps through workflow', async ({ page }) => {
    // Seed localStorage to skip onboarding modal
    await page.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        hasSeenOnboarding: true
      }));
    });
    
    await page.goto('/#/learn/p13-l08');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Check SVG renders
    const svg = page.locator('#coupling-graph');
    await expect(svg).toBeVisible({ timeout: 10000 });
    
    // Check SVG has viewBox
    const viewBox = await svg.getAttribute('viewBox');
    expect(viewBox).toBeTruthy();

    // Check nodes render
    const nodes = svg.locator('circle[id$="-node"]');
    const nodeCount = await nodes.count();
    expect(nodeCount).toBe(5);

    // Test layout button
    const layoutBtn = page.locator('#step-layout');
    await expect(layoutBtn).toBeVisible();
    await layoutBtn.click();
    await page.waitForTimeout(500);
    
    // Verify status changed
    const currentStep = page.locator('#current-step');
    await expect(currentStep).toContainText(/Layout/i);

    // Test routing button becomes enabled
    const routingBtn = page.locator('#step-routing');
    await expect(routingBtn).toBeEnabled();
    await routingBtn.click();
    await page.waitForTimeout(500);
    await expect(currentStep).toContainText(/Routing/i);
  });
});
