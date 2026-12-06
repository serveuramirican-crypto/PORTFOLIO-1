const path = require('path');
const fs = require('fs');
const { chromium } = require('../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa';

(async () => {
  console.log('Launching browser to capture COBRA bundle offer...');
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

  const targetUrl = 'https://www.gorillareign.site/admin/cod/offers/buy-more-save-more/c73ed0f9-a08e-4197-920a-090cf462e667';
  console.log(`Navigating to ${targetUrl}...`);

  await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 }).catch(e => {
    console.log('goto error or timeout, continuing:', e.message);
  });

  console.log('Current URL after navigation:', page.url());

  // Check if we are on a login page
  const isLoginPage = page.url().includes('login') || (await page.$('input[type="password"]')) !== null;
  if (isLoginPage) {
    console.log('Login page detected! Attempting to log in...');
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'cobra_login_screen.png') });

    // Look for email input
    const emailInput = await page.$('input[type="email"], input[name="email"], input[placeholder*="email" i], input[type="text"]');
    if (emailInput) {
      console.log('Found email input, typing credentials...');
      await emailInput.fill('fassihbilal28@gmail.com');
    }

    const passwordInput = await page.$('input[type="password"]');
    if (passwordInput) {
      console.log('Found password input, typing password...');
      await passwordInput.fill('123');
    }

    // Submit form
    const submitBtn = await page.$('button[type="submit"], input[type="submit"], button:has-text("Se connecter"), button:has-text("Connexion"), button:has-text("Login"), button:has-text("Sign in")');
    if (submitBtn) {
      console.log('Clicking submit button...');
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle', timeout: 30000 }).catch(e => console.log('Navigation wait info:', e.message)),
        submitBtn.click()
      ]);
    } else {
      console.log('Pressing Enter to submit...');
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle', timeout: 30000 }).catch(e => console.log('Navigation wait info:', e.message)),
        page.keyboard.press('Enter')
      ]);
    }

    console.log('URL after login attempt:', page.url());
    await page.waitForTimeout(3000);

    // If not on targetUrl, navigate to it now
    if (!page.url().includes('c73ed0f9-a08e-4197-920a-090cf462e667')) {
      console.log(`Navigating directly to targetUrl: ${targetUrl}`);
      await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 }).catch(e => console.log('Timeout navigating to targetUrl:', e.message));
    }
  }

  await page.waitForTimeout(4000);
  console.log('Final Page URL:', page.url());

  // Take full dashboard screenshot
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'cobra_dashboard_full.png'), fullPage: true });
  console.log('Saved cobra_dashboard_full.png');

  // Find preview container
  const previewBox = await page.evaluate(() => {
    // Look for text "APERÇU EN DIRECT" or "LOW STOCK - SELLING FAST" or right-side container
    const allElements = Array.from(document.querySelectorAll('*'));
    for (const el of allElements) {
      if (el.children.length > 2 && el.innerText.includes('LOW STOCK - SELLING FAST') && el.innerText.includes('COMMANDER MAINTENANT')) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 200 && rect.height > 300) {
          return {
            tagName: el.tagName,
            className: el.className,
            outerHTML: el.outerHTML,
            rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
          };
        }
      }
    }
    return null;
  });

  if (previewBox) {
    console.log('Found preview container!');
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'cobra_preview_box.html'), previewBox.outerHTML, 'utf8');
    
    // Screenshot preview specifically
    const previewEl = await page.$(`.${previewBox.className.split(' ').filter(Boolean).join('.')}`);
    if (previewEl) {
      await previewEl.screenshot({ path: path.join(ARTIFACTS_DIR, 'cobra_preview_element.png') });
      console.log('Saved cobra_preview_element.png');
    }
  } else {
    console.log('Could not find specific preview container, capturing right side...');
  }

  // Extract detailed styling, colors, SVGs and texts
  const extractedIntel = await page.evaluate(() => {
    const results = {
      buttons: [],
      badges: [],
      cards: [],
      svgs: [],
      computedStyles: {}
    };

    // Grab all SVGs inside the preview or whole page
    document.querySelectorAll('svg').forEach((svg, idx) => {
      results.svgs.push({
        idx,
        outerHTML: svg.outerHTML,
        parentText: svg.parentElement ? svg.parentElement.innerText.substring(0, 50) : ''
      });
    });

    // Grab buttons
    document.querySelectorAll('button, a').forEach(btn => {
      if (btn.innerText.includes('COMMANDER') || btn.innerText.includes('AJOUTER') || btn.innerText.includes('LIVRAISON')) {
        const cs = window.getComputedStyle(btn);
        results.buttons.push({
          text: btn.innerText.trim(),
          backgroundColor: cs.backgroundColor,
          color: cs.color,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          borderRadius: cs.borderRadius,
          padding: cs.padding,
          border: cs.border,
          boxShadow: cs.boxShadow,
          outerHTML: btn.outerHTML
        });
      }
    });

    // Search for DISVITAS elements
    const disvitas = Array.from(document.querySelectorAll('*')).filter(el => el.children.length === 0 && el.innerText.includes('DISVITAS'));
    results.disvitas = disvitas.map(el => ({
      text: el.innerText,
      tag: el.tagName,
      parentHtml: el.parentElement ? el.parentElement.outerHTML : ''
    }));

    return results;
  });

  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'cobra_extracted_intel.json'), JSON.stringify(extractedIntel, null, 2), 'utf8');
  console.log('Saved cobra_extracted_intel.json');

  // Try interacting with preview (clicking option B, option C)
  console.log('Testing interaction on options...');
  try {
    const radioInputs = await page.$$('input[type="radio"], [role="radio"]');
    console.log(`Found ${radioInputs.length} radio inputs`);
    if (radioInputs.length >= 2) {
      await radioInputs[1].click({ force: true });
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'cobra_option_b_selected.png') });
      console.log('Saved cobra_option_b_selected.png');
    }
    if (radioInputs.length >= 3) {
      await radioInputs[2].click({ force: true });
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'cobra_option_c_selected.png') });
      console.log('Saved cobra_option_c_selected.png');
    }
  } catch (err) {
    console.log('Interaction note:', err.message);
  }

  await browser.close();
  console.log('Finished capture!');
})();
