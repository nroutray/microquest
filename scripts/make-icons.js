const { chromium } = require('playwright-core');
const path = require('path');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUT = path.join(__dirname, '..', 'assets', 'images');

const GOLD = '#F5C542';
const DARK = '#0B0D12';

/** Wheel mark: gold progress ring with an orbit dot and a die face of pips. */
function mark({ color = GOLD, ring = color, scale = 1 }) {
  const pips = [
    [-58, -58],
    [58, -58],
    [0, 0],
    [-58, 58],
    [58, 58],
  ];
  return `
    <g transform="translate(256,256) scale(${scale})">
      <circle r="176" fill="none" stroke="${ring}" stroke-opacity="0.22" stroke-width="26"/>
      <circle r="176" fill="none" stroke="${ring}" stroke-width="26" stroke-linecap="round"
              stroke-dasharray="828 1106" transform="rotate(-90)"/>
      <rect x="-118" y="-118" width="236" height="236" rx="56"
            fill="none" stroke="${color}" stroke-width="20"/>
      ${pips.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="21" fill="${color}"/>`).join('')}
    </g>`;
}

function svg({ size, background, content }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    ${background ? `<rect width="512" height="512" fill="${background}"/>` : ''}
    ${content}
  </svg>`;
}

const ICONS = [
  { file: 'icon.png', size: 1024, svg: svg({ background: DARK, content: mark({ scale: 0.92 }) }) },
  {
    file: 'android-icon-foreground.png',
    size: 1024,
    // Adaptive icons crop heavily: keep art inside the centre safe zone.
    svg: svg({ background: null, content: mark({ scale: 0.62 }) }),
  },
  {
    file: 'android-icon-monochrome.png',
    size: 1024,
    svg: svg({ background: null, content: mark({ color: '#FFFFFF', ring: '#FFFFFF', scale: 0.62 }) }),
  },
  {
    file: 'android-icon-background.png',
    size: 1024,
    svg: svg({ background: DARK, content: '' }),
  },
  { file: 'splash-icon.png', size: 512, svg: svg({ background: null, content: mark({ scale: 0.9 }) }) },
  { file: 'favicon.png', size: 96, svg: svg({ background: DARK, content: mark({ scale: 0.92 }) }) },
  { file: 'store-icon.png', size: 512, svg: svg({ background: DARK, content: mark({ scale: 0.92 }) }) },
];

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });

  for (const icon of ICONS) {
    const page = await browser.newPage({
      viewport: { width: icon.size, height: icon.size },
      deviceScaleFactor: 1,
    });
    await page.setContent(
      `<html><body style="margin:0;width:${icon.size}px;height:${icon.size}px">
         <div style="width:${icon.size}px;height:${icon.size}px">${icon.svg
        .replace('width="512"', `width="${icon.size}"`)
        .replace('height="512"', `height="${icon.size}"`)}</div>
       </body></html>`
    );
    await page.screenshot({
      path: path.join(OUT, icon.file),
      omitBackground: true,
      clip: { x: 0, y: 0, width: icon.size, height: icon.size },
    });
    await page.close();
    console.log(`wrote ${icon.file} (${icon.size}x${icon.size})`);
  }

  // Play Store feature graphic: 1024x500, no transparency allowed.
  const feature = await browser.newPage({ viewport: { width: 1024, height: 500 } });
  await feature.setContent(`<html><body style="margin:0">
    <div style="width:1024px;height:500px;background:linear-gradient(135deg,#0B0D12,#1C212C);
                display:flex;align-items:center;gap:48px;padding:0 72px;box-sizing:border-box;
                font-family:Segoe UI,sans-serif">
      <div style="width:220px;height:220px;flex:none">${svg({ background: null, content: mark({ scale: 0.9 }) })
    .replace('width="512"', 'width="220"')
    .replace('height="512"', 'height="220"')}</div>
      <div>
        <div style="color:#F2F4F8;font-size:64px;font-weight:800;letter-spacing:3px">MICROQUEST</div>
        <div style="color:#F5C542;font-size:28px;font-weight:600;margin-top:12px">
          Level up your real life, one tiny quest at a time
        </div>
      </div>
    </div></body></html>`);
  await feature.screenshot({ path: path.join(OUT, 'store-feature-graphic.png') });
  console.log('wrote store-feature-graphic.png (1024x500)');

  await browser.close();
})();
