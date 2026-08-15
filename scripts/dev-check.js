const { chromium } = require('playwright-core');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:8081';

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({ viewport: { width: 440, height: 950 } });

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text().split('\n')[0].slice(0, 200));
  });
  page.on('pageerror', (err) => consoleErrors.push(`PAGEERROR: ${err.message.slice(0, 200)}`));

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);

  // Reads the animated arc offset; it must change while scanning.
  const arcOffset = () =>
    page.evaluate(() => {
      const circles = Array.from(document.querySelectorAll('circle'));
      const arc = circles.find((c) => c.getAttribute('stroke-dasharray'));
      if (!arc) return null;
      const value = arc.style.strokeDashoffset || arc.getAttribute('stroke-dashoffset');
      return value === null ? null : parseFloat(value);
    });

  const markerRotation = () =>
    page.evaluate(() => {
      const el = Array.from(document.querySelectorAll('div')).find((d) =>
        (d.style.transform || '').includes('rotate')
      );
      return el ? el.style.transform : null;
    });

  const before = await arcOffset();
  await page.getByTestId('spin-button').click();

  await page.waitForTimeout(700);
  const mid1 = await arcOffset();
  const rot1 = await markerRotation();
  await page.screenshot({ path: 'shots/dev-01-scanning.png' });

  await page.waitForTimeout(900);
  const mid2 = await arcOffset();
  const rot2 = await markerRotation();

  await page.waitForTimeout(1600);
  const questText = await page.innerText('body');
  await page.screenshot({ path: 'shots/dev-02-quest.png' });

  const results = {
    arcIdle: before,
    arcAt0_7s: mid1,
    arcAt1_6s: mid2,
    arcAnimates: before !== null && mid1 !== null && mid2 !== null && mid1 !== mid2,
    markerRotates: rot1 !== null && rot2 !== null && rot1 !== rot2,
    questRevealed: questText.includes('Complete') && questText.includes('Skip'),
    consoleErrors,
  };

  console.log(JSON.stringify(results, null, 2));
  const ok = results.arcAnimates && results.markerRotates && results.questRevealed && consoleErrors.length === 0;
  console.log(ok ? '\nDEV MODE OK' : '\nDEV MODE PROBLEMS FOUND');

  await browser.close();
  process.exit(ok ? 0 : 1);
})();
