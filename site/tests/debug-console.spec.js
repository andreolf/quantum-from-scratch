import { test } from '@playwright/test';

test('Check console', async ({ page }) => {
  const errors = [];
  const logs = [];
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    } else {
      logs.push(`[${msg.type()}] ${msg.text()}`);
    }
  });
  
  await page.goto('/#/learn/p10-l03');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(5000);
  
  console.log('=== CONSOLE LOGS ===');
  logs.forEach(log => console.log(log));
  
  console.log('\n=== CONSOLE ERRORS ===');
  if (errors.length > 0) {
    errors.forEach(err => console.log(err));
  } else {
    console.log('No errors!');
  }
  
  // Try to find the canvas
  const canvas = await page.locator('#decohere-canvas canvas').count();
  console.log(`\n=== Canvas count: ${canvas}`);
});
