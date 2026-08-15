const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:8099';
const OUT = path.join(__dirname, '..', 'store-assets', 'screenshots');

fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  // 540x1080 at 2x renders 1080x2160 PNGs, a standard Play Store phone size.
  const page = await browser.newPage({
    viewport: { width: 540, height: 1080 },
    deviceScaleFactor: 2,
  });

  const shot = (name) => page.screenshot({ path: path.join(OUT, `${name}.png`) });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => window.localStorage.clear());
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Build up believable progress for the listing images.
  for (let i = 0; i < 6; i += 1) {
    const button = i === 0 ? 'spin-button' : 'spin-again-button';
    await page.getByTestId(button).click();
    await page.waitForTimeout(3000);
    await page.getByTestId('complete-button').click();
    await page.waitForTimeout(700);
  }
  await page.getByTestId('reward-back-button').click();
  await page.waitForTimeout(600);
  await shot('01-spin-home');

  await page.getByTestId('spin-button').click();
  await page.waitForTimeout(1000);
  await shot('02-scanning');
  await page.waitForTimeout(2200);
  await shot('03-quest');

  await page.getByTestId('complete-button').click();
  await page.waitForTimeout(900);
  await shot('04-reward');

  await page.goto(`${BASE}/tracker`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  const tasks = [
    'Prep gym bag for tomorrow',
    'Review the pull request',
    'Call mom back',
  ];
  for (const task of tasks) {
    await page.getByTestId('task-input').fill(task);
    await page.getByTestId('add-task-button').click();
    await page.waitForTimeout(500);
  }
  await shot('05-tracker');

  await page.goto(`${BASE}/profile`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await shot('06-profile');
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(600);
  await shot('07-profile-adaptive');

  console.log(`wrote screenshots to ${OUT}`);
  await browser.close();
})();
