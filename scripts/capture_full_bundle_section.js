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

server.listen(7795, '127.0.0.1', async () => {
  try {
    const browser = await chromium.launch({
      channel: 'chrome',
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    // Desktop
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1600 },
      deviceScaleFactor: 2
    });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:7795/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    const bundleSection = page.locator('div.w-full.flex.flex-col.font-sans.pt-1').first();
    await bundleSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);

    const screenshotDesktop = path.join(ARTIFACTS_DIR, 'bundle_with_restored_fields_desktop.png');
    await bundleSection.screenshot({ path: screenshotDesktop });
    console.log('Saved bundle_with_restored_fields_desktop.png');

    // Mobile
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 1200 },
      deviceScaleFactor: 2
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto('http://127.0.0.1:7795/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });
    await mobilePage.waitForTimeout(2000);

    // Scroll right to the reassurance and guarantee blocks under bundle
    const mobileBundle = mobilePage.locator('div.w-full.flex.flex-col.font-sans.pt-1').first();
    await mobileBundle.scrollIntoViewIfNeeded();
    await mobilePage.waitForTimeout(1000);

    const screenshotMobile = path.join(ARTIFACTS_DIR, 'bundle_with_restored_fields_mobile.png');
    await mobileBundle.screenshot({ path: screenshotMobile });
    console.log('Saved bundle_with_restored_fields_mobile.png');

    await browser.close();
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    server.close(() => {
      console.log('Server closed.');
      process.exit(0);
    });
  }
});
