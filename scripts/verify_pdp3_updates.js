const http = require('http');
const fs = require('fs');
const path = require('path');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/f323212d-9ed2-4e43-b49b-9ac5c7f200d3';

async function main() {
  console.log('Launching browser to capture PDP-3...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox'] });
  
  // We can either connect to dev server on 3000 or start next start
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 }
  });

  try {
    await page.goto('http://localhost:3000/pdp-3', { waitUntil: 'networkidle', timeout: 30000 });
  } catch (e) {
    console.log('Could not connect to port 3000 directly:', e.message);
    await browser.close();
    return;
  }

  // 1. Screenshot Loved By Women section (Screenshot 1 fix)
  const lovedSection = page.locator('#sb-loved-by-women');
  if (await lovedSection.count() > 0) {
    await lovedSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const p1 = path.join(ARTIFACTS_DIR, 'pdp3_loved_by_women_verified.png');
    await lovedSection.screenshot({ path: p1 });
    console.log('Saved:', p1);
  }

  // 2. Screenshot Capri Height Guide section (Screenshot 2 fix)
  const heightSection = page.locator('#sb-capri-height');
  if (await heightSection.count() > 0) {
    await heightSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const p2 = path.join(ARTIFACTS_DIR, 'pdp3_precision_fit_verified.png');
    await heightSection.screenshot({ path: p2 });
    console.log('Saved:', p2);
  }

  // 3. Full page screenshot
  const pFull = path.join(ARTIFACTS_DIR, 'pdp3_full_page_verified.png');
  await page.screenshot({ path: pFull, fullPage: true });
  console.log('Saved full page:', pFull);

  await browser.close();
  console.log('Verification finished successfully!');
}

main().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});
