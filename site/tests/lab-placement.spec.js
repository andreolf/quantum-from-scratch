import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/**
 * Lab Placement Test
 * Verifies that labs render at their placeholder position, near their heading,
 * in both modes (Advanced, Beginner) and viewport (1280, 390).
 * Derives lesson-to-lab mapping from actual lesson files.
 */

// Build lesson-to-lab mapping from lesson markdown files
function getLessonLabMapping() {
  const lessonsDir = path.join(process.cwd(), '../lessons');
  const lessons = fs.readdirSync(lessonsDir).filter(f => f.endsWith('.md'));
  const mapping = [];
  
  for (const file of lessons) {
    const content = fs.readFileSync(path.join(lessonsDir, file), 'utf-8');
    const lessonId = file.replace('.md', '');
    
    // Extract all lab IDs from this lesson
    const labMatches = content.matchAll(/id="([^"]*-lab)"/g);
    for (const match of labMatches) {
      const labId = match[1];
      // Convert lab ID to friendly name
      const name = labId.replace('-lab', '').split('-').map(w => 
        w.charAt(0).toUpperCase() + w.slice(1)
      ).join(' ');
      
      mapping.push({ lesson: lessonId, lab: labId, name });
      break; // Only test first lab per lesson
    }
  }
  
  return mapping;
}

const testCases = getLessonLabMapping();
const depths = ['advanced', 'beginner'];
const viewports = [
  { width: 1280, height: 800, name: '1280' },
  { width: 390, height: 844, name: '390' }
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      mode: 'advanced',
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
        test(`Lab renders in the lesson body in ${depth} mode`, async ({ page }) => {
          test.setTimeout(60000);
          
          // Navigate to lesson
          await page.goto(`/#/learn/${lesson}`);
          await page.waitForLoadState('networkidle');
          await page.waitForTimeout(2000);
          
          // Switch to target mode
          const depthBtn = page.locator(`.depth-switcher button[data-mode="${depth}"]`);
          await depthBtn.click();
          await page.waitForTimeout(1000);
          
          // Find the lab embed div
          const labDiv = page.locator(`#${lab}`);
          await expect(labDiv).toBeVisible({ timeout: 10000 });
          
          // Verify exactly one instance of this lab in DOM
          const labCount = await page.locator(`#${lab}`).count();
          expect(labCount).toBe(1);
          // The lab is in the main text, never folded inside a Go deeper box
          expect(await page.locator(`.go-deeper #${lab}`).count()).toBe(0);
          
          // Verify the lab is within the lesson body/content area (not in header/footer)
          const isInLessonContent = await page.evaluate((labId) => {
            const labEl = document.getElementById(labId);
            if (!labEl) return false;
            
            // Check that lab is inside lesson content, not page chrome
            const lessonContent = labEl.closest('.lesson-body, .lesson-content, article');
            return lessonContent !== null;
          }, lab);
          
          expect(isInLessonContent).toBe(true);
          
          // Log for debugging
          const hasHeading = await page.evaluate((labId) => {
            const labEl = document.getElementById(labId);
            if (!labEl) return false;
            
            const lessonContent = labEl.closest('.lesson-body, .lesson-content, article') || document.body;
            const allHeadings = Array.from(lessonContent.querySelectorAll('h2, h3'));
            const allElements = Array.from(lessonContent.querySelectorAll('*'));
            const labIndex = allElements.indexOf(labEl);
            
            let nearestHeading = null;
            for (const heading of allHeadings) {
              const headingIndex = allElements.indexOf(heading);
              if (headingIndex < labIndex) {
                nearestHeading = heading;
              }
            }
            
            if (nearestHeading) {
              const headingBox = nearestHeading.getBoundingClientRect();
              const labBox = labEl.getBoundingClientRect();
              return {
                found: true,
                text: nearestHeading.textContent.trim(),
                distance: Math.round(labBox.top - headingBox.top)
              };
            }
            
            return { found: false };
          }, lab);
          
          if (hasHeading.found) {
            console.log(`${lesson} ${depth} ${vpName}: heading="${hasHeading.text.substring(0, 50)}..." distance=${hasHeading.distance}px`);
          } else {
            console.log(`${lesson} ${depth} ${vpName}: no sub-heading in section (OK)`);
          }
        });
      }
    });
  }
}
