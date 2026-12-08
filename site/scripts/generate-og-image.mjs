import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { writeFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 1200px;
      height: 630px;
      background: #000;
      color: #fff;
      font-family: 'Archivo', sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .container {
      display: flex;
      align-items: center;
      gap: 80px;
      padding: 80px;
    }
    .text {
      flex: 1;
    }
    h1 {
      font-size: 72px;
      font-weight: 700;
      line-height: 1.1;
      margin-bottom: 20px;
    }
    .highlight {
      color: #EEFF41;
    }
    .tagline {
      font-size: 32px;
      font-weight: 400;
      color: #ccc;
    }
    .bloch {
      flex-shrink: 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="text">
      <h1>Quantum<br>from <span class="highlight">Scratch</span></h1>
      <div class="tagline">Learn quantum computing<br>from first principles</div>
    </div>
    <div class="bloch">
      <svg width="350" height="350" viewBox="-120 -120 240 240" xmlns="http://www.w3.org/2000/svg">
        <!-- Bloch sphere outline -->
        <circle cx="0" cy="0" r="100" fill="none" stroke="#EEFF41" stroke-width="2" opacity="0.3"/>
        
        <!-- Equator -->
        <ellipse cx="0" cy="0" rx="100" ry="30" fill="none" stroke="#EEFF41" stroke-width="1" opacity="0.2"/>
        
        <!-- Meridian -->
        <ellipse cx="0" cy="0" rx="30" ry="100" fill="none" stroke="#EEFF41" stroke-width="1" opacity="0.2"/>
        
        <!-- Axes -->
        <line x1="-110" y1="0" x2="110" y2="0" stroke="#fff" stroke-width="1" opacity="0.3"/>
        <line x1="0" y1="-110" x2="0" y2="110" stroke="#fff" stroke-width="1" opacity="0.3"/>
        
        <!-- Z axis (vertical) -->
        <line x1="0" y1="-100" x2="0" y2="100" stroke="#EEFF41" stroke-width="2"/>
        <circle cx="0" cy="-100" r="4" fill="#EEFF41"/>
        <circle cx="0" cy="100" r="4" fill="#EEFF41"/>
        
        <!-- State vector -->
        <line x1="0" y1="0" x2="50" y2="-80" stroke="#EEFF41" stroke-width="3"/>
        <circle cx="50" cy="-80" r="6" fill="#EEFF41"/>
        
        <!-- Labels -->
        <text x="0" y="-115" text-anchor="middle" fill="#fff" font-size="16" font-family="Archivo">|0⟩</text>
        <text x="0" y="130" text-anchor="middle" fill="#fff" font-size="16" font-family="Archivo">|1⟩</text>
        <text x="60" y="-85" text-anchor="start" fill="#EEFF41" font-size="16" font-family="Archivo">|ψ⟩</text>
      </svg>
    </div>
  </div>
</body>
</html>
`;

async function generateImage() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  
  await page.setContent(html);
  await page.waitForTimeout(1000);
  
  const screenshot = await page.screenshot({ type: 'png' });
  const outputPath = join(__dirname, '..', 'public', 'og-image.png');
  writeFileSync(outputPath, screenshot);
  
  console.log(`✓ Generated og-image.png (1200x630) at ${outputPath}`);
  
  await browser.close();
}

generateImage().catch(console.error);
