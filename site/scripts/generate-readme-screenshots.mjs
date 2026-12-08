#!/usr/bin/env node
/**
 * Generate screenshots for README using Playwright
 */
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..', '..');
const assetsDir = join(projectRoot, 'assets', 'readme');

// Ensure assets directory exists
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const baseURL = 'http://localhost:4792/quantum-from-scratch/';

async function generateScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  
  // Set localStorage to skip onboarding
  await context.addInitScript(() => {
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true,
      depthLevel: 'standard',
      completedLessons: {},
      totalPoints: 0
    }));
  });
  
  // 1. Home hero at 1280
  console.log('Capturing home hero at 1280px...');
  const page1280 = await context.newPage();
  await page1280.setViewportSize({ width: 1280, height: 900 });
  await page1280.goto(baseURL);
  await page1280.waitForLoadState('networkidle');
  await page1280.waitForTimeout(2000); // Wait for hero to load
  
  await page1280.screenshot({
    path: join(assetsDir, 'hero-1280.png'),
    fullPage: false,
    clip: { x: 0, y: 0, width: 1280, height: 800 }
  });
  console.log('✓ Saved hero-1280.png');
  await page1280.close();
  
  // 2. Lesson with side rail at 1440
  console.log('Capturing lesson with rail at 1440px...');
  const page1440 = await context.newPage();
  await page1440.setViewportSize({ width: 1440, height: 900 });
  await page1440.goto(baseURL + '#/learn/p02-l06');
  await page1440.waitForLoadState('networkidle');
  await page1440.waitForTimeout(2000);
  
  await page1440.screenshot({
    path: join(assetsDir, 'lesson-rail-1440.png'),
    fullPage: false,
    clip: { x: 0, y: 0, width: 1440, height: 900 }
  });
  console.log('✓ Saved lesson-rail-1440.png');
  await page1440.close();
  
  // 3. 3D lab (Bloch sphere)
  console.log('Capturing 3D lab...');
  const pageLab = await context.newPage();
  await pageLab.setViewportSize({ width: 1280, height: 900 });
  await pageLab.goto(baseURL + '#/learn/p03-l09');
  await pageLab.waitForLoadState('networkidle');
  await pageLab.waitForTimeout(3000); // Wait for lab to load
  
  // Scroll to lab
  await pageLab.evaluate(() => {
    document.querySelector('#bloch-canvas')?.scrollIntoView({ block: 'center' });
  });
  await pageLab.waitForTimeout(500);
  
  await pageLab.screenshot({
    path: join(assetsDir, 'lab-3d.png'),
    fullPage: false,
    clip: { x: 0, y: 200, width: 1280, height: 700 }
  });
  console.log('✓ Saved lab-3d.png');
  await pageLab.close();
  
  // 4. Phone view at 390
  console.log('Capturing mobile view at 390px...');
  const page390 = await context.newPage();
  await page390.setViewportSize({ width: 390, height: 844 });
  await page390.goto(baseURL);
  await page390.waitForLoadState('networkidle');
  await page390.waitForTimeout(2000);
  
  await page390.screenshot({
    path: join(assetsDir, 'mobile-390.png'),
    fullPage: false,
    clip: { x: 0, y: 0, width: 390, height: 844 }
  });
  console.log('✓ Saved mobile-390.png');
  await page390.close();
  
  // 5. Generate banner using HTML
  console.log('Generating banner...');
  const bannerPage = await context.newPage();
  await bannerPage.setViewportSize({ width: 1280, height: 640 });
  await bannerPage.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;700&display=swap');
        body {
          margin: 0;
          padding: 0;
          background: #000;
          font-family: Archivo, sans-serif;
          overflow: hidden;
        }
        .banner {
          width: 1280px;
          height: 640px;
          background: #000;
          position: relative;
          display: flex;
          align-items: center;
          padding: 0 80px;
        }
        .left {
          flex: 1;
        }
        h1 {
          font-size: 96px;
          font-weight: 700;
          margin: 0;
          line-height: 1.1;
        }
        .quantum {
          color: #fff;
        }
        .from-scratch {
          color: #EEFF41;
        }
        .subtitle {
          font-size: 32px;
          color: #fff;
          margin: 40px 0 0 0;
          font-weight: 400;
        }
        .stats {
          font-size: 24px;
          color: #EEFF41;
          margin-top: 60px;
          font-weight: 400;
        }
        .sphere {
          width: 360px;
          height: 360px;
          position: relative;
        }
        .sphere-circle {
          width: 100%;
          height: 100%;
          border: 3px solid #2a2a2a;
          border-radius: 50%;
          position: relative;
        }
        .meridian {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 2px solid #2a2a2a;
          border-radius: 50%;
          top: 0;
          left: 0;
        }
        .meridian:nth-child(2) { transform: rotateY(60deg); }
        .meridian:nth-child(3) { transform: rotateY(120deg); }
        .axis {
          position: absolute;
          background: #2a2a2a;
        }
        .axis-v {
          width: 3px;
          height: 420px;
          top: -30px;
          left: 50%;
          margin-left: -1.5px;
        }
        .axis-h {
          height: 3px;
          width: 420px;
          left: -30px;
          top: 50%;
          margin-top: -1.5px;
        }
        .vector {
          position: absolute;
          width: 4px;
          height: 190px;
          background: #EEFF41;
          top: 50%;
          left: 50%;
          transform-origin: bottom center;
          transform: translate(-50%, -100%) rotate(-35deg);
        }
        .vector::after {
          content: '';
          position: absolute;
          top: -10px;
          left: 50%;
          margin-left: -8px;
          width: 0;
          height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-bottom: 15px solid #EEFF41;
        }
      </style>
    </head>
    <body>
      <div class="banner">
        <div class="left">
          <h1>
            <div class="quantum">Quantum</div>
            <div class="from-scratch">from Scratch</div>
          </h1>
          <div class="subtitle">Learn quantum computing from first principles</div>
          <div class="stats">120 lessons • 10 phases • Interactive 3D labs</div>
        </div>
        <div class="sphere">
          <div class="sphere-circle">
            <div class="meridian"></div>
            <div class="meridian"></div>
            <div class="meridian"></div>
            <div class="axis axis-v"></div>
            <div class="axis axis-h"></div>
            <div class="vector"></div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
  await bannerPage.waitForTimeout(500);
  await bannerPage.screenshot({
    path: join(assetsDir, 'banner.png'),
    fullPage: false
  });
  console.log('✓ Saved banner.png');
  await bannerPage.close();
  
  // 6. Generate curriculum
  console.log('Generating curriculum...');
  const curriculumPage = await context.newPage();
  await curriculumPage.setViewportSize({ width: 1400, height: 1600 });
  
  const courseIndex = JSON.parse(
    fs.readFileSync(join(projectRoot, 'site', 'public', 'course-index.json'), 'utf-8')
  );
  
  const phasesHTML = courseIndex.phases.map((phase, i) => `
    <div class="phase">
      <div class="phase-number">Phase ${phase.id}</div>
      <div class="phase-title">${phase.title}</div>
      <div class="phase-count">${phase.lessonCount} lessons</div>
    </div>
    ${i < courseIndex.phases.length - 1 ? '<div class="arrow">↓</div>' : ''}
  `).join('');
  
  await curriculumPage.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;700&display=swap');
        body {
          margin: 0;
          padding: 60px;
          background: #000;
          font-family: Archivo, sans-serif;
        }
        h1 {
          color: #fff;
          text-align: center;
          font-size: 48px;
          margin-bottom: 60px;
        }
        .phase {
          background: #1a1a1a;
          border: 2px solid #EEFF41;
          border-radius: 8px;
          padding: 30px;
          margin-bottom: 20px;
          display: grid;
          grid-template-columns: auto 1fr auto;
          gap: 20px;
          align-items: center;
        }
        .phase-number {
          color: #EEFF41;
          font-size: 28px;
          font-weight: 700;
        }
        .phase-title {
          color: #fff;
          font-size: 24px;
          font-weight: 700;
        }
        .phase-count {
          color: #EEFF41;
          font-size: 20px;
        }
        .arrow {
          text-align: center;
          font-size: 36px;
          color: #EEFF41;
          margin: 10px 0;
        }
      </style>
    </head>
    <body>
      <h1>Curriculum Roadmap</h1>
      ${phasesHTML}
    </body>
    </html>
  `);
  await curriculumPage.waitForTimeout(500);
  await curriculumPage.screenshot({
    path: join(assetsDir, 'curriculum.png'),
    fullPage: true
  });
  console.log('✓ Saved curriculum.png');
  await curriculumPage.close();
  
  await browser.close();
  console.log('✅ All screenshots generated');
}

// Check if server is running
import { exec } from 'child_process';
import { promisify } from 'util';
const execAsync = promisify(exec);

async function checkServer() {
  try {
    const response = await fetch(baseURL);
    return response.ok;
  } catch {
    return false;
  }
}

(async () => {
  const serverRunning = await checkServer();
  if (!serverRunning) {
    console.error('Error: Development server not running at', baseURL);
    console.error('Please run `npm run preview` in the site directory first.');
    process.exit(1);
  }
  
  await generateScreenshots();
})();
