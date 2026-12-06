const path = require('path');
const fs = require('fs');
const http = require('http');
const { chromium } = require('../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa';
const OUT_DIR = path.resolve(__dirname, '../out');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff'
};

const server = http.createServer((req, res) => {
  let cleanUrl = req.url.split('?')[0];
  if (cleanUrl === '/' || cleanUrl === '') cleanUrl = '/pdp-3.html';
  let filePath = path.join(OUT_DIR, cleanUrl);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath = filePath + '.html';
  }
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    filePath = path.join(OUT_DIR, 'pdp-3.html');
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Access-Control-Allow-Origin': '*'
    });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(7790, '127.0.0.1', async () => {
  console.log('Verification server running on http://127.0.0.1:7790');

  try {
    const browser = await chromium.launch({
      channel: 'chrome',
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    // 1. Desktop Verification
    const context = await browser.newContext({
      viewport: { width: 1440, height: 950 },
      deviceScaleFactor: 2
    });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:7790/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Verify old section is removed
    const hasOldSection = await page.evaluate(() => {
      const txt = document.body.innerText;
      return txt.includes('4,973 Reviews') || txt.includes('Product reviews') && txt.includes('Store reviews');
    });
    console.log('Old reviews section present:', hasOldSection);

    // Find new section
    const newSectionLocator = page.locator('text="Nos Résultats Parlent d\'Eux-Mêmes"').locator('xpath=ancestor::section').first();
    await newSectionLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);

    const desktopPath = path.join(ARTIFACTS_DIR, 'rovena_reviews_built_desktop.png');
    await newSectionLocator.screenshot({ path: desktopPath });
    console.log('Saved rovena_reviews_built_desktop.png');

    // 2. Mobile Verification
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto('http://127.0.0.1:7790/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });
    await mobilePage.waitForTimeout(2000);

    const mobileSectionLocator = mobilePage.locator('text="Nos Résultats Parlent d\'Eux-Mêmes"').locator('xpath=ancestor::section').first();
    await mobileSectionLocator.scrollIntoViewIfNeeded();
    await mobilePage.waitForTimeout(1000);

    const mobilePath = path.join(ARTIFACTS_DIR, 'rovena_reviews_built_mobile.png');
    await mobileSectionLocator.screenshot({ path: mobilePath });
    console.log('Saved rovena_reviews_built_mobile.png');

    await browser.close();
  } catch (err) {
    console.error('Verification error:', err.message);
  } finally {
    server.close(() => {
      console.log('Server closed.');
      process.exit(0);
    });
  }
});
