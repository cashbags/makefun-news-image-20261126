// Capture entry.png for news-image-20261126.
//
// Opens design.html in a real headless Chromium (Playwright) and screenshots
// the 1024x1024 page. The PNG is a screenshot of the page as the browser laid
// it out, never a render from the same data. After the shot it checks the file
// on disk: PNG signature, 1024x1024 from IHDR, at most 1 MiB.
//
//   node scripts/capture.mjs [out-path]     (default: ./entry.png)
//
// Playwright comes from the shared node_modules next to this entry's parent
// (NODE_PATH), or from a local install; Chromium from the Playwright cache.

import { chromium } from 'playwright-core';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const pageFile = join(root, 'design.html');
const outFile = resolve(process.argv[2] ?? join(root, 'entry.png'));

if (!existsSync(pageFile)) {
  console.error('design.html missing: ' + pageFile);
  process.exit(1);
}

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto('file://' + pageFile, { waitUntil: 'load' });
await page.waitForTimeout(500);
await page.screenshot({ path: outFile });
await browser.close();

const bytes = readFileSync(outFile);
const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(sig)) {
  console.error('FAIL: output is not a PNG');
  process.exit(1);
}
const w = bytes.readUInt32BE(16);
const h = bytes.readUInt32BE(20);
const size = statSync(outFile).size;
console.log(`captured ${outFile}: ${w}x${h}, ${size} bytes`);
if (w !== 1024 || h !== 1024) {
  console.error('FAIL: expected 1024x1024');
  process.exit(1);
}
if (size > 1048576) {
  console.error('FAIL: over the 1 MiB cap');
  process.exit(1);
}
console.log('OK: real browser capture, 1024x1024, within the size cap');
