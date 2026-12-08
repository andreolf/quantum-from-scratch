import { test } from '@playwright/test';

test('Debug L10 lab DOM', async ({ page }) => {
  await page.goto('/#/learn/p10-l03');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  // Check what divs exist
  const labDivs = await page.locator('[id$="-lab"]').all();
  console.log(`Found ${labDivs.length} lab divs`);
  
  for (const div of labDivs) {
    const id = await div.getAttribute('id');
    const isVisible = await div.isVisible();
    const innerHTML = await div.innerHTML();
    console.log(`Lab div: ${id}, visible: ${isVisible}, innerHTML length: ${innerHTML.length}`);
    console.log(`First 200 chars: ${innerHTML.substring(0, 200)}`);
  }
  
  // Check for canvas specifically
  const canvas = await page.locator('#decohere-canvas').count();
  console.log(`decohere-canvas divs: ${canvas}`);
  
  if (canvas > 0) {
    const canvasDiv = page.locator('#decohere-canvas');
    const canvasHTML = await canvasDiv.innerHTML();
    console.log(`decohere-canvas innerHTML: ${canvasHTML}`);
    
    const canvasChildren = await page.locator('#decohere-canvas > *').all();
    console.log(`decohere-canvas has ${canvasChildren.length} children`);
    
    for (const child of canvasChildren) {
      const tagName = await child.evaluate(el => el.tagName);
      console.log(`Child: ${tagName}`);
    }
  }
  
  // Check console errors
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  
  await page.waitForTimeout(1000);
  
  if (errors.length > 0) {
    console.log('Console errors:');
    errors.forEach(err => console.log(err));
  }
});
