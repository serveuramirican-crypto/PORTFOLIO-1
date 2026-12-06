const path = require('path');
const fs = require('fs');
const { chromium } = require('../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa';

(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 950 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });
  const page = await context.newPage();

  // Login
  await page.goto('https://www.gorillareign.site/login', { waitUntil: 'networkidle' });
  await page.fill('input[type="email"]', 'fassihbilal28@gmail.com');
  await page.fill('input[type="password"]', '123');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);

  // Navigate to offer
  await page.goto('https://www.gorillareign.site/admin/cod/offers/buy-more-save-more/c73ed0f9-a08e-4197-920a-090cf462e667', { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(4000);

  // Look for the preview cards
  // Click on the 2nd card (DISVITAS B)
  const cardB = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('*')).filter(el => el.innerText && el.innerText.includes('DISVITAS B') && el.classList && el.classList.contains('cursor-pointer'));
    if (cards.length > 0) {
      cards[0].click();
      return true;
    }
    return false;
  });

  console.log('Clicked card B:', cardB);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'cobra_preview_tier2_clicked.png') });

  // Get outerHTML of preview when tier 2 is active
  const previewHtmlTier2 = await page.evaluate(() => {
    const el = document.querySelector('.w-full.bg-white.rounded-3xl.p-5');
    return el ? el.outerHTML : null;
  });
  if (previewHtmlTier2) {
    fs.writeFileSync('scripts/cobra_preview_tier2.html', previewHtmlTier2, 'utf8');
  }

  // Click on the 3rd card (DISVITAS C)
  const cardC = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('*')).filter(el => el.innerText && el.innerText.includes('DISVITAS C') && el.classList && el.classList.contains('cursor-pointer'));
    if (cards.length > 0) {
      cards[0].click();
      return true;
    }
    return false;
  });
  console.log('Clicked card C:', cardC);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'cobra_preview_tier3_clicked.png') });

  const previewHtmlTier3 = await page.evaluate(() => {
    const el = document.querySelector('.w-full.bg-white.rounded-3xl.p-5');
    return el ? el.outerHTML : null;
  });
  if (previewHtmlTier3) {
    fs.writeFileSync('scripts/cobra_preview_tier3.html', previewHtmlTier3, 'utf8');
  }

  await browser.close();
  console.log('Done capturing tiers interaction!');
})();
