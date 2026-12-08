#!/usr/bin/env node
/**
 * Generate visual assets for README:
 * - banner.png: Hero banner with title and Bloch sphere
 * - curriculum.png: Visual curriculum roadmap
 */
import { createCanvas, registerFont, loadImage } from 'canvas';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');
const assetsDir = join(projectRoot, 'assets', 'readme');

// Ensure assets directory exists
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Colors from brand
const BLACK = '#000000';
const HIGHLIGHT = '#EEFF41';
const GRAY_1 = '#1a1a1a';
const GRAY_2 = '#2a2a2a';
const WHITE = '#ffffff';

/**
 * Generate banner.png (1280x640)
 */
async function generateBanner() {
  const canvas = createCanvas(1280, 640);
  const ctx = canvas.getContext('2d');
  
  // Black background
  ctx.fillStyle = BLACK;
  ctx.fillRect(0, 0, 1280, 640);
  
  // Title - Quantum from Scratch
  ctx.fillStyle = WHITE;
  ctx.font = 'bold 96px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Quantum', 80, 200);
  
  ctx.fillStyle = HIGHLIGHT;
  ctx.fillText('from Scratch', 80, 320);
  
  // Subtitle
  ctx.fillStyle = WHITE;
  ctx.font = '32px sans-serif';
  ctx.fillText('Learn quantum computing from first principles', 80, 400);
  
  // Stats
  ctx.font = '24px sans-serif';
  ctx.fillStyle = HIGHLIGHT;
  ctx.fillText('120 lessons • 10 phases • Interactive 3D labs', 80, 480);
  
  // Simple Bloch sphere visualization (circle with axes)
  const sphereX = 1000;
  const sphereY = 320;
  const sphereR = 180;
  
  // Sphere wireframe
  ctx.strokeStyle = GRAY_2;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sphereX, sphereY, sphereR, 0, Math.PI * 2);
  ctx.stroke();
  
  // Meridians
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.ellipse(sphereX, sphereY, sphereR * Math.cos(angle), sphereR, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  // Axes
  ctx.strokeStyle = GRAY_2;
  ctx.lineWidth = 3;
  
  // Z axis (vertical)
  ctx.beginPath();
  ctx.moveTo(sphereX, sphereY - sphereR - 20);
  ctx.lineTo(sphereX, sphereY + sphereR + 20);
  ctx.stroke();
  
  // X axis (horizontal)
  ctx.beginPath();
  ctx.moveTo(sphereX - sphereR - 20, sphereY);
  ctx.lineTo(sphereX + sphereR + 20, sphereY);
  ctx.stroke();
  
  // State vector (yellow arrow)
  ctx.strokeStyle = HIGHLIGHT;
  ctx.fillStyle = HIGHLIGHT;
  ctx.lineWidth = 4;
  
  const arrowX = sphereX + sphereR * 0.7;
  const arrowY = sphereY - sphereR * 0.5;
  
  ctx.beginPath();
  ctx.moveTo(sphereX, sphereY);
  ctx.lineTo(arrowX, arrowY);
  ctx.stroke();
  
  // Arrowhead
  const headlen = 15;
  const angle = Math.atan2(arrowY - sphereY, arrowX - sphereX);
  ctx.beginPath();
  ctx.moveTo(arrowX, arrowY);
  ctx.lineTo(arrowX - headlen * Math.cos(angle - Math.PI / 6), arrowY - headlen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(arrowX - headlen * Math.cos(angle + Math.PI / 6), arrowY - headlen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  
  // Save
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(join(assetsDir, 'banner.png'), buffer);
  console.log('✓ Generated banner.png (1280x640)');
}

/**
 * Generate curriculum.png - roadmap visualization
 */
async function generateCurriculum() {
  const courseIndex = JSON.parse(
    fs.readFileSync(join(projectRoot, 'site', 'public', 'course-index.json'), 'utf-8')
  );
  
  const phases = courseIndex.phases;
  const canvas = createCanvas(1400, 1600);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = BLACK;
  ctx.fillRect(0, 0, 1400, 1600);
  
  // Title
  ctx.fillStyle = WHITE;
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Curriculum Roadmap', 700, 70);
  
  // Draw phases as a vertical flow
  const startY = 140;
  const phaseHeight = 130;
  const phaseWidth = 1200;
  const phaseX = 100;
  
  phases.forEach((phase, i) => {
    const y = startY + i * phaseHeight;
    
    // Phase box
    ctx.fillStyle = GRAY_1;
    ctx.fillRect(phaseX, y, phaseWidth, 100);
    
    // Border
    ctx.strokeStyle = HIGHLIGHT;
    ctx.lineWidth = 2;
    ctx.strokeRect(phaseX, y, phaseWidth, 100);
    
    // Phase number
    ctx.fillStyle = HIGHLIGHT;
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Phase ${phase.id}`, phaseX + 30, y + 40);
    
    // Phase title
    ctx.fillStyle = WHITE;
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(phase.title, phaseX + 30, y + 72);
    
    // Lesson count
    ctx.font = '20px sans-serif';
    ctx.fillStyle = HIGHLIGHT;
    ctx.textAlign = 'right';
    ctx.fillText(`${phase.lessonCount} lessons`, phaseX + phaseWidth - 30, y + 56);
    
    // Arrow to next phase
    if (i < phases.length - 1) {
      ctx.strokeStyle = HIGHLIGHT;
      ctx.fillStyle = HIGHLIGHT;
      ctx.lineWidth = 3;
      
      const arrowY = y + 110;
      ctx.beginPath();
      ctx.moveTo(700, arrowY);
      ctx.lineTo(700, arrowY + 20);
      ctx.stroke();
      
      // Arrowhead
      ctx.beginPath();
      ctx.moveTo(700, arrowY + 20);
      ctx.lineTo(690, arrowY + 10);
      ctx.lineTo(710, arrowY + 10);
      ctx.closePath();
      ctx.fill();
    }
  });
  
  // Save
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(join(assetsDir, 'curriculum.png'), buffer);
  console.log('✓ Generated curriculum.png (1400x1600)');
}

// Run generators
(async () => {
  try {
    await generateBanner();
    await generateCurriculum();
    console.log('✅ All README assets generated');
  } catch (err) {
    console.error('Error generating assets:', err);
    process.exit(1);
  }
})();
