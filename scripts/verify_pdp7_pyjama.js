const path = require('path');
const fs = require('fs');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/f323212d-9ed2-4e43-b49b-9ac5c7f200d3';
const outDir = path.resolve(__dirname, '../out');
const origHtmlFile = path.join(outDir, 'pdp-7.html');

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

const previewFile = path.join(outDir, 'pdp-7-pyjama-preview.html');
fs.writeFileSync(previewFile, html, 'utf8');

async function main() {
  console.log('Verifying PDP-7 pyjama changes...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 }
  });

  await page.goto('file:///' + previewFile.replace(/\\/g, '/'), { waitUntil: 'load' });
  await page.waitForTimeout(1000);

  // 1. Hero BuyBox section
  const heroSection = page.locator('h1:has-text("ENSEMBLE PYJAMA")').locator('xpath=ancestor::section[1]');
  if (await heroSection.count() > 0) {
    const p1 = path.join(ARTIFACTS_DIR, 'pdp7_hero_pyjama_verified.png');
    await heroSection.first().screenshot({ path: p1 });
    console.log('Saved Hero Buybox:', p1);
  }

  // 2. Details Tabs section
  const detailsTabSection = page.locator('text=LE MODÈLE').locator('xpath=ancestor::section[1]');
  if (await detailsTabSection.count() > 0) {
    await detailsTabSection.first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p2 = path.join(ARTIFACTS_DIR, 'pdp7_details_tabs_pyjama_verified.png');
    await detailsTabSection.first().screenshot({ path: p2 });
    console.log('Saved Details Tabs:', p2);
  }

  // 3. Comparison Table section
  const compSection = page.locator('#sb-cv-why-switch');
  if (await compSection.count() > 0) {
    await compSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p3 = path.join(ARTIFACTS_DIR, 'pdp7_comparison_table_pyjama_verified.png');
    await compSection.screenshot({ path: p3 });
    console.log('Saved Comparison Table:', p3);
  }

  // 4. FAQ section
  const faqSection = page.locator('text=Questions Fréquemment Posées').locator('xpath=ancestor::section[1]');
  if (await faqSection.count() > 0) {
    await faqSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const p4 = path.join(ARTIFACTS_DIR, 'pdp7_faq_pyjama_verified.png');
    await faqSection.screenshot({ path: p4 });
    console.log('Saved FAQ:', p4);
  }

  try {
    fs.unlinkSync(previewFile);
  } catch(e) {}

  await browser.close();
  console.log('PDP-7 pyjama verification complete!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
