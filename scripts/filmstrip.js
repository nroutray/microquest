const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:8081';
const OUT = path.join(__dirname, '..', 'shots', 'filmstrip');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({
    viewport: { width: 420, height: 760 },
    reducedMotion: process.env.REDUCED === '1' ? 'reduce' : 'no-preference',
  });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);

  const wheel = await page.evaluate(() => {
    const circles = Array.from(document.querySelectorAll('circle'));
    const arc = circles.find((c) => c.getAttribute('stroke-dasharray'));
    if (!arc) return null;
    const svg = arc.closest('svg');
    const r = svg.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
  console.log('wheel box:', JSON.stringify(wheel));

  await page.getByTestId('spin-button').click();

  // Sample the wheel every 300ms across the whole 2.4s scan.
  for (let i = 0; i < 9; i += 1) {
    await page.waitForTimeout(300);
    const state = await page.evaluate(() => {
      const circles = Array.from(document.querySelectorAll('circle'));
      const arc = circles.find((c) => c.getAttribute('stroke-dasharray'));
      const marker = Array.from(document.querySelectorAll('div')).find((d) =>
        (d.style.transform || '').includes('rotate')
      );
      return {
        offset: arc ? arc.style.strokeDashoffset || arc.getAttribute('stroke-dashoffset') : null,
        transform: marker ? marker.style.transform : null,
      };
    });
    console.log(`t=${((i + 1) * 0.3).toFixed(1)}s  offset=${state.offset}  marker=${state.transform}`);
    await page.screenshot({
      path: path.join(OUT, `frame-${String(i).padStart(2, '0')}.png`),
      clip: wheel ?? undefined,
    });
  }

  await browser.close();
})();
