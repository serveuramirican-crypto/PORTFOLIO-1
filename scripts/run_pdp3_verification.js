const http = require('http');
const fs = require('fs');
const path = require('path');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

const OUT_DIR = path.resolve(__dirname, '../out');
const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/f323212d-9ed2-4e43-b49b-9ac5c7f200d3';

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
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

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

const PORT = 3088;

server.listen(PORT, '127.0.0.1', async () => {
  console.log(`Server listening on http://127.0.0.1:${PORT}`);
  try {
    const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage({
      viewport: { width: 1440, height: 950 }
    });

    await page.goto(`http://127.0.0.1:${PORT}/pdp-3`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // 1. Capture Loved By Women section (Screenshot 1)
    const lovedLocator = page.locator('#sb-loved-by-women');
    await lovedLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const shot1 = path.join(ARTIFACTS_DIR, 'shot1_loved_by_women_verified.png');
    await lovedLocator.screenshot({ path: shot1 });
    console.log('Saved shot 1:', shot1);

    // Also zoom in on the 4 feature items in LovedByWomen
    const featsLocator = page.locator('#sb-loved-by-women .sb-lw-feats');
    if (await featsLocator.count() > 0) {
      const shot1Feats = path.join(ARTIFACTS_DIR, 'shot1_4_features_closeup.png');
      await featsLocator.screenshot({ path: shot1Feats });
      console.log('Saved shot 1 closeup:', shot1Feats);
    }

    // 2. Capture Capri Height Guide section (Screenshot 2)
    const heightLocator = page.locator('#sb-capri-height');
    await heightLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const shot2 = path.join(ARTIFACTS_DIR, 'shot2_precision_fit_verified.png');
    await heightLocator.screenshot({ path: shot2 });
    console.log('Saved shot 2:', shot2);

    // Also capture closeup of the 4 circular badges
    const badgesLocator = page.locator('#sb-capri-height .grid');
    if (await badgesLocator.count() > 0) {
      const shot2Badges = path.join(ARTIFACTS_DIR, 'shot2_4_badges_closeup.png');
      await badgesLocator.screenshot({ path: shot2Badges });
      console.log('Saved shot 2 closeup:', shot2Badges);
    }

    // 3. Capture Details Tabs
    const tabsLocator = page.locator('text=The Details').locator('xpath=ancestor::section[1]');
    if (await tabsLocator.count() > 0) {
      await tabsLocator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const shotTabs = path.join(ARTIFACTS_DIR, 'pdp3_tabs_verified.png');
      await tabsLocator.screenshot({ path: shotTabs });
      console.log('Saved tabs:', shotTabs);
    }

    // 4. Capture Why We Crafted This & Top 3 Reasons
    const whyLocator = page.locator('#sb-why-we-made-this');
    if (await whyLocator.count() > 0) {
      await whyLocator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const shotWhy = path.join(ARTIFACTS_DIR, 'pdp3_why_we_crafted_verified.png');
      await whyLocator.screenshot({ path: shotWhy });
      console.log('Saved why crafted:', shotWhy);
    }

    // 5. Capture Comparison Table
    const compLocator = page.locator('#sb-cv-why-switch');
    if (await compLocator.count() > 0) {
      await compLocator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      const shotComp = path.join(ARTIFACTS_DIR, 'pdp3_comparison_verified.png');
      await compLocator.screenshot({ path: shotComp });
      console.log('Saved comparison:', shotComp);
    }

    await browser.close();
    server.close();
    console.log('All verification captures completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error during test:', err);
    server.close();
    process.exit(1);
  }
});
