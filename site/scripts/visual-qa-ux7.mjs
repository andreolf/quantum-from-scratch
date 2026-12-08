#!/usr/bin/env node
/**
 * Visual QA for UX7: Take screenshots and verify layout measurements
 */
import { chromium } from 'playwright';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..', '..');
const qaDir = join(projectRoot, 'assets', 'qa', 'ux7');

// Ensure QA directory exists
if (!fs.existsSync(qaDir)) {
  fs.mkdirSync(qaDir, { recursive: true });
}

const BASE_URL = 'http://localhost:5173';

const testCases = [
  { lesson: 'p01-l01', depth: 'deeper', name: 'p01-l01-go-deeper' },
  { lesson: 'p03-l09', depth: 'standard', name: 'p03-l09-standard' }
];

const viewports = [
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 1024, height: 768 }
];

async function measureLayout(page) {
  return await page.evaluate(() => {
    const wrap = document.querySelector('.lesson > .wrap');
    const lessonBody = document.querySelector('.lesson-body');
    const rail = document.querySelector('.lesson-rail');
    
    if (!wrap || !lessonBody) {
      return { error: 'Elements not found' };
    }
    
    const viewportWidth = window.innerWidth;
    const bodyRect = lessonBody.getBoundingClientRect();
    const railRect = rail && rail.offsetHeight > 0 ? rail.getBoundingClientRect() : null;
    
    // Measure union bounding box (content + rail if visible)
    let unionLeft, unionRight;
    if (railRect) {
      // With rail: measure from content left to rail right
      unionLeft = bodyRect.left;
      unionRight = railRect.right;
    } else {
      // No rail: measure content column itself
      unionLeft = bodyRect.left;
      unionRight = bodyRect.right;
    }
    
    const leftMargin = unionLeft;
    const rightMargin = viewportWidth - unionRight;
    const marginDiff = Math.abs(leftMargin - rightMargin);
    
    // Calculate rail gap (if rail exists)
    const railGap = railRect ? railRect.left - bodyRect.right : null;
    
    return {
      viewportWidth,
      bodyLeft: bodyRect.left,
      bodyRight: bodyRect.right,
      bodyWidth: bodyRect.width,
      railVisible: !!railRect,
      railLeft: railRect ? railRect.left : null,
      railRight: railRect ? railRect.right : null,
      railWidth: railRect ? railRect.width : null,
      unionLeft,
      unionRight,
      leftMargin,
      rightMargin,
      marginDiff,
      railGap
    };
  });
}

async function runQA() {
  console.log('Starting UX7 Visual QA...\n');
  
  const browser = await chromium.launch();
  const results = [];
  
  for (const testCase of testCases) {
    console.log(`\nTesting ${testCase.name}:`);
    
    for (const viewport of viewports) {
      const page = await browser.newPage({ viewport });
      
      try {
        // Seed localStorage to skip onboarding and set depth level
        await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
        await page.evaluate((depth) => {
          localStorage.setItem('quantum-from-scratch', JSON.stringify({
            depthLevel: depth,
            completedLessons: {},
            quizScores: {},
            totalPoints: 0,
            streak: 0,
            lastVisit: Date.now(),
            certificates: [],
            skippedPhases: {}
          }));
          // Also dismiss onboarding
          localStorage.setItem('quantum-onboarding-dismissed', 'true');
        }, testCase.depth);
        
        // Navigate to lesson
        await page.goto(`${BASE_URL}/#/learn/${testCase.lesson}`, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('.lesson-body', { timeout: 10000 });
        
        // Wait for any inert overlays to be removed
        await page.waitForTimeout(500);
        
        // Switch to desired depth level if not already active
        const depthBtn = page.locator(`[data-depth="${testCase.depth}"]`);
        await depthBtn.waitFor({ state: 'visible', timeout: 5000 });
        
        const isActive = await depthBtn.evaluate(el => el.classList.contains('active'));
        if (!isActive) {
          await depthBtn.click({ force: true });
          await page.waitForTimeout(1000);
          await page.waitForSelector('.lesson-body', { timeout: 5000 });
        }
        
        // Take screenshot
        const screenshotPath = join(qaDir, `${testCase.name}-${viewport.width}w.png`);
        await page.screenshot({ path: screenshotPath, fullPage: false });
        
        // Measure layout
        const measurements = await measureLayout(page);
        
        // Verify constraints
        const checks = {
          leftMarginGte32: measurements.leftMargin >= 32,
          railGap56: measurements.railGap === null || Math.abs(measurements.railGap - 56) < 2,
          centeredWithin8px: measurements.marginDiff <= 8,
          noEdgeTouching: measurements.bodyLeft > 0 && measurements.bodyRight < viewport.width
        };
        
        const allPassed = Object.values(checks).every(v => v);
        
        console.log(`  ${viewport.width}x${viewport.height}:`);
        console.log(`    Left margin: ${measurements.leftMargin.toFixed(1)}px ${checks.leftMarginGte32 ? '✓' : '✗ FAIL'}`);
        if (measurements.railGap !== null) {
          console.log(`    Rail gap: ${measurements.railGap.toFixed(1)}px ${checks.railGap56 ? '✓' : '✗ FAIL'}`);
        }
        console.log(`    Centered: left=${measurements.leftMargin.toFixed(1)}px right=${measurements.rightMargin.toFixed(1)}px diff=${measurements.marginDiff.toFixed(1)}px ${checks.centeredWithin8px ? '✓' : '✗ FAIL'}`);
        console.log(`    No edge touching: ${checks.noEdgeTouching ? '✓' : '✗ FAIL'}`);
        console.log(`    Screenshot: ${screenshotPath}`);
        
        results.push({
          testCase: testCase.name,
          viewport: `${viewport.width}x${viewport.height}`,
          measurements,
          checks,
          passed: allPassed,
          screenshot: screenshotPath
        });
        
      } catch (error) {
        console.error(`    Error: ${error.message}`);
        results.push({
          testCase: testCase.name,
          viewport: `${viewport.width}x${viewport.height}`,
          error: error.message,
          passed: false
        });
      } finally {
        await page.close();
      }
    }
  }
  
  await browser.close();
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('SUMMARY');
  console.log('='.repeat(60));
  
  const totalTests = results.length;
  const passedTests = results.filter(r => r.passed).length;
  const failedTests = totalTests - passedTests;
  
  console.log(`Total: ${totalTests} tests`);
  console.log(`Passed: ${passedTests}`);
  console.log(`Failed: ${failedTests}`);
  
  if (failedTests > 0) {
    console.log('\nFailed tests:');
    results.filter(r => !r.passed).forEach(r => {
      console.log(`  - ${r.testCase} at ${r.viewport}`);
      if (r.error) {
        console.log(`    Error: ${r.error}`);
      } else if (r.checks) {
        Object.entries(r.checks).forEach(([check, passed]) => {
          if (!passed) console.log(`    ✗ ${check}`);
        });
      }
    });
  }
  
  // Save results
  const resultsPath = join(qaDir, 'measurements.json');
  fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));
  console.log(`\nResults saved to: ${resultsPath}`);
  
  return failedTests === 0;
}

runQA().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
