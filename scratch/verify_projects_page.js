const http = require('http');
const fs = require('fs');
const puppeteer = require('puppeteer');

async function testHttp() {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:3000/projects', (res) => {
      console.log('/projects status:', res.statusCode);
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log('Includes title:', data.includes('Engineering Digital Products'));
        console.log('Includes button:', data.includes('Start Your Project Inquiry'));
        console.log('Includes image:', data.includes('/assets/images/projects-hero-devices.png'));
        resolve(res.statusCode);
      });
    }).on('error', reject);
  });
}

async function takeScreenshots() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Desktop View
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/projects', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'scratch/projects_hero_desktop.png', fullPage: false });
  console.log('Saved scratch/projects_hero_desktop.png');

  // Check header on Home page
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'scratch/home_header_nav.png', clip: { x: 0, y: 0, width: 1440, height: 120 } });
  console.log('Saved scratch/home_header_nav.png');

  // Mobile View
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/projects', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'scratch/projects_hero_mobile.png', fullPage: false });
  console.log('Saved scratch/projects_hero_mobile.png');

  await browser.close();
  console.log('Puppeteer tests completed successfully!');
}

async function main() {
  await testHttp();
  await takeScreenshots();
  
  // Copy to artifacts
  const artDir = 'C:/Users/HP/.gemini/antigravity/brain/40aac945-9c50-401e-90b1-9e5a94c26f5a';
  fs.copyFileSync('scratch/projects_hero_desktop.png', `${artDir}/projects_hero_desktop.png`);
  fs.copyFileSync('scratch/projects_hero_mobile.png', `${artDir}/projects_hero_mobile.png`);
  fs.copyFileSync('scratch/home_header_nav.png', `${artDir}/home_header_nav.png`);
  console.log('Copied screenshots to artifact directory!');
}

main().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});
