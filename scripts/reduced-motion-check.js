const { chromium } = require('playwright-core');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:8081';

async function sample(reducedMotion) {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({ viewport: { width: 420, height: 760 }, reducedMotion });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);
  await page.getByTestId('spin-button').click();

  const offsets = [];
  for (let i = 0; i < 6; i += 1) {
    await page.waitForTimeout(300);
    offsets.push(
      await page.evaluate(() => {
        const arc = Array.from(document.querySelectorAll('circle')).find((c) =>
          c.getAttribute('stroke-dasharray')
        );
        const value = arc ? arc.style.strokeDashoffset || arc.getAttribute('stroke-dashoffset') : null;
        return value === null ? null : Math.round(parseFloat(value));
      })
    );
  }
  await browser.close();
  const distinct = new Set(offsets).size;
  return { reducedMotion, offsets, distinctValues: distinct, animates: distinct > 2 };
}

(async () => {
  console.log(JSON.stringify(await sample('no-preference'), null, 2));
  console.log(JSON.stringify(await sample('reduce'), null, 2));
})();
