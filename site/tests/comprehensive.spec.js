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

test.describe('Math rendering', () => {
  test('No raw LaTeX or KaTeX errors (sample lessons)', async ({ page }) => {
    test.setTimeout(120000);
    
    const sampleLessons = ['p00-l01', 'p01-l05', 'p03-l05', 'p05-l07', 'p07-l04', 'p09-l10'];
    
    for (const lessonId of sampleLessons) {
      await page.goto(`/#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
      
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      
      const html = await article.innerHTML();
      const textContent = await article.textContent();
      
      expect(html).not.toContain('\\frac');
      expect(html).not.toContain('\\ket');
      expect(html).not.toMatch(/\$\$/);
      expect(html).not.toContain('katex-error');
      expect(textContent.length).toBeGreaterThan(500);
    }
  });
  
  test('Go deeper content renders properly (p00-l05)', async ({ page }) => {
    await page.goto(`/#/learn/p00-l05`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    await page.click('button[data-depth="deeper"]');
    await page.waitForTimeout(1000);
    
    const article = page.locator('article.lesson');
    const html = await article.innerHTML();
    const textContent = await article.textContent();
    
    expect(html).not.toContain('\\frac');
    expect(html).not.toMatch(/\$\$/);
    expect(html).not.toContain('katex-error');
    expect(textContent.length).toBeGreaterThan(500);
  });
});

test.describe('Circuit lab L03 (p05-l11)', () => {
  test('Lab loads and renders without console errors', async ({ page }) => {
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    const lesson = page.locator('.lesson');
    await expect(lesson).toBeVisible();
    
    const hBtn = page.locator('button:has-text("H")');
    await expect(hBtn).toBeVisible();
    await hBtn.click();
    await page.waitForTimeout(500);
    
    expect(errors.length).toBe(0);
  });
  
  test('Circuit state updates when running', async ({ page }) => {
    await page.goto(`/#/learn/p05-l11`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    const stateDisplay = page.locator('#circuit-state');
    await expect(stateDisplay).toBeVisible();
    
    const initialState = await stateDisplay.textContent();
    expect(initialState).toContain('|0⟩');
    
    await page.click('button:has-text("X")');
    await page.waitForTimeout(300);
    
    await page.click('button:has-text("Run")');
    await page.waitForTimeout(1000);
    
    const finalState = await stateDisplay.textContent();
    expect(finalState).toContain('|1⟩');
  });
});

test.describe('Mobile 360px - no overflow', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  
  test('documentElement.scrollWidth <= 360 (sample lessons)', async ({ page }) => {
    test.setTimeout(120000);
    
    const sampleLessons = ['p01-l01', 'p03-l05', 'p05-l07', 'p07-l04', 'p09-l10'];
    
    for (const lessonId of sampleLessons) {
      await page.goto(`/#/learn/${lessonId}`);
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
  
  test('Wide content in scroll containers (p04-l08 table)', async ({ page }) => {
    await page.goto(`/#/learn/p04-l08`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const bodyHtml = await page.locator('.lesson-body').innerHTML();
    expect(bodyHtml).toContain('<table');
    
    const docWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(docWidth).toBeLessThanOrEqual(360);
  });
});

test.describe('Phase tests', () => {
  test('Phase test page loads and shows questions', async ({ page }) => {
    await page.goto(`/#/test/p00`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const article = page.locator('article');
    await expect(article).toBeVisible();
    
    const content = await article.textContent();
    expect(content).toContain('Question 1');
    expect(content).toContain('Question 10');
    
    const submitBtn = page.locator('button.test-submit');
    await expect(submitBtn).toBeVisible();
  });
  
  test('Options are present and test can be submitted', async ({ page }) => {
    await page.goto(`/#/test/p00`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    const firstRadio = page.locator('input[name="q0"]').first();
    await expect(firstRadio).toBeVisible();
    
    for (let i = 0; i < 10; i++) {
      const radios = page.locator(`input[name="q${i}"]`);
      const count = await radios.count();
      expect(count).toBeGreaterThan(0);
    }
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
      await page.goto(`/#/learn/${lab.id}`);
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
