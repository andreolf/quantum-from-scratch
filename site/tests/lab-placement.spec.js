import { test, expect } from '@playwright/test';

/**
 * Lab Placement Test
 * Verifies that labs render at their placeholder position, near their heading,
 * at every depth level (Standard, Like I'm 5, Go deeper) and viewport (1280, 390).
 */

const testCases = [
  { lesson: 'p03-l09', lab: 'bloch-sphere-lab', name: 'Bloch sphere' },
  { lesson: 'p07-l02', lab: 'mach-zehnder-lab', name: 'Mach-Zehnder' },
  { lesson: 'p11-l06', lab: 'surface-code-lab', name: 'Surface code' },
  { lesson: 'p12-l06', lab: 'ion-trap-lab', name: 'Ion trap' }
];

const depths = ['standard', 'like5', 'deeper'];
const viewports = [
  { width: 1280, height: 800, name: '1280' },
  { width: 390, height: 844, name: '390' }
];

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

for (const { lesson, lab, name } of testCases) {
  for (const { width, height, name: vpName } of viewports) {
    test.describe(`${name} (${lesson}) at ${vpName}px`, () => {
      test.use({ viewport: { width, height } });
      
      for (const depth of depths) {
        test(`Lab within 300px of heading at ${depth}`, async ({ page }) => {
          test.setTimeout(60000);
          
          // Navigate to lesson
          await page.goto(`#/learn/${lesson}`);
          await page.waitForLoadState('networkidle');
          await page.waitForTimeout(2000);
          
          // Switch to target depth
          const depthBtn = page.locator(`button[data-depth="${depth}"]`);
          await depthBtn.click();
          await page.waitForTimeout(1000);
          
          // Find the lab embed div
          const labDiv = page.locator(`#${lab}`);
          await expect(labDiv).toBeVisible({ timeout: 10000 });
          
          // Get lab position
          const labBox = await labDiv.boundingBox();
          expect(labBox).not.toBeNull();
          
          // Find the closest preceding heading (h3 or h2)
          const headingSelector = `#${lab} ~ h3:last-of-type, #${lab} ~ h2:last-of-type`;
          
          // Alternative: find heading that comes before the lab in DOM order
          const headingAboveLab = await page.evaluate((labId) => {
            const labEl = document.getElementById(labId);
            if (!labEl) return null;
            
            // Walk backwards through siblings to find the nearest h2 or h3
            let current = labEl.previousElementSibling;
            while (current) {
              if (current.tagName === 'H2' || current.tagName === 'H3') {
                return {
                  text: current.textContent.trim(),
                  top: current.getBoundingClientRect().top,
                  id: current.id
                };
              }
              current = current.previousElementSibling;
            }
            
            // If no sibling heading, check parent's previous siblings
            let parent = labEl.parentElement;
            while (parent && parent !== document.body) {
              current = parent.previousElementSibling;
              while (current) {
                if (current.tagName === 'H2' || current.tagName === 'H3') {
                  return {
                    text: current.textContent.trim(),
                    top: current.getBoundingClientRect().top,
                    id: current.id
                  };
                }
                // Check inside current element
                const headers = current.querySelectorAll('h2, h3');
                if (headers.length > 0) {
                  const lastHeader = headers[headers.length - 1];
                  return {
                    text: lastHeader.textContent.trim(),
                    top: lastHeader.getBoundingClientRect().top,
                    id: lastHeader.id
                  };
                }
                current = current.previousElementSibling;
              }
              parent = parent.parentElement;
            }
            
            return null;
          }, lab);
          
          if (!headingAboveLab) {
            throw new Error(`No heading found before lab ${lab} in ${lesson} at ${depth}`);
          }
          
          const distance = labBox.y - headingAboveLab.top;
          
          // Assert lab is within 300px below its heading
          expect(distance).toBeGreaterThanOrEqual(0);
          expect(distance).toBeLessThanOrEqual(300);
          
          // Log for debugging
          console.log(`${lesson} ${depth} ${vpName}: heading="${headingAboveLab.text.substring(0, 40)}..." distance=${Math.round(distance)}px`);
        });
      }
    });
  }
}
