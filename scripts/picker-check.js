const { chromium } = require('playwright-core');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:8081';

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({ viewport: { width: 420, height: 760 } });

  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));

  await page.goto(`${BASE}/tracker`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);

  const checks = {};

  await page.getByText('Pick date & time').click();
  await page.waitForTimeout(800);
  checks.sheetOpens = (await page.innerText('body')).includes('Remind me at');
  await page.screenshot({ path: 'shots/picker-01-open.png' });

  // Choose Tomorrow / 7 / 30 / PM by tapping wheel items.
  await page.getByTestId('wheel-day-1').click();
  await page.waitForTimeout(300);
  await page.getByTestId('wheel-hour-7').click();
  await page.waitForTimeout(300);
  await page.getByTestId('wheel-minute-30').click();
  await page.waitForTimeout(300);
  await page.getByTestId('wheel-meridiem-1').click();
  await page.waitForTimeout(500);

  const preview = await page.getByTestId('picker-preview').innerText();
  checks.previewCorrect = /7:30\s*PM/i.test(preview);
  checks.preview = preview;
  await page.screenshot({ path: 'shots/picker-02-selected.png' });

  await page.getByTestId('picker-confirm').click();
  await page.waitForTimeout(700);
  const afterConfirm = await page.innerText('body');
  checks.sheetCloses = !afterConfirm.includes('Remind me at');
  checks.chipShowsTime = /Tomorrow 0?7:30 PM/i.test(afterConfirm.replace(/\s+/g, ' '));
  await page.screenshot({ path: 'shots/picker-03-chip.png' });

  await page.getByTestId('task-input').fill('Dentist appointment');
  await page.getByTestId('add-task-button').click();
  await page.waitForTimeout(900);
  const listed = (await page.innerText('body')).replace(/\s+/g, ' ');
  checks.taskUsesCustomTime =
    /Dentist appointment/.test(listed) && /Tomorrow 0?7:30 PM/i.test(listed);
  await page.screenshot({ path: 'shots/picker-04-task.png' });

  checks.errors = errors;
  const ok =
    checks.sheetOpens &&
    checks.previewCorrect &&
    checks.sheetCloses &&
    checks.chipShowsTime &&
    checks.taskUsesCustomTime &&
    errors.length === 0;

  console.log(JSON.stringify(checks, null, 2));
  console.log(ok ? '\nPICKER OK' : '\nPICKER PROBLEMS');
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
