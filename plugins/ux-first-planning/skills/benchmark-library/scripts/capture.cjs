// Capture benchmark screenshots of a page at desktop and mobile sizes.
// Usage: node capture.cjs <url> <output-dir> [--full]
// Needs Playwright: `npm i -D playwright && npx playwright install chromium`,
// or a global install with NODE_PATH=$(npm root -g).
// Saves <output-dir>/<slug>-desktop.png and <slug>-mobile.png plus a .json note
// (url, title, time, viewport) so the curator can cite the source.
const { chromium, devices } = require('playwright');
const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const [url, outDir, flag] = process.argv.slice(2);
if (!url || !outDir) {
  console.error('Usage: node capture.cjs <url> <output-dir> [--full]');
  process.exit(1);
}
const fullPage = flag === '--full';
const slug = url.replace(/^\w+:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 80) || 'page';
mkdirSync(outDir, { recursive: true });

const targets = [
  { name: 'desktop', context: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { name: 'mobile', context: { ...devices['Pixel 7'] } },
];

(async () => {
const browser = await chromium.launch();
const notes = { url, capturedAt: new Date().toISOString(), shots: [] };
try {
  for (const t of targets) {
    const context = await browser.newContext(t.context);
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    notes.title ??= await page.title();
    const file = join(outDir, `${slug}-${t.name}.png`);
    await page.screenshot({ path: file, fullPage });
    notes.shots.push({ file, viewport: page.viewportSize() });
    await context.close();
  }
} finally {
  await browser.close();
}
writeFileSync(join(outDir, `${slug}.json`), JSON.stringify(notes, null, 2));
console.log(`Saved ${notes.shots.length} screenshots for "${notes.title}" to ${outDir}`);
})().catch((err) => { console.error(err.message); process.exit(1); });
