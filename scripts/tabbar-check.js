const { chromium } = require('playwright-core');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:8081';

/** Is the tab bar visible inside the viewport? */
async function tabBarState(page) {
  return page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('div')).find((d) => {
      const t = d.innerText || '';
      return (
        t.includes('Spin') &&
        t.includes('Tracker') &&
        t.includes('Profile') &&
        d.getBoundingClientRect().height < 160 &&
        d.getBoundingClientRect().height > 20
      );
    });
    if (!el) return { found: false };
    const r = el.getBoundingClientRect();
    return {
      found: true,
      top: Math.round(r.top),
      bottom: Math.round(r.bottom),
      viewportHeight: window.innerHeight,
      visible: r.bottom <= window.innerHeight + 2 && r.top < window.innerHeight,
    };
  });
}

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({ viewport: { width: 420, height: 760 } });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);

  const results = {};
  results.idle = await tabBarState(page);
  await page.screenshot({ path: 'shots/tab-01-idle.png' });

  await page.getByTestId('spin-button').click();
  await page.waitForTimeout(3200);
  results.quest = await tabBarState(page);
  await page.screenshot({ path: 'shots/tab-02-quest.png' });

  await page.getByTestId('complete-button').click();
  await page.waitForTimeout(1000);
  results.reward = await tabBarState(page);
  await page.screenshot({ path: 'shots/tab-03-reward.png' });

  console.log(JSON.stringify(results, null, 2));
  const ok = results.idle.visible && results.quest.visible && results.reward.visible;
  console.log(ok ? '\nTAB BAR OK' : '\nTAB BAR BUG REPRODUCED');
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
