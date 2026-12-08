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
  
  // Sample lessons across all phases to check
  const lessonsToCheck = [
    'p00-l03', // How this course works
    'p00-l06', // Your toolkit
    'p00-l07', // Roadmap
    'p01-l01', // Can I skip complex numbers
    'p02-l01', // Can I skip linear algebra
    'p03-l05', // Mid-phase lesson
    'p05-l08', // Later phase
    'p07-l02', // Mach-Zehnder
    'p08-l05', // Grover
    'p09-l10'  // Shor
  ];
  
  for (const lessonId of lessonsToCheck) {
    test(`${lessonId} has no spec leaks in any depth level`, async ({ page }) => {
      await page.addInitScript(() => {
        localStorage.setItem('quantum-from-scratch', JSON.stringify({
          hasSeenOnboarding: true,
          depthLevel: 'standard',
          completedLessons: {},
          totalPoints: 0
        }));
      });
      
      // Check all three depth levels
      const depths = ['like5', 'standard', 'deeper'];
      
      for (const depth of depths) {
        await page.goto(`#/learn/${lessonId}`);
        await page.waitForSelector('.lesson-body', { state: 'visible' });
        
        // Switch to this depth level
        const depthButton = page.locator(`button[data-depth="${depth}"]`);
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
