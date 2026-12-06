const path = require('path');
const fs = require('fs');
const http = require('http');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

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

server.listen(7792, '127.0.0.1', async () => {
  console.log('Verification server running on http://127.0.0.1:7792');

  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox'] });

  try {
    // 1. Desktop verification
    const desktopPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    console.log('Navigating to http://127.0.0.1:7792/pdp-3 (Desktop)...');
    await desktopPage.goto('http://127.0.0.1:7792/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });

    const faqHeading = desktopPage.locator('h2:has-text("Frequently Asked Questions")').first();
    await faqHeading.waitFor({ state: 'visible', timeout: 15000 });
    await faqHeading.scrollIntoViewIfNeeded();
    await desktopPage.waitForTimeout(500);

    const faqSection = desktopPage.locator('section:has(h2:has-text("Frequently Asked Questions"))').first();

    const desktopShotPath = path.join(ARTIFACTS_DIR, 'metabolae_faq_built_desktop.png');
    await faqSection.screenshot({ path: desktopShotPath });
    console.log(`Desktop FAQ screenshot saved: ${desktopShotPath}`);

    // Click to open the first question
    const firstBtn = faqSection.locator('button').first();
    await firstBtn.click();
    await desktopPage.waitForTimeout(400);

    const desktopExpandedPath = path.join(ARTIFACTS_DIR, 'metabolae_faq_built_desktop_expanded.png');
    await faqSection.screenshot({ path: desktopExpandedPath });
    console.log(`Desktop FAQ expanded screenshot saved: ${desktopExpandedPath}`);
    await desktopPage.close();

    // 2. Mobile verification
    const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
    console.log('Navigating to http://127.0.0.1:7792/pdp-3 (Mobile)...');
    await mobilePage.goto('http://127.0.0.1:7792/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });

    const mobileFaqHeading = mobilePage.locator('h2:has-text("Frequently Asked Questions")').first();
    await mobileFaqHeading.waitFor({ state: 'visible', timeout: 15000 });
    await mobileFaqHeading.scrollIntoViewIfNeeded();
    await mobilePage.waitForTimeout(500);

    const mobileFaqSection = mobilePage.locator('section:has(h2:has-text("Frequently Asked Questions"))').first();

    const mobileShotPath = path.join(ARTIFACTS_DIR, 'metabolae_faq_built_mobile.png');
    await mobileFaqSection.screenshot({ path: mobileShotPath });
    console.log(`Mobile FAQ screenshot saved: ${mobileShotPath}`);

    // Open first question on mobile
    const mobileFirstBtn = mobileFaqSection.locator('button').first();
    await mobileFirstBtn.click();
    await mobilePage.waitForTimeout(400);

    const mobileExpandedPath = path.join(ARTIFACTS_DIR, 'metabolae_faq_built_mobile_expanded.png');
    await mobileFaqSection.screenshot({ path: mobileExpandedPath });
    console.log(`Mobile FAQ expanded screenshot saved: ${mobileExpandedPath}`);
    await mobilePage.close();

    console.log('Metabolae FAQ screenshots captured and verified successfully!');
  } catch (err) {
    console.error('Error during FAQ verification:', err);
    process.exit(1);
  } finally {
    await browser.close();
    server.close();
    process.exit(0);
  }
});
