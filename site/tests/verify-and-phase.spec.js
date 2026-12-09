import { test, expect } from '@playwright/test';

test.describe('Verify Certificate', () => {
  test('Full graduate link (195 lessons, 2750 points) validates successfully', async ({ page }) => {
    // Calculate total points: 195 lessons * 10 + 16 phases * 50 = 2750
    const name = 'Test Graduate';
    const completed = 195;
    const points = 2750;
    
    // Generate code from data (SHA-256 based, simplified for test)
    const data = `${name}|${completed}|${points}`;
    const encoder = new TextEncoder();
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(data));
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 12; i++) {
      const val = parseInt(hashHex.substr(i * 2, 2), 16);
      code += chars[val % chars.length];
      if ((i + 1) % 4 === 0 && i < 11) code += '-';
    }
    
    await page.goto(`/#/verify?name=${encodeURIComponent(name)}&completed=${completed}&points=${points}&code=${code}`);
    await page.waitForLoadState('networkidle');
    
    // Should show success, not "Invalid Data"
    const content = await page.textContent('body');
    expect(content).not.toContain('Invalid Data');
    expect(content).toContain(name);
    expect(content).toContain('195');
    expect(content).toContain('2750');
  });
  
  test('Tampered completed value (196 lessons) fails validation', async ({ page }) => {
    const name = 'Hacker';
    const completed = 196; // More than max 195
    const points = 1960;
    const code = 'FAKE-CODE-1234';
    
    await page.goto(`/#/verify?name=${encodeURIComponent(name)}&completed=${completed}&points=${points}&code=${code}`);
    await page.waitForLoadState('networkidle');
    
    const content = await page.textContent('body');
    expect(content).toContain('Invalid Data');
  });
  
  test('Tampered points value (3000 points) fails validation', async ({ page }) => {
    const name = 'Hacker';
    const completed = 195;
    const points = 3000; // More than max 2750
    const code = 'FAKE-CODE-1234';
    
    await page.goto(`/#/verify?name=${encodeURIComponent(name)}&completed=${completed}&points=${points}&code=${code}`);
    await page.waitForLoadState('networkidle');
    
    const content = await page.textContent('body');
    expect(content).toContain('Invalid Data');
  });
});

test.describe('Phase 0 Count', () => {
  test('Rail shows "Lesson N of 7" for Phase 0', async ({ page }) => {
    await page.goto('/#/learn/p00-l01');
    await page.waitForLoadState('networkidle');
    
    const rail = await page.locator('.lesson-progress').textContent();
    expect(rail).toContain('Lesson 1 of 7');
  });
  
  test('p00-l07 shows "Phase 0 Complete!" message', async ({ page }) => {
    // Seed localStorage to mark all Phase 0 lessons as completed
    await page.addInitScript(() => {
      const completedLessons = {
        'p00-l01': true,
        'p00-l02': true,
        'p00-l03': true,
        'p00-l04': true,
        'p00-l05': true,
        'p00-l06': true,
        'p00-l07': true
      };
      
      const quizAttempts = {
        'quiz-p00-l07': {
          answers: [1, 1, 1],
          score: 3,
          submitted: true,
          passed: true,
          pointsEarned: 10,
          timestamp: Date.now()
        }
      };
      
      localStorage.setItem('quantum-from-scratch', JSON.stringify({ 
        completedLessons,
        quizAttempts,
        totalPoints: 70,
        hasSeenOnboarding: true
      }));
    });
    
    await page.goto('/#/learn/p00-l07');
    await page.waitForLoadState('networkidle');
    
    // Check for Phase 0 Complete message
    const content = await page.textContent('body');
    expect(content).toMatch(/Phase 0 Complete!?/);
    
    // Also verify the rail shows "Lesson 7 of 7"
    const rail = await page.locator('.lesson-progress').textContent();
    expect(rail).toContain('Lesson 7 of 7');
  });
});

test.describe('Phase Test Buttons', () => {
  const phaseTests = [
    { lesson: 'p00-l07', phase: 0 },
    { lesson: 'p01-l11', phase: 1 },
    { lesson: 'p02-l15', phase: 2 },
    { lesson: 'p03-l14', phase: 3 },
    { lesson: 'p04-l12', phase: 4 },
    { lesson: 'p05-l12', phase: 5 },
    { lesson: 'p06-l13', phase: 6 },
    { lesson: 'p07-l10', phase: 7 },
    { lesson: 'p08-l11', phase: 8 },
    { lesson: 'p09-l15', phase: 9 },
    { lesson: 'p10-l10', phase: 10 },
    { lesson: 'p11-l12', phase: 11 },
    { lesson: 'p12-l14', phase: 12 },
    { lesson: 'p13-l15', phase: 13 },
    { lesson: 'p14-l18', phase: 14 },
    { lesson: 'p15-l06', phase: 15 }
  ];
  
  for (const { lesson, phase } of phaseTests) {
    test(`Phase ${phase} test button appears at ${lesson}`, async ({ page }) => {
      // Set progress to simulate all lessons in phase complete
      await page.goto(`/#/learn/${lesson}`);
      await page.waitForLoadState('networkidle');
      
      // Complete all previous lessons via localStorage
      await page.evaluate((phaseNum) => {
        const phaseLessonCounts = [7, 11, 15, 14, 12, 12, 13, 10, 11, 15, 10, 12, 14, 15, 18, 6];
        const completedLessons = {};
        const phaseIdStr = `p${phaseNum.toString().padStart(2, '0')}`;
        
        for (let i = 1; i <= phaseLessonCounts[phaseNum]; i++) {
          const lessonId = `${phaseIdStr}-l${i.toString().padStart(2, '0')}`;
          completedLessons[lessonId] = true;
        }
        
        localStorage.setItem('quantum-from-scratch', JSON.stringify({ 
          completedLessons,
          hasSeenOnboarding: true
        }));
      }, phase);
      
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      // Check for phase test link (it's an <a> tag, not <button>)
      const link = page.locator(`a.btn:has-text("Take Phase ${phase} Test")`);
      await expect(link).toBeVisible();
    });
  }
});
