import { test, expect } from '@playwright/test';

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
    
    // Pick lessons that have math content
    const sampleLessons = ['p01-l05', 'p03-l05', 'p05-l07'];
    
    for (const lessonId of sampleLessons) {
      await page.goto(`#/learn/${lessonId}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      const article = page.locator('article.lesson');
      await expect(article).toBeVisible({ timeout: 10000 });
      await page.waitForTimeout(3000); // Give math time to render
      
      // Check only the lesson body, not the quiz
      const lessonBody = article.locator('.lesson-body');
      // Use innerText to exclude hidden accessibility text
      const textContent = await lessonBody.innerText();
      
      // Check no raw LaTeX in visible text
      expect(textContent).not.toContain('\\frac');
      expect(textContent).not.toContain('\\sqrt');
      expect(textContent).not.toContain('\\ket');
      expect(textContent).not.toMatch(/\$\$/);
      
      // Check no KaTeX errors
      await expect(lessonBody.locator('.katex-error')).toHaveCount(0);
      
      // Check no placeholders
      expect(textContent).not.toMatch(/QFSMATH(INL|DSP)\d+/);
      expect(textContent).not.toMatch(/__MATH_(?:INLINE|DISPLAY)_\d+__/);
      
      // Check at least one .katex element rendered
      const katexCount = await lessonBody.locator('.katex').count();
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
    // Scope to the lab: the hidden home view's depth-card <button>s also contain "h"
    // (has-text is a case-insensitive substring match), so a page-wide selector picks them.
    const lab = page.locator('#circuit-builder-lab');
    await lab.getByRole('button', { name: '2 qubits', exact: true }).click();
    await page.waitForTimeout(500);
    
    // Place H on q0 by clicking H button, then clicking canvas near q0 wire
    await lab.getByRole('button', { name: 'H', exact: true }).click();
    await page.waitForTimeout(300);
    
    // Click on the canvas - circuit builder should place gate on q0
    const canvas = page.locator('.circuit-canvas');
    await canvas.click({ position: { x: 150, y: 50 } });
    await page.waitForTimeout(300);
    
    // Place CNOT
    await lab.getByRole('button', { name: 'CNOT', exact: true }).click();
    await page.waitForTimeout(300);
    await canvas.click({ position: { x: 230, y: 50 } });
    await page.waitForTimeout(500);
    
    // Run circuit
    await lab.getByRole('button', { name: /^Run/ }).click();
    await page.waitForTimeout(1500);
    
    // Check state amplitudes show |00⟩ and |11⟩
    const ampBars = page.locator('.amplitude-bars');
    const ampText = await ampBars.textContent();
    
    expect(ampText).toContain('|00⟩');
    expect(ampText).toContain('|11⟩');
    
    // Check amplitude bar backgrounds have width > 0 (not broken by Grover CSS)
    // Wait for at least one bar-bg to have non-zero offsetWidth
    await page.waitForFunction(() => {
      const barBgs = document.querySelectorAll('.amplitude-bars .bar-bg');
      return barBgs.length > 0 && Array.from(barBgs).some(bg => bg.offsetWidth > 0);
    }, {}, { timeout: 5000 });
    
    const barBgs = page.locator('.amplitude-bars .bar-bg');
    const bgCount = await barBgs.count();
    expect(bgCount).toBeGreaterThan(0);
    
    // Check that at least one bar-bg has width > 0
    let hasWidth = false;
    for (let i = 0; i < bgCount; i++) {
      const width = await barBgs.nth(i).evaluate(el => el.offsetWidth);
      if (width > 0) hasWidth = true;
    }
    expect(hasWidth).toBe(true);
    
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
    
    const hBtn = page.locator('button.gate-btn[data-gate="H"]');
    await hBtn.click();
    await page.waitForTimeout(500);
    
    expect(errors.length).toBe(0);
  });
});

test.describe('Bloch sphere lab (p03-l09)', () => {
  test('H then S gives physics vector (0, 1, 0) pointing toward camera', async ({ page }) => {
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
    
    // Read physics vector and screen-space direction from exposed lab state
    const result = await page.evaluate(() => {
      const labDiv = document.querySelector('#bloch-sphere-lab');
      if (!labDiv || !labDiv._blochLabState) {
        throw new Error('Bloch lab state not exposed');
      }
      const pv = labDiv._blochLabState.getPhysicsVector();
      const sd = labDiv._blochLabState.getScreenDirection();
      return { physicsVector: pv, screenDirection: sd };
    });
    
    // Assert physics vector approximately (0, 1, 0)
    expect(Math.abs(result.physicsVector.x)).toBeLessThan(0.01);
    expect(Math.abs(result.physicsVector.y - 1.0)).toBeLessThan(0.01);
    expect(Math.abs(result.physicsVector.z)).toBeLessThan(0.01);
    
    // Assert arrow tip points toward camera (smaller NDC z = closer)
    expect(result.screenDirection.tipZ).toBeLessThan(result.screenDirection.originZ);
    
    // Assert right-handedness of physics-to-three mapping using exported function
    const { viewZOrigin, viewZYTip } = result.screenDirection;
    
    // Get the mapping from physicsToThreeCoords for the three physics basis vectors
    const mapping = await page.evaluate(() => {
      const fn = window.__physicsToThreeCoords;
      return {
        x: fn(1, 0, 0),
        y: fn(0, 1, 0),
        z: fn(0, 0, 1)
      };
    });
    
    // Test 1: Determinant of mapped basis vectors should be +1 (right-handed)
    // det([x, y, z]) = x·(y × z)
    const crossYZ = {
      x: mapping.y.y * mapping.z.z - mapping.y.z * mapping.z.y,
      y: mapping.y.z * mapping.z.x - mapping.y.x * mapping.z.z,
      z: mapping.y.x * mapping.z.y - mapping.y.y * mapping.z.x
    };
    const det = mapping.x.x * crossYZ.x + mapping.x.y * crossYZ.y + mapping.x.z * crossYZ.z;
    expect(det).toBeGreaterThan(0.99); // Should be exactly 1.0 for orthonormal basis
    expect(det).toBeLessThan(1.01);
    
    // Test 2: Physics +y (mapped to three (0,0,-1)) should be closer to camera than origin
    // Less negative view-space Z = closer to camera in three.js (camera looks down -Z)
    expect(viewZYTip).toBeGreaterThan(viewZOrigin);
  });
});

test.describe('Mobile 360px - no overflow', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  
  test('documentElement.scrollWidth <= 360 (sample lessons)', async ({ page }) => {
    test.setTimeout(120000);
    
    // p10-l08/p13-l03/p13-l15: long bare-URL links; p14-l16: long token in the h1
    const sampleLessons = ['p01-l01', 'p03-l05', 'p05-l07', 'p07-l04', 'p09-l10', 'p10-l08', 'p13-l03', 'p13-l15', 'p14-l16'];
    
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
  test('Submit, fail, retake, check shuffle (deterministic)', async ({ page }) => {
    test.setTimeout(45000);
    
    await page.goto(`#/test/p00`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);
    
    // Record all questions' option orders
    const optionOrdersBefore = [];
    for (let i = 0; i < 10; i++) {
      const options = await page.locator(`input[name="q${i}"]`).evaluateAll(inputs => 
        inputs.map(inp => inp.value)
      );
      optionOrdersBefore.push(options);
    }
    
    // Answer all wrong (last option for each)
    for (let i = 0; i < 10; i++) {
      await page.locator(`input[name="q${i}"]`).last().check();
    }
    
    // Submit
    await page.click('button.test-submit');
    await page.waitForTimeout(1000);
    
    // Should have retake button
    const retakeBtn = page.locator('button.test-retake');
    await expect(retakeBtn).toBeVisible();
    
    // Click retake
    await retakeBtn.click();
    await page.waitForTimeout(1000);
    
    // Should show submit button again
    const submitBtn = page.locator('button.test-submit');
    await expect(submitBtn).toBeVisible();
    
    // Record all questions' option orders after retake
    const optionOrdersAfter = [];
    for (let i = 0; i < 10; i++) {
      const options = await page.locator(`input[name="q${i}"]`).evaluateAll(inputs => 
        inputs.map(inp => inp.value)
      );
      optionOrdersAfter.push(options);
    }
    
    // Check that options are shuffled (verify multiset property: same elements, different order for at least one question)
    // This is deterministic because if shuffling works, at least one question must have a different order
    let hasShuffledQuestion = false;
    for (let i = 0; i < 10; i++) {
      const before = optionOrdersBefore[i];
      const after = optionOrdersAfter[i];
      
      // Check multiset equality (same elements)
      const beforeSorted = [...before].sort();
      const afterSorted = [...after].sort();
      expect(beforeSorted).toEqual(afterSorted);
      
      // Check if order differs
      if (before.join(',') !== after.join(',')) {
        hasShuffledQuestion = true;
      }
    }
    
    // At least one question should have shuffled options
    expect(hasShuffledQuestion).toBe(true);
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

test.describe('Course page (#/course)', () => {
  test('Shows all phases and lesson links with correct titles', async ({ page }) => {
    let requestCount = 0;
    page.on('request', request => {
      const url = request.url();
      if (url.includes('course-index.json') || url.includes('/lessons/p')) {
        requestCount++;
      }
    });
    
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Load course index to get expected counts
    const indexResponse = await page.request.get('/quantum-from-scratch/course-index.json');
    const courseIndex = await indexResponse.json();
    const expectedPhases = courseIndex.phases.length;
    const expectedLessons = courseIndex.phases.reduce((sum, p) => sum + p.lessonCount, 0);
    
    // Check for expected phases
    const phases = page.locator('.course-phase');
    await expect(phases).toHaveCount(expectedPhases);
    
    // Expand all phases to see lessons
    const toggleButtons = page.locator('.course-phase-header');
    const count = await toggleButtons.count();
    for (let i = 0; i < count; i++) {
      await toggleButtons.nth(i).click();
      await page.waitForTimeout(100);
    }
    
    // Check for expected lesson links
    const lessonLinks = page.locator('.course-lesson a');
    await expect(lessonLinks).toHaveCount(expectedLessons);
    
    // Verify all lesson links resolve
    for (let i = 0; i < 120; i++) {
      const href = await lessonLinks.nth(i).getAttribute('href');
      expect(href).toMatch(/^#\/learn\/p\d{2}-l\d{2}$/);
    }
    
    // Check that phase test links exist
    // The optional elective phase has no phase test
    const testLinks = page.locator('a[href^="#/test/p"]');
    await expect(testLinks).toHaveCount(courseIndex.phases.filter(p => !p.elective).length);
    
    // Verify lesson titles match the JSON files
    // (courseIndex already loaded above)
    
    for (const phase of courseIndex.phases) {
      for (const lesson of phase.lessons) {
        const link = page.locator(`.course-lesson a[href="#/learn/${lesson.id}"]`);
        const displayedTitle = await link.textContent();
        expect(displayedTitle.trim()).toBe(lesson.title);
      }
    }
    
    // Verify at most 3 requests for course data (1 for index, maybe 2 for home page)
    expect(requestCount).toBeLessThanOrEqual(3);
  });
  
  test('Keyboard navigation and toggle works', async ({ page }) => {
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const firstToggle = page.locator('.course-phase-header').first();
    
    // Focus and press Enter
    await firstToggle.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
    
    let expanded = await firstToggle.getAttribute('aria-expanded');
    expect(expanded).toBe('true');
    
    // Press Space to collapse
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
    
    expanded = await firstToggle.getAttribute('aria-expanded');
    expect(expanded).toBe('false');
  });
  
  test('Completed marks appear after completing a lesson', async ({ context, page }) => {
    // Set completed lessons in context before creating page
    await context.addInitScript(() => {
      localStorage.setItem('quantum-from-scratch', JSON.stringify({
        depthLevel: 'standard',
        hasSeenOnboarding: true,
        completedLessons: {
          'p00-l01': { completedAt: Date.now(), points: 10 },
          'p00-l02': { completedAt: Date.now(), points: 10 },
          'p01-l02': { completedAt: Date.now(), points: 10 }
        },
        totalPoints: 30,
        phaseTests: {}
      }));
    });
    
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Expand first two phases
    const toggleButtons = page.locator('.course-phase-header');
    await toggleButtons.nth(0).click();
    await page.waitForTimeout(200);
    await toggleButtons.nth(1).click();
    await page.waitForTimeout(200);
    
    // Check that completed lessons have checkmarks
    const completedLessons = page.locator('.course-lesson.completed');
    await expect(completedLessons).toHaveCount(3);
    
    const checkmarks = page.locator('.course-lesson-check');
    await expect(checkmarks).toHaveCount(3);
    
    // Verify checkmark text
    const firstCheck = await checkmarks.first().textContent();
    expect(firstCheck.trim()).toBe('✓');
    
    // Verify aria-label
    const ariaLabel = await checkmarks.first().getAttribute('aria-label');
    expect(ariaLabel).toBe('completed');
  });
});

test.describe('Course page responsive', () => {
  test.use({ viewport: { width: 360, height: 640 } });
  
  test('Course page has no horizontal overflow at 360px with all phases expanded', async ({ page }) => {
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Expand all phases
    const toggleButtons = page.locator('.course-phase-header');
    const count = await toggleButtons.count();
    for (let i = 0; i < count; i++) {
      await toggleButtons.nth(i).click();
      await page.waitForTimeout(50);
    }
    
    await page.waitForTimeout(500);
    
    const docWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(docWidth).toBeLessThanOrEqual(360);
  });
  
  test('Lesson links are at least 44px tall on mobile', async ({ page }) => {
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Expand first phase
    await page.locator('.course-phase-header').first().click();
    await page.waitForTimeout(200);
    
    // Check lesson link <a> height
    const firstLink = page.locator('.course-lesson a').first();
    const box = await firstLink.boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe('Course page error handling', () => {
  test('Shows visible error when course-index.json fails to load', async ({ page }) => {
    // Block course-index.json
    await page.route('**/course-index.json', route => route.abort());
    
    await page.goto('#/course');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Check that error message is visible
    const errorMessage = page.locator('.error-message');
    await expect(errorMessage).toBeVisible();
    
    // Verify error color is rgb(255, 107, 129)
    const color = await errorMessage.evaluate(el => {
      return window.getComputedStyle(el).color;
    });
    expect(color).toBe('rgb(255, 107, 129)');
    
    const borderColor = await errorMessage.evaluate(el => {
      return window.getComputedStyle(el).borderTopColor;
    });
    expect(borderColor).toBe('rgb(255, 107, 129)');
  });
  
  test('Home page shows visible error when course-index.json fails to load', async ({ page }) => {
    // Block course-index.json
    await page.route('**/course-index.json', route => route.abort());
    
    await page.goto('#/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Check that error message is visible in phase grid
    const errorMessage = page.locator('#phase-grid .error-message');
    await expect(errorMessage).toBeVisible();
    
    // Verify error color is rgb(255, 107, 129)
    const color = await errorMessage.evaluate(el => {
      return window.getComputedStyle(el).color;
    });
    expect(color).toBe('rgb(255, 107, 129)');
    
    const borderColor = await errorMessage.evaluate(el => {
      return window.getComputedStyle(el).borderTopColor;
    });
    expect(borderColor).toBe('rgb(255, 107, 129)');
  });
});
