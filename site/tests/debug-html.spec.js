import { test } from '@playwright/test';

test('Check HTML structure', async ({ page }) => {
  await page.goto('/#/learn/p10-l03');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Get the full HTML of the lesson
  const lessonHTML = await page.locator('.lesson').innerHTML();
  console.log('=== LESSON HTML (first 2000 chars) ===');
  console.log(lessonHTML.substring(0, 2000));
  
  // Check for lesson-labs div
  const lessonLabs = await page.locator('.lesson-labs').count();
  console.log(`\n=== lesson-labs divs: ${lessonLabs}`);
  
  if (lessonLabs > 0) {
    const labsHTML = await page.locator('.lesson-labs').innerHTML();
    console.log('=== lesson-labs HTML ===');
    console.log(labsHTML.substring(0, 1000));
  }
  
  // Check for decoherence-lab
  const decoherenceLab = await page.locator('#decoherence-lab').count();
  console.log(`\n=== decoherence-lab divs: ${decoherenceLab}`);
  
  if (decoherenceLab > 0) {
    const labHTML = await page.locator('#decoherence-lab').first().innerHTML();
    console.log('=== First decoherence-lab HTML (first 500 chars) ===');
    console.log(labHTML.substring(0, 500));
  }
});
