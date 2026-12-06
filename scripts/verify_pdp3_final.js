const path = require('path');
const fs = require('fs');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/f323212d-9ed2-4e43-b49b-9ac5c7f200d3';
const outDir = path.resolve(__dirname, '../out');
const origHtmlFile = path.join(outDir, 'pdp-3.html');

let html = fs.readFileSync(origHtmlFile, 'utf8');
const publicDir = path.resolve(__dirname, '../public').replace(/\\/g, '/');
html = html.replace(/src="\/curvd_assets\//g, `src="file:///${publicDir}/curvd_assets/`);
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

const previewFile = path.join(outDir, 'pdp-3-final-preview.html');
fs.writeFileSync(previewFile, html, 'utf8');

async function main() {
  console.log('Verifying PDP-3 final changes...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 }
  });

  await page.goto('file:///' + previewFile.replace(/\\/g, '/'), { waitUntil: 'load' });
  await page.waitForTimeout(1000);

  // 1. DetailsTabs section (verify right video removed, rundown icon replaced)
  const detailsTabSection = page.locator('text=THE RUNDOWN').locator('xpath=ancestor::section[1]');
  if (await detailsTabSection.count() > 0) {
    await detailsTabSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p1 = path.join(ARTIFACTS_DIR, 'pdp3_details_tab_verified.png');
    await detailsTabSection.screenshot({ path: p1 });
    console.log('Saved details tabs:', p1);
  }

  // 2. LovedByWomen section (verify 4 customer cards replaced with jackets)
  const lovedLocator = page.locator('#sb-loved-by-women');
  if (await lovedLocator.count() > 0) {
    await lovedLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p2 = path.join(ARTIFACTS_DIR, 'pdp3_loved_by_women_verified.png');
    await lovedLocator.screenshot({ path: p2 });
    console.log('Saved loved by women:', p2);
  }

  // 3. CapriHeightGuide section (verify left model image replaced)
  const heightLocator = page.locator('#sb-capri-height');
  if (await heightLocator.count() > 0) {
    await heightLocator.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p3 = path.join(ARTIFACTS_DIR, 'pdp3_height_guide_verified.png');
    await heightLocator.screenshot({ path: p3 });
    console.log('Saved height guide:', p3);
  }

  try {
    fs.unlinkSync(previewFile);
  } catch(e) {}

  await browser.close();
  console.log('All screenshots captured successfully!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
