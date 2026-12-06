const path = require('path');
const fs = require('fs');

const playwrightPath = path.resolve(__dirname, '../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');
const { chromium } = require(playwrightPath);

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/f323212d-9ed2-4e43-b49b-9ac5c7f200d3';
const outDir = path.resolve(__dirname, '../out');
const publicDir = path.resolve(__dirname, '../public').replace(/\\/g, '/');

const cssDir = path.join(outDir, '_next/static/css');
let combinedCss = '';
if (fs.existsSync(cssDir)) {
  const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
  for (const f of cssFiles) {
    combinedCss += fs.readFileSync(path.join(cssDir, f), 'utf8') + '\n';
  }
}

async function capturePage(pageName) {
  let html = fs.readFileSync(path.join(outDir, pageName + '.html'), 'utf8');
  html = html.replace(/src="\/curvd_assets\//g, `src="file:///${publicDir}/curvd_assets/`);
  html = html.replace(/src="\/images\//g, `src="file:///${publicDir}/images/`);
  html = html.replace('</head>', `<style>${combinedCss}</style></head>`);

  const previewFile = path.join(outDir, pageName + '-preview.html');
  fs.writeFileSync(previewFile, html, 'utf8');

  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto('file:///' + previewFile.replace(/\\/g, '/'), { waitUntil: 'load' });
  await page.waitForTimeout(1000);

  // Loved by women feats
  const feats = page.locator('#sb-loved-by-women .sb-lw-feats');
  if (await feats.count() > 0) {
    await feats.screenshot({ path: path.join(ARTIFACTS_DIR, pageName + '_feats.png') });
    console.log('Saved', pageName + '_feats.png');
  }

  // Capri height guide grid
  const badges = page.locator('#sb-capri-height .grid');
  if (await badges.count() > 0) {
    await badges.screenshot({ path: path.join(ARTIFACTS_DIR, pageName + '_badges.png') });
    console.log('Saved', pageName + '_badges.png');
  }

  await browser.close();
  try { fs.unlinkSync(previewFile); } catch(e) {}
}

(async () => {
  await capturePage('pdp-6');
  await capturePage('pdp-8');
})();
