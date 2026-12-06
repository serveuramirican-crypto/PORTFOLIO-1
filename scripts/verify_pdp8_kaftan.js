const path = require('path');
const fs = require('fs');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/f323212d-9ed2-4e43-b49b-9ac5c7f200d3';
const outDir = path.resolve(__dirname, '../out');
const origHtmlFile = path.join(outDir, 'pdp-8.html');

let html = fs.readFileSync(origHtmlFile, 'utf8');
const publicDir = path.resolve(__dirname, '../public').replace(/\\/g, '/');
html = html.replace(/src="\/curvd_assets\//g, `src="file:///${publicDir}/curvd_assets/`);
html = html.replace(/src="\/bleame_assets\//g, `src="file:///${publicDir}/bleame_assets/`);
html = html.replace(/src="\/images\//g, `src="file:///${publicDir}/images/`);

const cssDir = path.join(outDir, '_next/static/css');
if (fs.existsSync(cssDir)) {
  const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
  let combinedCss = '';
  for (const f of cssFiles) {
    combinedCss += fs.readFileSync(path.join(cssDir, f), 'utf8') + '\n';
  }
  html = html.replace('</head>', `<style>${combinedCss}</style></head>`);
}

const previewFile = path.join(outDir, 'pdp-8-kaftan-preview.html');
fs.writeFileSync(previewFile, html, 'utf8');

async function main() {
  console.log('Verifying PDP-8 Kaftan updates...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 }
  });

  await page.goto('file:///' + previewFile.replace(/\\/g, '/'), { waitUntil: 'load' });
  await page.waitForTimeout(1000);

  // 1. Details Tabs section (Centered, video removed, new icon on LE MODÈLE)
  const detailsTabSection = page.locator('text=LE MODÈLE').locator('xpath=ancestor::section[1]');
  if (await detailsTabSection.count() > 0) {
    await detailsTabSection.first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p1 = path.join(ARTIFACTS_DIR, 'pdp8_details_tabs_centered_verified.png');
    await detailsTabSection.first().screenshot({ path: p1 });
    console.log('Saved Details Tabs Centered:', p1);
  }

  // 2. Loved By Women section (with descriptions under 4 icons)
  const lovedSection = page.locator('#sb-loved-by-women');
  if (await lovedSection.count() > 0) {
    await lovedSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p2 = path.join(ARTIFACTS_DIR, 'pdp8_loved_by_women_badges_verified.png');
    await lovedSection.screenshot({ path: p2 });
    console.log('Saved Loved By Women:', p2);
  }

  // 3. Capri / Height section (with new left image + descriptions under 4 icons)
  const heightSection = page.locator('#sb-capri-height');
  if (await heightSection.count() > 0) {
    await heightSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p3 = path.join(ARTIFACTS_DIR, 'pdp8_height_guide_model_badges_verified.png');
    await heightSection.screenshot({ path: p3 });
    console.log('Saved Capri Height Guide:', p3);
  }

  try {
    fs.unlinkSync(previewFile);
  } catch(e) {}

  await browser.close();
  console.log('PDP-8 verification complete!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
