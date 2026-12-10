// Run with Node.js and Playwright installed: node scripts/render-social-card.cjs
// Renders a deterministic HTML/CSS layout using the existing, unmodified app icons.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const icon = name => 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'img', name)).toString('base64');
(async () => {
  const browser = await chromium.launch({headless: true, ...(process.env.BROWSER_CHANNEL ? {channel: process.env.BROWSER_CHANNEL} : {})});
  try {
    const page = await browser.newPage({viewport: {width: 1200, height: 630}, deviceScaleFactor: 1});
    await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Kostin Apps sharing card</title><style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        width: 1200px;
        height: 630px;
        padding: 48px 60px;
        background: #fff;
        color: #1d1d1f;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
      }
      header { font-size: 23px; font-weight: 680; }
      h1 { font-size: 67px; letter-spacing: -.055em; line-height: 1.02; margin: 38px 0 14px; }
      .intro { font-size: 24px; color: #56565b; margin: 0; }
      .apps { display: flex; gap: 24px; margin-top: 40px; }
      .app {
        display: flex;
        align-items: center;
        gap: 24px;
        flex: 1;
        padding: 28px;
        border-radius: 28px;
        background: #f5f5f7;
      }
      .app img { width: 130px; height: 130px; border-radius: 28px; }
      .app h2 { font-size: 31px; letter-spacing: -.035em; margin: 0 0 8px; }
      .app p { font-size: 19px; line-height: 1.4; color: #56565b; margin: 0; }
      .bottom { display: flex; justify-content: space-between; margin-top: 35px; font-size: 19px; color: #56565b; }
      .url { font-weight: 650; color: #0066cc; }
    </style>
    <body>
      <header>Kostin Apps</header>
      <h1>Playful apps for curious minds.</h1>
      <p class="intro">Picture puzzles and animal discovery games for young children.</p>
      <div class="apps">
        <section class="app">
          <img src="${icon('puzzle-garden-icon.png')}" alt="">
          <div><h2>Puzzle Garden</h2><p>Little worlds, piece by piece.</p></div>
        </section>
        <section class="app">
          <img src="${icon('animal-sounds-icon.png')}" alt="">
          <div><h2>Animal Sounds</h2><p>Listen, guess, and explore together.</p></div>
        </section>
      </div>
      <div class="bottom"><span>For iPhone, iPad &amp; Android</span><span class="url">kostin.app</span></div>
    </body></html>`);
    await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
    await page.screenshot({path: path.join(root, 'img/kostin-apps-social.png')});
  } finally { await browser.close(); }
})();
