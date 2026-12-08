import { test, expect } from '@playwright/test';

/**
 * Lab Placement Test
 * Verifies that labs render at their placeholder position, near their heading,
 * at every depth level (Standard, Like I'm 5, Go deeper) and viewport (1280, 390).
 */

// All lessons with labs (R1 + R2)
const testCases = [
  { lesson: 'p01-l03', lab: 'phasor-playground-lab', name: 'Phasor playground' },
  { lesson: 'p03-l09', lab: 'bloch-sphere-lab', name: 'Bloch sphere' },
  { lesson: 'p04-l08', lab: 'circuit-builder-lab', name: 'Circuit builder' },
  { lesson: 'p04-l11', lab: 'chsh-game-lab', name: 'CHSH game' },
  { lesson: 'p05-l11', lab: 'teleportation-lab', name: 'Teleportation' },
  { lesson: 'p07-l02', lab: 'mach-zehnder-lab', name: 'Mach-Zehnder' },
  { lesson: 'p08-l03', lab: 'grover-lab', name: 'Grover' },
  { lesson: 'p08-l06', lab: 'qft-clock-lab', name: 'QFT clock' },
  { lesson: 'p09-l03', lab: 'shor-15-lab', name: 'Shor N=15' },
  { lesson: 'p09-l06', lab: 'decoherence-lab', name: 'Decoherence' },
  { lesson: 'p11-l06', lab: 'surface-code-lab', name: 'Surface code' },
  { lesson: 'p12-l03', lab: 'dilution-fridge-lab', name: 'Dilution fridge' },
  { lesson: 'p12-l06', lab: 'ion-trap-lab', name: 'Ion trap' },
  { lesson: 'p13-l05', lab: 'transpiler-viz-lab', name: 'Transpiler viz' },
  { lesson: 'p14-l06', lab: 'crypto-toy-rsa-ecc-lab', name: 'RSA/ECC' },
  { lesson: 'p14-l14', lab: 'crypto-lattice-lamport-lab', name: 'Lattice/Lamport' }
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
          
          // Find the nearest preceding heading IN THE LESSON CONTENT (not page header)
          const headingAboveLab = await page.evaluate((labId) => {
            const labEl = document.getElementById(labId);
            if (!labEl) return null;
            
            // Find the lesson content container to stay within lesson boundaries
            const lessonContent = labEl.closest('.lesson-body, .lesson-content, article, main') || document.body;
            
            // Get all h2/h3 headings before the lab within lesson content
            const allHeadings = Array.from(lessonContent.querySelectorAll('h2, h3'));
            const labIndex = Array.from(lessonContent.querySelectorAll('*')).indexOf(labEl);
            
            // Find the last heading that appears before the lab in DOM order
            let nearestHeading = null;
            for (const heading of allHeadings) {
              const headingIndex = Array.from(lessonContent.querySelectorAll('*')).indexOf(heading);
              if (headingIndex < labIndex) {
                nearestHeading = heading;
              }
            }
            
            if (nearestHeading) {
              return {
                text: nearestHeading.textContent.trim(),
                top: nearestHeading.getBoundingClientRect().top,
                id: nearestHeading.id || ''
              };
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
          console.log(`${lesson} ${depth} ${vpName}: heading="${headingAboveLab.text.substring(0, 50)}..." distance=${Math.round(distance)}px`);
          
          // Additional assertion: ensure exactly one instance of this lab in DOM
          const labCount = await page.locator(`#${lab}`).count();
          expect(labCount).toBe(1);
        });
      }
    });
  }
}
