import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { fonts } from '../engine.mjs';
import { tones } from '../tokens.mjs';
import { APPS, appTile, bigNumber, chips, compareCard, lockShield, orbit, privacyCard, stone } from './index.mjs';

const OUT = process.env.OUT_DIR ?? '/tmp/claude-0/s/657654172836/scratchpad/agent-b/';
const row = (html, gap = 26) => `<div style="display:flex;flex-wrap:wrap;gap:${gap}px;justify-content:center">${html}</div>`;

const pieces = {
  tiles: row(APPS.map((a, i) => appTile(a, { size: 110, locked: i < 6, tilt: i % 2 ? 6 : -6 })).join('')),
  lockShield: lockShield({ size: 340 }),
  orbit: orbit({ size: 400 }),
  orbitThumb: orbit({ size: 137 }),
  stone: stone({ value: '10', unit: 'MINUTES', size: 384 }),
  compareCard: compareCard({ width: 384 }),
  bigNumber: bigNumber({ value: '180', label: 'SAT Math questions a month', width: 384 }),
  privacyCard: privacyCard({ width: 384 }),
  chips: chips(['Digital SAT Math', 'No account', 'No ads']),
};

await mkdir(OUT, { recursive: true });
const css = await fonts();
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
const names = Object.keys(tones);
await page.setViewportSize({ width: 440 * names.length, height: 640 });
for (const [name, html] of Object.entries(pieces)) {
  const cells = names
    .map((t) => `<div style="width:440px;height:640px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(120% 60% at 50% 38%,${tones[t].glow},transparent 70%),linear-gradient(180deg,${tones[t].top},${tones[t].bottom})">${html}</div>`)
    .join('');
  await page.setContent(`<!doctype html><style>${css}body{margin:0;display:flex;font-family:Lexend}</style>${cells}`);
  await page.evaluate(() => document.fonts.ready);
  await writeFile(path.join(OUT, `${name}.png`), await page.screenshot());
}
await browser.close();
console.log(OUT);
