const path = require('path');
const fs = require('fs');
const { chromium } = require('../.agent/skills/website-duplicator/website-duplicator/node_modules/playwright');

const ARTIFACTS_DIR = 'C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa';

(async () => {
  console.log('Launching browser to capture reviews section from https://www.gorillareign.site/ ...');
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 950 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    deviceScaleFactor: 2
  });
  const page = await context.newPage();

  console.log('Navigating to https://www.gorillareign.site/ ...');
  await page.goto('https://www.gorillareign.site/', { waitUntil: 'networkidle', timeout: 45000 }).catch(e => {
    console.log('goto note:', e.message);
  });
  await page.waitForTimeout(3000);

  // Search for the section with "Nos Résultats Parlent d'Eux-Mêmes"
  const sectionInfo = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, p, span, div'));
    const targetHeading = headings.find(el => el.innerText && el.innerText.includes("Nos Résultats Parlent d'Eux-Mêmes"));
    if (!targetHeading) return null;

    // Find the enclosing section or container
    let container = targetHeading;
    while (container && container.parentElement && container.tagName !== 'SECTION' && container.tagName !== 'MAIN' && container.tagName !== 'BODY') {
      // Check if container has both columns (testimonials and percentages)
      if (container.innerText.includes('Paiement à la livraison') || container.innerText.includes('90%')) {
        break;
      }
      container = container.parentElement;
    }
    // Climb one more level if needed to get the full wrapper
    if (container.parentElement && (container.parentElement.tagName === 'SECTION' || container.parentElement.className.includes('section') || container.parentElement.children.length === 1)) {
      container = container.parentElement;
    }

    return {
      tagName: container.tagName,
      className: container.className,
      outerHTML: container.outerHTML,
      text: container.innerText
    };
  });

  if (sectionInfo) {
    console.log('Found reviews section! Tag:', sectionInfo.tagName, 'Class:', sectionInfo.className);
    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'rovena_reviews_section.html'), sectionInfo.outerHTML, 'utf8');
    fs.writeFileSync('scripts/rovena_reviews_section.html', sectionInfo.outerHTML, 'utf8');

    // Locate the element and screenshot it
    const sectionEl = page.locator(`text="Nos Résultats Parlent d'Eux-Mêmes"`).locator('xpath=ancestor::section | ancestor::div[contains(@class, "section") or contains(@class, "py-") or contains(@class, "my-")][last()]');
    
    // Scroll into view
    await page.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('*')).find(el => el.innerText && el.innerText.includes("Nos Résultats Parlent d'Eux-Mêmes"));
      if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'center' });
    });
    await page.waitForTimeout(1000);

    // Desktop screenshot of viewport and section
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'rovena_reviews_live_desktop.png') });
    console.log('Saved rovena_reviews_live_desktop.png');

    // Also extract all CSS and styles
    const stylesIntel = await page.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('*')).find(el => el.innerText && el.innerText.includes("Nos Résultats Parlent d'Eux-Mêmes"));
      if (!heading) return null;

      let section = heading;
      while (section.parentElement && section.tagName !== 'SECTION' && section.tagName !== 'MAIN') {
        section = section.parentElement;
      }

      const getStyles = (el) => {
        const cs = window.getComputedStyle(el);
        return {
          color: cs.color,
          backgroundColor: cs.backgroundColor,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          fontFamily: cs.fontFamily,
          lineHeight: cs.lineHeight,
          borderRadius: cs.borderRadius,
          border: cs.border,
          boxShadow: cs.boxShadow,
          padding: cs.padding,
          margin: cs.margin,
          gap: cs.gap,
          display: cs.display
        };
      };

      const cards = Array.from(section.querySelectorAll('*')).filter(el => el.innerText && el.innerText.includes('Paiement à la livraison') && el.children.length > 0);
      const metrics = Array.from(section.querySelectorAll('*')).filter(el => el.children.length === 0 && /\d+%/.test(el.innerText));

      return {
        sectionStyles: getStyles(section),
        headingStyles: getStyles(heading),
        cardSampleStyles: cards[0] ? getStyles(cards[0]) : null,
        metricSampleStyles: metrics[0] ? getStyles(metrics[0]) : null,
      };
    });

    fs.writeFileSync(path.join(ARTIFACTS_DIR, 'rovena_reviews_styles.json'), JSON.stringify(stylesIntel, null, 2), 'utf8');
  } else {
    console.log('Target heading not found directly, capturing full body HTML...');
    const bodyHtml = await page.evaluate(() => document.body.outerHTML);
    fs.writeFileSync('scripts/rovena_full_page.html', bodyHtml, 'utf8');
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'rovena_full_page.png'), fullPage: true });
  }

  // Mobile viewport capture
  console.log('Capturing mobile view...');
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1',
    deviceScaleFactor: 2
  });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto('https://www.gorillareign.site/', { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  await mobilePage.waitForTimeout(2000);

  await mobilePage.evaluate(() => {
    const heading = Array.from(document.querySelectorAll('*')).find(el => el.innerText && el.innerText.includes("Nos Résultats Parlent d'Eux-Mêmes"));
    if (heading) heading.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await mobilePage.waitForTimeout(1000);
  await mobilePage.screenshot({ path: path.join(ARTIFACTS_DIR, 'rovena_reviews_live_mobile.png') });
  console.log('Saved rovena_reviews_live_mobile.png');

  await browser.close();
  console.log('Done capturing Rovena reviews section!');
})();
