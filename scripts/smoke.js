const { chromium } = require('playwright-core');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:8099';

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({ viewport: { width: 420, height: 900 } });

  const errors = [];
  page.on('pageerror', (err) => errors.push(`PAGEERROR: ${err.message}`));

  const checks = {};
  const shot = (name) => page.screenshot({ path: `shots/${name}.png` });

  // ---- Spin screen: full core loop ----
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  let text = await page.innerText('body');
  checks.spinScreenRenders = text.includes('MICROQUEST') && text.includes('TAP TO SPIN');
  checks.spinCounterShown = /10\/10/.test(text);
  await shot('01-spin-idle');

  await page.getByTestId('spin-button').click();
  await page.waitForTimeout(800);
  checks.scanningShown = (await page.innerText('body')).includes('SCANNING');
  await shot('02-scanning');

  await page.waitForTimeout(2500);
  text = await page.innerText('body');
  checks.questRevealed = text.includes('Complete') && text.includes('Skip');
  checks.spinConsumed = /9\/10/.test(text);
  await shot('03-quest');

  await page.getByTestId('complete-button').click();
  await page.waitForTimeout(1000);
  text = await page.innerText('body');
  checks.rewardShown = text.includes('Quest complete');
  checks.xpAwarded = /\+\d+ XP/.test(text);
  checks.streakStarted = /1\s*\n?\s*day streak/.test(text);
  await shot('04-reward');

  // Skip should return to idle.
  await page.getByTestId('spin-again-button').click();
  await page.waitForTimeout(3000);
  await page.getByTestId('skip-button').click();
  await page.waitForTimeout(600);
  checks.skipReturnsToIdle = (await page.innerText('body')).includes('TAP TO SPIN');

  // ---- Persistence across reload ----
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  text = await page.innerText('body');
  checks.progressPersists = /8\/10/.test(text);
  await shot('05-after-reload');

  // ---- Tracker ----
  await page.goto(`${BASE}/tracker`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  text = await page.innerText('body');
  checks.trackerRenders = text.includes('Add task');

  await page.getByTestId('task-input').fill('Ship the Play Store build');
  await page.getByTestId('add-task-button').click();
  await page.waitForTimeout(800);
  text = await page.innerText('body');
  checks.taskAdded = text.includes('Ship the Play Store build');
  checks.reminderShown = /Today|Tomorrow/.test(text);
  await shot('06-tracker');

  await page.getByRole('checkbox').first().click();
  await page.waitForTimeout(600);
  checks.taskCompletes = /completed \(1\)/i.test(await page.innerText('body'));
  await shot('07-tracker-done');

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  checks.tasksPersist = (await page.innerText('body')).includes('Ship the Play Store build');

  // ---- Profile ----
  await page.goto(`${BASE}/profile`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  text = await page.innerText('body');
  checks.profileRenders = text.includes('Life Avatar') && text.includes('Strength');
  checks.historyShown = text.includes('Recent quests') && !text.includes('No quests yet');
  await shot('08-profile');

  await page.getByTestId('reset-start').click();
  await page.waitForTimeout(400);
  await page.getByTestId('reset-confirm').click();
  await page.waitForTimeout(900);
  text = await page.innerText('body');
  checks.resetClearsHistory = text.includes('No quests yet');
  checks.resetBackToLevel1 = text.includes('Level 1');
  await shot('09-profile-reset');

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  checks.resetRefillsSpins = /10\/10/.test(await page.innerText('body'));

  const failed = Object.entries(checks).filter(([, ok]) => !ok);
  console.log(JSON.stringify(checks, null, 2));
  console.log(
    failed.length === 0 ? '\nALL CHECKS PASSED' : `\nFAILED: ${failed.map(([k]) => k).join(', ')}`
  );
  if (errors.length) console.log('\nRUNTIME ERRORS:\n' + errors.join('\n'));

  await browser.close();
  process.exit(failed.length === 0 ? 0 : 1);
})();
