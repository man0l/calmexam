import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { APP_VIEWPORT, CANVAS } from './calmlock-store/tokens.mjs';
import allSlides from './calmlock-store/slides/index.mjs';

const DIST = resolve(process.env.DIST_DIR ?? 'dist');
const OUT = resolve(process.env.OUT_DIR ?? 'store/calmlock/screenshots/en-US');
const PORT = Number(process.env.PORT ?? 4174);
const ONLY = process.env.SLIDES?.split(',');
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

const shots = {};
for (const id of new Set(slides.flatMap((s) => s.captures ?? []))) {
  const page = await app.newPage();
  await page.goto(`http://localhost:${PORT}/?demo=${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-testid="screen-ready"]', { timeout: 15000 });
  await page.waitForTimeout(800);
  shots[id] = await page.screenshot();
  await page.close();
}

for (const s of slides) {
  const out = await store.newPage();
  await out.setContent(await s.render({ shots }), { waitUntil: 'networkidle' });
  await out.evaluate(() => document.fonts.ready);
  await out.screenshot({ path: join(OUT, `${s.name}.png`) });
  await out.close();
  console.log(`rendered ${s.name}`);
}
await browser.close();
server.close();
