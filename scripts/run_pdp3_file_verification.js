const path = require('path');
const fs = require('fs');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/f323212d-9ed2-4e43-b49b-9ac5c7f200d3';
const outDir = path.resolve(__dirname, '../out');
const origHtmlFile = path.join(outDir, 'pdp-3.html');

// Read original HTML
let html = fs.readFileSync(origHtmlFile, 'utf8');

// Fix relative root paths for file:// protocol
const publicDir = path.resolve(__dirname, '../public').replace(/\\/g, '/');
html = html.replace(/src="\/curvd_assets\//g, `src="file:///${publicDir}/curvd_assets/`);
html = html.replace(/src="\/images\//g, `src="file:///${publicDir}/images/`);

// Find and inline all CSS files
const cssDir = path.join(outDir, '_next/static/css');
if (fs.existsSync(cssDir)) {
  const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
  let combinedCss = '';
  for (const f of cssFiles) {
    combinedCss += fs.readFileSync(path.join(cssDir, f), 'utf8') + '\n';
  }
  // Replace css link or inject in head
  html = html.replace('</head>', `<style>${combinedCss}</style></head>`);
}

// Write temporary preview file
const previewFile = path.join(outDir, 'pdp-3-preview.html');
fs.writeFileSync(previewFile, html, 'utf8');

async function main() {
  console.log('Loading local HTML preview with inlined CSS:', previewFile);
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 }
  });

  await page.goto('file:///' + previewFile.replace(/\\/g, '/'), { waitUntil: 'load' });
  await page.waitForTimeout(1000);

  // 1. Capture Loved By Women section (Screenshot 1)
  const lovedLocator = page.locator('#sb-loved-by-women');
  if (await lovedLocator.count() > 0) {
    await lovedLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const shot1 = path.join(ARTIFACTS_DIR, 'shot1_loved_by_women_verified.png');
    await lovedLocator.screenshot({ path: shot1 });
    console.log('Saved shot 1:', shot1);
  }

  // 2. Capture Capri Height Guide section (Screenshot 2)
  const heightLocator = page.locator('#sb-capri-height');
  if (await heightLocator.count() > 0) {
    await heightLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const shot2 = path.join(ARTIFACTS_DIR, 'shot2_precision_fit_verified.png');
    await heightLocator.screenshot({ path: shot2 });
    console.log('Saved shot 2:', shot2);
  }

  // 3. Closeup of 4 circular badges in Capri Height Guide
  const badgesLocator = page.locator('#sb-capri-height .grid');
  if (await badgesLocator.count() > 0) {
    const shot2Badges = path.join(ARTIFACTS_DIR, 'shot2_4_badges_closeup.png');
    await badgesLocator.screenshot({ path: shot2Badges });
    console.log('Saved shot 2 closeup:', shot2Badges);
  }

  // 4. Closeup of 4 feature icons in Loved By Women
  const featsLocator = page.locator('#sb-loved-by-women .sb-lw-feats');
  if (await featsLocator.count() > 0) {
    const shot1Feats = path.join(ARTIFACTS_DIR, 'shot1_4_features_closeup.png');
    await featsLocator.screenshot({ path: shot1Feats });
    console.log('Saved shot 1 closeup:', shot1Feats);
  }

  // 5. Cleanup preview file
  try {
    fs.unlinkSync(previewFile);
  } catch(e) {}

  await browser.close();
  console.log('Done capturing!');
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
