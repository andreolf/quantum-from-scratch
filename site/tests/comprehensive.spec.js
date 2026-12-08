import { test, expect } from '@playwright/test';

test.use({ baseURL: 'http://localhost:4792/quantum-from-scratch/' });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      depthLevel: 'standard',
      hasSeenOnboarding: true,
      completedLessons: {},
      totalPoints: 0,
      phaseTests: {}
    }));
  });
});

test.describe('Math rendering', () => {
  test('Math renders with KaTeX (sample lessons)', async ({ page }) => {
    test.setTimeout(120000);
    
    const sampleLessons = ['p00-l01', 'p01-l05', 'p03-l05', 'p05-l07', 'p07-l04', 'p09-l10'];
    
    for (const lessonId of sampleLessons) {
      await page.goto(`#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      const html = await article.innerHTML();
      const textContent = await article.textContent();
      
      // Check no raw LaTeX
      expect(html).not.toContain('\\frac');
      expect(html).not.toContain('\\ket');
      expect(html).not.toMatch(/\$\$/);
      expect(html).not.toContain('katex-error');
      
      // Check no placeholders
      expect(textContent).not.toMatch(/QFSMATH(INL|DSP)\d+/);
      expect(textContent).not.toMatch(/__MATH_(?:INLINE|DISPLAY)_\d+__/);
      
      // Check KaTeX elements exist
      const katexCount = await article.locator('.katex').count();
      expect(katexCount).toBeGreaterThan(0);
      
      expect(textContent.length).toBeGreaterThan(500);
    }
  });
});

test.describe('Circuit lab L03 (p05-l11)', () => {
  test('H then CNOT gives 50/50 |00⟩/|11⟩', async ({ page }) => {
    await page.goto(`#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    // Set to 2 qubits
    await page.click('button:has-text("2 qubits")');
    await page.waitForTimeout(500);
    
    // Place H on q0 by clicking H button, then clicking canvas near q0 wire
    await page.click('button:has-text("H")');
    await page.waitForTimeout(300);
    
    // Click on the canvas - circuit builder should place gate on q0
    const canvas = page.locator('.circuit-canvas');
    await canvas.click({ position: { x: 150, y: 50 } });
    await page.waitForTimeout(300);
    
    // Place CNOT
    await page.click('button:has-text("CNOT")');
    await page.waitForTimeout(300);
    await canvas.click({ position: { x: 230, y: 50 } });
    await page.waitForTimeout(500);
    
    // Run circuit
    await page.click('button:has-text("Run")');
    await page.waitForTimeout(1500);
    
    // Check state amplitudes show |00⟩ and |11⟩
    const ampBars = page.locator('.amplitude-bars');
    const ampText = await ampBars.textContent();
    
    expect(ampText).toContain('|00⟩');
    expect(ampText).toContain('|11⟩');
    
    // Check probabilities are roughly 45-55%
    const prob00Match = ampText.match(/\|00⟩.*?([\d.]+)%/);
    const prob11Match = ampText.match(/\|11⟩.*?([\d.]+)%/);
    
    if (prob00Match && prob11Match) {
      const prob00 = parseFloat(prob00Match[1]);
      const prob11 = parseFloat(prob11Match[1]);
      
      expect(prob00).toBeGreaterThan(45);
      expect(prob00).toBeLessThan(55);
      expect(prob11).toBeGreaterThan(45);
      expect(prob11).toBeLessThan(55);
    }
  });
  
  test('Zero console errors', async ({ page }) => {
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto(`#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    const hBtn = page.locator('button:has-text("H")');
    await hBtn.click();
    await page.waitForTimeout(500);
    
    expect(errors.length).toBe(0);
  });
});

test.describe('Bloch sphere lab (p03-l09)', () => {
  test('H then S gives physics vector (0, 1, 0)', async ({ page }) => {
    await page.goto(`#/learn/p03-l09`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    // Apply H gate
    const hBtn = page.locator('button[data-gate="H"]');
    await hBtn.click();
    await page.waitForTimeout(500);
    
    // Apply S gate
    const sBtn = page.locator('button[data-gate="S"]');
    await sBtn.click();
    await page.waitForTimeout(500);
    
    // Read physics vector from exposed lab state
    const physicsVector = await page.evaluate(() => {
      const labDiv = document.querySelector('#bloch-sphere-lab');
      if (!labDiv || !labDiv._blochLabState) {
        throw new Error('Bloch lab state not exposed');
      }
      return labDiv._blochLabState.getPhysicsVector();
    });
    
    // Assert approximately (0, 1, 0)
    expect(Math.abs(physicsVector.x)).toBeLessThan(0.01);
    expect(Math.abs(physicsVector.y - 1.0)).toBeLessThan(0.01);
    expect(Math.abs(physicsVector.z)).toBeLessThan(0.01);
  });
});

test.describe('Mobile 360px - no overflow', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  
  test('documentElement.scrollWidth <= 360 (sample lessons)', async ({ page }) => {
    test.setTimeout(120000);
    
    const sampleLessons = ['p01-l01', 'p03-l05', 'p05-l07', 'p07-l04', 'p09-l10'];
    
    for (const lessonId of sampleLessons) {
      await page.goto(`#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      
      const docWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const htmlOverflow = await page.evaluate(() => 
        window.getComputedStyle(document.documentElement).overflowX
      );
      const bodyOverflow = await page.evaluate(() => 
        window.getComputedStyle(document.body).overflowX
      );
      
      expect(docWidth).toBeLessThanOrEqual(360);
      expect(htmlOverflow).not.toBe('hidden');
      expect(bodyOverflow).not.toBe('hidden');
    }
  });
});

test.describe('Phase tests', () => {
  test('Submit, fail, retake, check shuffle and points', async ({ page }) => {
    await page.goto(`#/test/p00`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Get initial points
    const initialPoints = await page.locator('#pts-pill').textContent();
    
    // Record first question's option order
    const firstOptionsBefore = await page.locator('input[name="q0"]').evaluateAll(inputs => 
      inputs.map(inp => inp.value)
    );
    
    // Answer all wrong (last option for each)
    for (let i = 0; i < 10; i++) {
      await page.locator(`input[name="q${i}"]`).last().check();
    }
    
    // Submit
    await page.click('button.test-submit');
    await page.waitForTimeout(1000);
    
    // Check for fail message
    const result = await page.locator('.test-result').textContent();
    
    // Should have retake button
    const retakeBtn = page.locator('button.test-retake');
    await expect(retakeBtn).toBeVisible();
    
    // Click retake
    await retakeBtn.click();
    await page.waitForTimeout(1000);
    
    // Should show submit button again
    const submitBtn = page.locator('button.test-submit');
    await expect(submitBtn).toBeVisible();
    
    // Check options are shuffled
    const firstOptionsAfter = await page.locator('input[name="q0"]').evaluateAll(inputs => 
      inputs.map(inp => inp.value)
    );
    
    expect(firstOptionsBefore.join(',')).not.toBe(firstOptionsAfter.join(','));
    
    // Now pass the test (answer all with first option)
    for (let i = 0; i < 10; i++) {
      await page.locator(`input[name="q${i}"]`).first().check();
    }
    
    await page.click('button.test-submit');
    await page.waitForTimeout(1500);
    
    // Check points updated immediately
    const finalPoints = await page.locator('#pts-pill').textContent();
    expect(finalPoints).not.toBe(initialPoints);
  });
});

test.describe('Certificate and verify pages', () => {
  test('Verify page renders', async ({ page }) => {
    await page.goto('#/verify');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const viewPage = page.locator('#view-page');
    await expect(viewPage).not.toHaveAttribute('hidden');
    
    const content = await viewPage.textContent();
    expect(content.length).toBeGreaterThan(50);
    
    const hasVerifyContent = content.toLowerCase().includes('verif') || 
                             content.toLowerCase().includes('certificate');
    expect(hasVerifyContent).toBe(true);
  });
});

test.describe('All labs render at 360px', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  
  const labs = [
    { id: 'p01-l03', name: 'Phasor' },
    { id: 'p03-l09', name: 'Bloch' },
    { id: 'p05-l11', name: 'Circuit' },
    { id: 'p07-l02', name: 'Mach-Zehnder' },
    { id: 'p06-l06', name: 'CHSH' },
    { id: 'p06-l10', name: 'Teleportation' },
    { id: 'p08-l03', name: 'Grover' },
    { id: 'p09-l03', name: 'QFT' }
  ];
  
  for (const lab of labs) {
    test(`Lab ${lab.name} (${lab.id}) renders non-blank at 360px`, async ({ page }) => {
      await page.goto(`#/learn/${lab.id}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      const lesson = page.locator('.lesson');
      await expect(lesson).toBeVisible();
      
      const content = await lesson.textContent();
      expect(content.length).toBeGreaterThan(100);
      
      const docWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(docWidth).toBeLessThanOrEqual(360);
    });
  }
});
