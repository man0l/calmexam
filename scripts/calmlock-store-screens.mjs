import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { dataUri } from './calmlock-store/engine.mjs';
import { APP_INSETS, APP_VIEWPORT, CANVAS } from './calmlock-store/tokens.mjs';

const DIST = resolve(process.env.DIST_DIR ?? 'dist');
const OUT = resolve(process.env.OUT_DIR ?? 'store/calmlock/screenshots/en-US');
const SHEET = process.env.SHEET_DIR ? resolve(process.env.SHEET_DIR) : relative(resolve('store'), OUT).startsWith('..') ? OUT : null;
const PORT = Number(process.env.PORT ?? 4174);
const ONLY = process.env.SLIDES?.split(',');
const SLIDES_MODULE = process.env.SLIDES_MODULE ? pathToFileURL(resolve(process.env.SLIDES_MODULE)).href : './calmlock-store/slides/index.mjs';
const { default: allSlides } = await import(SLIDES_MODULE);
const slides = ONLY ? allSlides.filter((s) => ONLY.some((id) => s.name.startsWith(id))) : allSlides;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  let file = join(DIST, decodeURIComponent(url.pathname));
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
  } catch {
    file = join(DIST, 'index.html');
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});

await new Promise((r) => server.listen(PORT, r));
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const app = await browser.newContext({ viewport: { width: APP_VIEWPORT.width, height: APP_VIEWPORT.height }, deviceScaleFactor: APP_VIEWPORT.scale, colorScheme: 'dark' });
const store = await browser.newContext({ viewport: { width: CANVAS.width, height: CANVAS.height }, deviceScaleFactor: CANVAS.scale });

const INSETS = [APP_INSETS.top, APP_INSETS.right, APP_INSETS.bottom, APP_INSETS.left].join(',');
const CAPTURE_TIME = new Date('2026-10-06T09:41:00');

function measure() {
  const found = {};
  for (const el of document.querySelectorAll('[data-testid]')) {
    const { x, y, width: w, height: h } = el.getBoundingClientRect();
    if (w && h) found[el.dataset.testid] ??= { x, y, w, h };
  }
  return found;
}

const shots = {};
const rects = {};
for (const id of new Set(slides.flatMap((s) => s.captures ?? []))) {
  const page = await app.newPage();
  await page.clock.setFixedTime(CAPTURE_TIME);
  await page.goto(`http://localhost:${PORT}/?demo=${id}&insets=${INSETS}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-testid="screen-ready"]', { timeout: 15000 });
  await page.waitForTimeout(800);
  shots[id] = await page.screenshot();
  rects[id] = await page.evaluate(measure);
  await page.close();
}

const rendered = [];
for (const s of slides) {
  const out = await store.newPage();
  await out.setContent(await s.render({ shots, rects }), { waitUntil: 'networkidle' });
  await out.evaluate(() => window.slideReady);
  const png = await out.screenshot({ path: join(OUT, `${s.name}.png`) });
  const size = `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
  if (size !== '1320x2868') throw new Error(`${s.name} rendered at ${size}`);
  rendered.push(png);
  await out.close();
  console.log(`rendered ${s.name}`);
}

if (SHEET && rendered.length) {
  const thumb = { width: 132, gap: 8, pad: 16 };
  const width = Math.max(CANVAS.width, rendered.length * (thumb.width + thumb.gap) - thumb.gap + 2 * thumb.pad);
  const height = Math.round((thumb.width * CANVAS.height) / CANVAS.width) + 2 * thumb.pad;
  const sheet = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  const images = rendered.map((png) => `<img src="${dataUri(png)}">`).join('');
  await sheet.setContent(`<style>body{margin:0;padding:${thumb.pad}px;display:flex;gap:${thumb.gap}px;background:#fff}img{width:${thumb.width}px;border-radius:12px}</style>${images}`);
  await mkdir(SHEET, { recursive: true });
  await sheet.screenshot({ path: join(SHEET, '_sheet.png') });
  console.log(`sheet ${join(SHEET, '_sheet.png')}`);
}
await browser.close();
server.close();
