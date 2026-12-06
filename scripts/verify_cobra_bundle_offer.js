const path = require('path');
const fs = require('fs');
const http = require('http');
const { chromium } = require('../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa';

// Start a local test server for the verification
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
  if (cleanUrl === '/' || cleanUrl === '') {
    cleanUrl = '/pdp-3.html';
  }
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

server.listen(7788, '127.0.0.1', async () => {
  console.log('Test verification server running on http://127.0.0.1:7788');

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

    console.log('Navigating to http://127.0.0.1:7788/pdp-3 ...');
    await page.goto('http://127.0.0.1:7788/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Scroll to bundle offer
    const bundleOfferEl = await page.evaluate(() => {
      const el = document.querySelector('.w-full.bg-white.rounded-3xl.p-5');
      if (el) {
        el.scrollIntoView({ behavior: 'instant', block: 'center' });
        return true;
      }
      return false;
    });

    console.log('Found bundle offer in DOM:', bundleOfferEl);
    await page.waitForTimeout(1000);

    // 1. Desktop screenshot of Tier A active
    const offerLocator = page.locator('.w-full.bg-white.rounded-3xl.p-5').first();
    const screenshotDesktopPath = path.join(ARTIFACTS_DIR, 'cobra_bundle_offer_built_desktop.png');
    await offerLocator.screenshot({ path: screenshotDesktopPath });
    console.log('Saved cobra_bundle_offer_built_desktop.png');

    // Also take full right column screenshot
    const heroRightCol = page.locator('section:has(.w-full.bg-white.rounded-3xl.p-5)').first();
    const screenshotRightColPath = path.join(ARTIFACTS_DIR, 'cobra_hero_right_col.png');
    await heroRightCol.screenshot({ path: screenshotRightColPath });
    console.log('Saved cobra_hero_right_col.png');

    // 2. Click Tier B (DISVITAS B)
    console.log('Clicking Tier B...');
    await page.click('text="DISVITAS B"');
    await page.waitForTimeout(1000);
    const screenshotTierBPath = path.join(ARTIFACTS_DIR, 'cobra_bundle_offer_tier_b_built.png');
    await offerLocator.screenshot({ path: screenshotTierBPath });
    console.log('Saved cobra_bundle_offer_tier_b_built.png');

    // 3. Click Tier C (DISVITAS C)
    console.log('Clicking Tier C...');
    await page.click('text="DISVITAS C"');
    await page.waitForTimeout(1000);
    const screenshotTierCPath = path.join(ARTIFACTS_DIR, 'cobra_bundle_offer_tier_c_built.png');
    await offerLocator.screenshot({ path: screenshotTierCPath });
    console.log('Saved cobra_bundle_offer_tier_c_built.png');

    // 4. Mobile Viewport Verification
    console.log('Testing mobile viewport (390x844)...');
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto('http://127.0.0.1:7788/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });
    await mobilePage.waitForTimeout(2000);

    const mobileOfferLocator = mobilePage.locator('.w-full.bg-white.rounded-3xl.p-5').first();
    await mobileOfferLocator.scrollIntoViewIfNeeded();
    await mobilePage.waitForTimeout(1000);

    const screenshotMobilePath = path.join(ARTIFACTS_DIR, 'cobra_bundle_offer_built_mobile.png');
    await mobileOfferLocator.screenshot({ path: screenshotMobilePath });
    console.log('Saved cobra_bundle_offer_built_mobile.png');

    await browser.close();
  } catch (err) {
    console.error('Verification error:', err.message);
  } finally {
    server.close(() => {
      console.log('Verification server closed.');
      process.exit(0);
    });
  }
});
