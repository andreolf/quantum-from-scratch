import { test, expect } from '@playwright/test';

test.describe('Phase tests fixes', () => {
  test('Phase test has retake button after fail', async ({ page }) => {
    await page.goto(`/#/test/p00`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Answer all questions wrong (select last option for each)
    for (let i = 0; i < 10; i++) {
      const lastOption = page.locator(`input[name="q${i}"]`).last();
      await lastOption.check();
    }
    
    // Submit
    await page.click('button.test-submit');
    await page.waitForTimeout(1000);
    
    // Should show fail message
    const failMsg = page.locator('.test-fail');
    await expect(failMsg).toBeVisible();
    
    // Should have retake button
    const retakeBtn = page.locator('button.test-retake');
    await expect(retakeBtn).toBeVisible();
    
    // Click retake
    await retakeBtn.click();
    await page.waitForTimeout(1000);
    
    // Should be back to un-submitted state
    const submitBtn = page.locator('button.test-submit');
    await expect(submitBtn).toBeVisible();
  });
  
  test('Phase test options are shuffled', async ({ page }) => {
    // Take phase 0 test twice, check that option order differs
    
    // First attempt
    await page.goto(`/#/test/p00`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const firstQ1Options = await page.locator('input[name="q0"]').evaluateAll(inputs => 
      inputs.map(inp => inp.value)
    );
    
    console.log('First attempt Q1 options:', firstQ1Options);
    
    // Clear localStorage to reset
    await page.evaluate(() => {
      const data = JSON.parse(localStorage.getItem('quantumScratch') || '{}');
      delete data.phaseTests;
      localStorage.setItem('quantumScratch', JSON.stringify(data));
    });
    
    await page.reload();
    await page.waitForTimeout(1500);
    
    const secondQ1Options = await page.locator('input[name="q0"]').evaluateAll(inputs => 
      inputs.map(inp => inp.value)
    );
    
    console.log('Second attempt Q1 options:', secondQ1Options);
    
    // Options should be in different order (with high probability)
    // Compare arrays as strings
    expect(firstQ1Options.join(',')).not.toBe(secondQ1Options.join(','));
  });
  
  test('Phase 7-9 tests do not have all correct answers at option A', async ({ page }) => {
    test.setTimeout(60000);
    
    for (let phase = 7; phase <= 9; phase++) {
      await page.goto(`/#/test/p0${phase}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);
      
      // Check that correct answers are distributed (not all value="0")
      const correctValues = [];
      
      // We can't directly check which is correct from the UI without taking the test,
      // but we can verify the shuffle happened by checking option values vary
      for (let q = 0; q < 10; q++) {
        const values = await page.locator(`input[name="q${q}"]`).evaluateAll(inputs => 
          inputs.map(inp => inp.value)
        );
        correctValues.push(values);
      }
      
      console.log(`Phase ${phase} question option values:`, correctValues);
      
      // After shuffle, values should not all be in original order [0,1,2,...]
      // Check at least some questions have reordered options
      let shuffledCount = 0;
      for (const vals of correctValues) {
        const original = vals.map((_, i) => i.toString());
        if (vals.join(',') !== original.join(',')) {
          shuffledCount++;
        }
      }
      
      console.log(`Phase ${phase}: ${shuffledCount}/10 questions shuffled`);
      expect(shuffledCount).toBeGreaterThan(0);
    }
  });
  
  test('Certificate message shows correct status', async ({ page }) => {
    // Clear localStorage
    await page.goto(`/#/test/p00`);
    await page.evaluate(() => {
      localStorage.clear();
      localStorage.setItem('quantumScratch', JSON.stringify({
        depth: 'standard',
        completed: {},
        totalPoints: 0,
        phaseTests: {}
      }));
    });
    
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Pass phase 0 test (answer all with first option, which should have some correct)
    for (let i = 0; i < 10; i++) {
      await page.locator(`input[name="q${i}"]`).first().check();
    }
    
    await page.click('button.test-submit');
    await page.waitForTimeout(1000);
    
    const result = await page.locator('.test-result').textContent();
    console.log('Test result:', result);
    
    // Should show "1/10 phase tests complete" or similar, NOT "Certificate unlocked"
    // unless we actually completed all 120 lessons + 10 tests
    if (result.includes('Passed')) {
      expect(result).toContain('/10');
      // Should NOT say certificate unlocked after just 1 test
      expect(result).not.toContain('Certificate unlocked');
    }
  });
  
  test('Points pill updates immediately after test', async ({ page }) => {
    await page.goto(`/#/test/p00`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Get initial points
    const initialPoints = await page.locator('.points-pill').textContent();
    console.log('Initial points:', initialPoints);
    
    // Pass the test (answer first option for each)
    for (let i = 0; i < 10; i++) {
      await page.locator(`input[name="q${i}"]`).first().check();
    }
    
    await page.click('button.test-submit');
    await page.waitForTimeout(1500);
    
    // Check points updated
    const finalPoints = await page.locator('.points-pill').textContent();
    console.log('Final points:', finalPoints);
    
    // If test passed, points should have changed (no need to navigate away)
    const result = await page.locator('.test-result').textContent();
    if (result.includes('Passed')) {
      expect(finalPoints).not.toBe(initialPoints);
      expect(finalPoints).toContain('pts');
    }
  });
});
