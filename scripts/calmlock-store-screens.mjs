import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const DIST = resolve(process.env.DIST_DIR ?? 'dist');
const OUT = resolve(process.env.OUT_DIR ?? 'store/calmlock/screenshots/en-US');
const SHOTS = [
  ['01-welcome', 'lock-welcome', 'Lock the apps that pull you in'],
  ['02-question', 'unlock', 'One SAT Math question to open them'],
  ['03-earned', 'unlock-result', 'Earn minutes, then it locks again'],
  ['04-home', 'today', 'Your apps stay locked by default'],
  ['05-rules', 'lock-rules', 'Set your own unlock rules'],
  ['06-wrong', 'unlock-wrong', 'Calm feedback and one more try'],
  ['07-pro', 'paywall', 'Free for one app, Pro for all'],
];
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

const frame = (caption, png) => `<!doctype html><html><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@600&display=swap">
<style>
html,body{margin:0;width:440px;height:956px;background:#061E1C;overflow:hidden}
body{display:flex;flex-direction:column;align-items:center;font-family:Lexend,sans-serif}
h1{margin:64px 32px 36px;color:#FFFFFF;font-size:34px;line-height:42px;font-weight:600;text-align:center;letter-spacing:-0.3px}
img{width:348px;border-radius:40px;border:2px solid #1C4A45;box-shadow:0 24px 60px rgba(0,0,0,.45)}
</style></head><body><h1>${caption}</h1><img src="data:image/png;base64,${png.toString('base64')}"></body></html>`;

await new Promise((r) => server.listen(4174, r));
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const app = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, colorScheme: 'dark' });
const store = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3 });
for (const [name, id, caption] of SHOTS) {
  const page = await app.newPage();
  await page.goto(`http://localhost:4174/?demo=${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('[data-testid="screen-ready"]', { timeout: 15000 });
  await page.waitForTimeout(800);
  const png = await page.screenshot();
  await page.close();
  const out = await store.newPage();
  await out.setContent(frame(caption, png), { waitUntil: 'networkidle' });
  await out.evaluate(() => document.fonts.ready);
  await out.screenshot({ path: join(OUT, `${name}.png`) });
  await out.close();
  console.log(`captured ${name} (${id})`);
}
await browser.close();
server.close();
