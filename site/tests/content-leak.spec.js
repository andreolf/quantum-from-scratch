import { test, expect } from '@playwright/test';

test.describe('Content Leak Prevention', () => {
  const leakPatterns = [
    { pattern: /window\./i, description: 'window.' },
    { pattern: /localStorage/i, description: 'localStorage' },
    { pattern: /location\.hash/i, description: 'location.hash' },
    { pattern: /the UI renders/i, description: 'the UI renders' },
    { pattern: /\bUI renders\b/i, description: 'UI renders' },
    { pattern: /\bthe learner\b/i, description: 'the learner' },
    { pattern: /DevTools/i, description: 'DevTools' },
    { pattern: /src\/[a-z]/i, description: 'src/ path' },
    { pattern: /router\./i, description: 'router.' },
    { pattern: /store\./i, description: 'store.' },
    { pattern: /\.mjs\b/i, description: '.mjs file' },
    { pattern: /\bTODO\b/i, description: 'TODO' },
    { pattern: /this lesson should/i, description: 'this lesson should' }
  ];
  
  // All 120 R1 lessons (phases 0-9)
  const phaseLessonCounts = [7, 11, 15, 14, 12, 12, 13, 10, 11, 15];
  const lessonsToCheck = [];
  for (let p = 0; p <= 9; p++) {
    for (let l = 1; l <= phaseLessonCounts[p]; l++) {
      lessonsToCheck.push(`p${String(p).padStart(2, '0')}-l${String(l).padStart(2, '0')}`);
    }
  }
  
  for (const lessonId of lessonsToCheck) {
    test(`${lessonId} has no spec leaks in either mode`, async ({ page }) => {
      await page.addInitScript(() => {
        localStorage.setItem('quantum-from-scratch', JSON.stringify({
          hasSeenOnboarding: true,
          depthLevel: 'standard',
          completedLessons: {},
          totalPoints: 0
        }));
      });
      
      // Check both modes (Advanced includes the folded Go deeper text)
      const depths = ['beginner', 'advanced'];
      
      for (const depth of depths) {
        await page.goto(`#/learn/${lessonId}`);
        await page.waitForSelector('.lesson-body', { state: 'visible' });
        
        // Switch to this mode
        const depthButton = page.locator(`.depth-switcher button[data-mode="${depth}"]`);
        if (await depthButton.isVisible()) {
          await depthButton.click();
          await page.waitForTimeout(500);
        }
        
        // Get the rendered lesson text
        const lessonText = await page.locator('.lesson-body').textContent();
        
        // Check each leak pattern
        for (const { pattern, description } of leakPatterns) {
          const match = lessonText.match(pattern);
          if (match) {
            console.log(`Found leak in ${lessonId} (${depth}): ${description} - "${match[0]}"`);
          }
          expect(match, `Found "${description}" in ${lessonId} ${depth}`).toBeNull();
        }
      }
    });
  }
});
