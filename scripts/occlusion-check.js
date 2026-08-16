const { chromium } = require('playwright-core');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:8081';

async function boxes(page, testId) {
  return page.evaluate((id) => {
    const el = document.querySelector(`[data-testid="${id}"]`);
    const bar = Array.from(document.querySelectorAll('div')).find((d) => {
      const t = d.innerText || '';
      const r = d.getBoundingClientRect();
      return t.includes('Spin') && t.includes('Tracker') && t.includes('Profile') && r.height > 20 && r.height < 160;
    });
    const r = el ? el.getBoundingClientRect() : null;
    const b = bar ? bar.getBoundingClientRect() : null;
    return {
      button: r ? { top: Math.round(r.top), bottom: Math.round(r.bottom) } : null,
      tabBarTop: b ? Math.round(b.top) : null,
      viewport: window.innerHeight,
      occluded: r && b ? r.bottom > b.top : null,
    };
  }, testId);
}

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const results = {};

  for (const size of [
    { name: 'tall', width: 420, height: 900 },
    { name: 'short', width: 400, height: 700 },
    { name: 'tiny', width: 360, height: 640 },
  ]) {
    const page = await browser.newPage({ viewport: { width: size.width, height: size.height } });
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);

    await page.getByTestId('spin-button').click();
    await page.waitForTimeout(3200);

    results[size.name] = await boxes(page, 'complete-button');
    await page.screenshot({ path: `shots/occlusion-${size.name}.png` });

    // Can the user scroll the buttons into view?
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(600);
    results[`${size.name}_afterScroll`] = await boxes(page, 'complete-button');
    await page.screenshot({ path: `shots/occlusion-${size.name}-scrolled.png` });

    await page.close();
  }

  console.log(JSON.stringify(results, null, 2));
  const bad = Object.entries(results).filter(([, r]) => r.occluded);
  console.log(bad.length === 0 ? '\nNO OCCLUSION' : `\nOCCLUDED: ${bad.map(([k]) => k).join(', ')}`);
  await browser.close();
  process.exit(bad.length === 0 ? 0 : 1);
})();
