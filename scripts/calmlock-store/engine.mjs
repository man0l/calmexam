import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { APP_VIEWPORT, CANVAS, card as cardSpec, headlineRatio, headlineSizes, ink, inkOnLight, phone as phoneSpec, space, tones, type } from './tokens.mjs';

const require = createRequire(import.meta.url);
const WEIGHTS = { 500: '500Medium', 600: '600SemiBold', 700: '700Bold', 800: '800ExtraBold' };

let fontCss;
export async function fonts() {
  if (fontCss) return fontCss;
  const faces = await Promise.all(
    Object.entries(WEIGHTS).map(async ([weight, dir]) => {
      const file = require.resolve(`@expo-google-fonts/lexend/${dir}/Lexend_${dir}.ttf`);
      const data = (await readFile(file)).toString('base64');
      return `@font-face{font-family:Lexend;font-weight:${weight};src:url(data:font/ttf;base64,${data}) format('truetype')}`;
    }),
  );
  fontCss = faces.join('');
  return fontCss;
}

export const dataUri = (png) => `data:image/png;base64,${png.toString('base64')}`;

export const emphasis = (text) => text.replace(/\*(.+?)\*/g, `<em>$1</em>`).replace(/\n/g, '<br>');

export const belowHeader = (gap = space.below) => `calc(var(--header-bottom) + ${gap}px)`;

const css = (value) => (typeof value === 'number' ? `${value}px` : value);

function place({ top, below, bottom, left, right, width, height, tilt = 0, scale = 1, origin = '50% 50%', z, opacity }) {
  const centered = left == null && right == null;
  const y = bottom != null ? `bottom:${css(bottom)}` : `top:${below != null ? belowHeader(below === true ? undefined : below) : css(top ?? 0)}`;
  const x = centered ? 'left:50%' : left != null ? `left:${css(left)}` : `right:${css(right)}`;
  const moves = [centered && 'translateX(-50%)', tilt && `rotate(${tilt}deg)`, scale !== 1 && `scale(${scale})`].filter(Boolean);
  return [y, x, width != null && `width:${css(width)}`, height != null && `height:${css(height)}`, moves.length && `transform:${moves.join(' ')};transform-origin:${origin}`, z != null && `z-index:${z}`, opacity != null && `opacity:${opacity}`]
    .filter(Boolean)
    .join(';');
}

export function phoneSize(width = phoneSpec.width, crop) {
  const u = width / (APP_VIEWPORT.width + 2 * (phoneSpec.bezel + phoneSpec.rim));
  const edge = (phoneSpec.bezel + phoneSpec.rim) * u;
  return { u, edge, width, height: (crop?.h ?? APP_VIEWPORT.height) * u + 2 * edge };
}

const statusBar = (u) => `<svg class="status" style="height:${APP_VIEWPORT.width * 0.151 * u}px" viewBox="0 0 390 59" fill="#fff">
<text x="66" y="37" text-anchor="middle" font-family="Lexend" font-weight="600" font-size="17" letter-spacing="-.3">9:41</text>
<rect x="133" y="12" width="124" height="36" rx="18" fill="#000"/><circle cx="238" cy="30" r="6.5" fill="#0B1220"/><circle cx="238" cy="30" r="3" fill="#16233F"/>
<rect x="294" y="32" width="3.2" height="5" rx="1"/><rect x="298.8" y="29.5" width="3.2" height="7.5" rx="1"/><rect x="303.6" y="27" width="3.2" height="10" rx="1"/><rect x="308.4" y="24.5" width="3.2" height="12.5" rx="1"/>
<g fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"><path d="M318 28.3a10.5 10.5 0 0 1 14.6 0"/><path d="M321.2 31.7a6 6 0 0 1 8.2 0"/></g><circle cx="325.3" cy="35.3" r="1.7"/>
<rect x="338.5" y="25" width="23" height="11.8" rx="3.6" fill="none" stroke="#fff" stroke-opacity=".45"/><rect x="340.3" y="26.8" width="19.4" height="8.2" rx="2"/><path d="M363 29v4c1-.4 1.5-1.1 1.5-2s-.5-1.6-1.5-2z" fill-opacity=".5"/></svg>`;

export function phone(png, { width = phoneSpec.width, top, below, left = null, right, bottom, bleed, tilt, scale, origin, z, opacity, crop, status = true, dim = 0 } = {}) {
  const { u, edge, height } = phoneSize(width, crop);
  const y0 = crop?.y ?? 0;
  const position = bleed != null ? { top: CANVAS.height - height * (1 - bleed) } : { top, below, bottom };
  const r = phoneSpec.radius * u;
  const chrome = status && y0 === 0 ? statusBar(u) : '';
  const home = status && y0 + (crop?.h ?? APP_VIEWPORT.height) >= APP_VIEWPORT.height ? `<i class="home" style="width:${136 * u}px;height:${5 * u}px;bottom:${8 * u}px"></i>` : '';
  const buttons = crop?.y ? '' : [['left', 118, 30], ['left', 176, 58], ['left', 248, 58], ['right', 200, 94]].map(([side, y, h]) => `<i class="button" style="${side}:${-2.5 * u}px;top:${y * u}px;height:${h * u}px;width:${4 * u}px"></i>`).join('');
  const cutTop = y0 > 0;
  const cutBottom = y0 + (crop?.h ?? APP_VIEWPORT.height) < APP_VIEWPORT.height;
  const round = (v) => `border-radius:${[cutTop ? 0 : v, cutTop ? 0 : v, cutBottom ? 0 : v, cutBottom ? 0 : v].map((n) => `${n}px`).join(' ')}`;
  const mask = cutTop || cutBottom ? `;box-shadow:none;-webkit-mask-image:linear-gradient(180deg,${cutTop ? 'transparent,#000 90px' : '#000 0'},${cutBottom ? '#000 calc(100% - 90px),transparent' : '#000 100%'})` : '';
  return `<div class="phone" style="${place({ ...position, left, right, width, height, tilt, scale, origin, z, opacity })};${round(r + edge)}${mask}">${buttons}<div class="rim" style="${round(r + edge)};padding:${phoneSpec.rim * u}px"><div class="bezel" style="${round(r + phoneSpec.bezel * u)};padding:${phoneSpec.bezel * u}px"><div class="screen" style="${round(r)}"><img src="${dataUri(png)}" style="margin-top:${-y0 * u}px">${chrome}${home}${dim ? `<i class="dim" style="opacity:${dim}"></i>` : ''}</div></div></div></div>`;
}

export function union(rects, pad = 0) {
  const list = [rects].flat();
  const p = typeof pad === 'number' ? { x: pad, y: pad } : pad;
  const x = Math.min(...list.map((r) => r.x)) - p.x;
  const y = Math.min(...list.map((r) => r.y)) - p.y;
  return { x, y, w: Math.max(...list.map((r) => r.x + r.w)) + p.x - x, h: Math.max(...list.map((r) => r.y + r.h)) + p.y - y };
}

export function pulled(png, rect, { width = CANVAS.width - 2 * space.edge, radius = cardSpec.radius, glow = true, ...opts } = {}) {
  const k = width / rect.w;
  const image = `<img src="${dataUri(png)}" style="width:${APP_VIEWPORT.width * k}px;left:${-rect.x * k}px;top:${-rect.y * k}px">`;
  return `<div class="pulled${glow ? ' glow' : ''}" style="${place({ z: 3, ...opts, width, height: rect.h * k })};border-radius:${radius * k}px"><div style="border-radius:${radius * k}px">${image}</div></div>`;
}

export function floating(html, { card = false, glow = false, padding = card ? 20 : 0, radius = cardSpec.radius, ...opts } = {}) {
  return `<div class="floating${card ? ' card' : ''}${glow ? ' glow' : ''}" style="${place({ z: 3, ...opts })};padding:${css(padding)};border-radius:${css(radius)}">${html}</div>`;
}

export const chips = (items) => `<div class="chips">${items.map((item) => `<span>${item}</span>`).join('')}</div>`;

const footerLine = (footer) => (Array.isArray(footer) ? footer.join('<b></b>') : footer.replace(/\s+·\s+/g, '<b></b>'));

const SCENES = {
  lagoon: (t) =>
    [0, 1, 2, 3, 4].map((i) => `<ellipse cx="220" cy="560" rx="${190 + i * 88}" ry="${150 + i * 84}" fill="${t.shape}" fill-opacity=".028" stroke="${t.shape}" stroke-opacity="${0.2 - i * 0.034}" stroke-width="1.2"/>`).join(''),
  tide: (t) =>
    [
      ['M0 330C90 270 170 300 250 350S390 400 440 340V956H0Z', 0.1],
      ['M0 500C110 560 180 470 280 480S400 560 440 530V956H0Z', 0.28],
      ['M0 700C80 650 180 690 260 730S390 740 440 690V956H0Z', 0.4],
    ]
      .map(([d, o], i) => `<path d="${d}" fill="${i ? t.shade : t.shape}" fill-opacity="${o}"/><path d="${d.split('V')[0]}" fill="none" stroke="${t.shape}" stroke-opacity="${0.26 - i * 0.07}" stroke-width="1.2"/>`)
      .join(''),
  moss: (t) =>
    `<circle cx="330" cy="430" r="150" fill="${t.shape}" fill-opacity=".1"/><circle cx="330" cy="430" r="215" fill="${t.shape}" fill-opacity=".05"/>${[
      ['M0 560C120 470 210 500 300 560S400 600 440 580V956H0Z', 0.35],
      ['M0 720C90 700 170 620 290 640S410 700 440 690V956H0Z', 0.5],
    ]
      .map(([d, o]) => `<path d="${d}" fill="${t.shade}" fill-opacity="${o}"/>`)
      .join('')}`,
  mint: (t) =>
    `<circle cx="220" cy="470" r="215" fill="${t.shape}" fill-opacity=".2"/><circle cx="220" cy="470" r="300" fill="${t.shape}" fill-opacity=".14"/>${[
      ['M0 640C110 560 200 590 290 650S400 690 440 660V956H0Z', 0.2],
      ['M0 790C90 760 170 700 290 720S410 770 440 760V956H0Z', 0.3],
    ]
      .map(([d, o]) => `<path d="${d}" fill="${t.shade}" fill-opacity="${o}"/>`)
      .join('')}`,
};
const GLOWS = { lagoon: '95% 46% at 50% 56%', tide: '90% 46% at 100% 22%', moss: '100% 46% at 74% 46%', mint: '100% 44% at 50% 40%' };
const LIGHT_CSS = `.phone{box-shadow:0 40px 70px -12px rgba(6,48,43,.5),0 10px 26px rgba(6,48,43,.28)}
.pulled,.pulled.glow,.floating.glow{box-shadow:0 34px 60px -6px rgba(6,48,43,.55),0 8px 20px rgba(6,48,43,.3)}
.chips span{background:rgba(255,255,255,.5);box-shadow:inset 0 0 0 1px rgba(6,48,43,.14)}
`;
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="220" height="220" filter="url(#n)"/></svg>')}")`;

function fitHeader({ max, min, height, ratio, tracking, maxLines }) {
  const h1 = document.querySelector('h1');
  const header = document.querySelector('header');
  const breaks = h1.querySelectorAll('br').length;
  const apply = (size) => {
    h1.style.fontSize = `${size}px`;
    h1.style.lineHeight = `${Math.round(size * ratio)}px`;
    h1.style.letterSpacing = `${size * tracking}px`;
    return Math.round(h1.offsetHeight / Math.round(size * ratio));
  };
  const accents = [...h1.querySelectorAll('em')];
  const whole = (size) => accents.every((em) => em.offsetHeight < size * ratio * 1.6);
  const search = (lines, keepAccent) => {
    for (let size = max; size >= min; size -= 1) {
      if (apply(size) <= lines && h1.offsetHeight <= height && h1.scrollWidth <= h1.clientWidth && (!keepAccent || whole(size))) return true;
    }
    return false;
  };
  if (h1.textContent) {
    const lines = maxLines ?? (breaks ? breaks + 1 : 4);
    search(lines, true) || search(lines + 1, true) || search(lines, false) || search(lines + 1, false);
  }
  document.documentElement.style.setProperty('--header-bottom', `${header.offsetTop + header.offsetHeight}px`);
}

export async function slide({ tone = 'lagoon', headline = '', sub = '', body = '', footer = '', css: extra = '', size = 'auto', align = 'center', maxLines, scrim = !!footer }) {
  const t = tones[tone];
  const c = t.light ? inkOnLight : { text: ink.white, accent: ink.mint, muted: ink.muted };
  const scrimEnd = t.light ? t.bottom : t.shade;
  const range = typeof size === 'number' ? { max: size, min: size, height: CANVAS.height } : headlineSizes[size];
  const fit = JSON.stringify({ ...range, ratio: headlineRatio.line, tracking: headlineRatio.tracking, maxLines });
  return `<!doctype html><html><head><meta charset="utf-8"><style>
${await fonts()}
*{box-sizing:border-box}
html,body{margin:0;width:${CANVAS.width}px;height:${CANVAS.height}px;overflow:hidden}
html{--header-bottom:230px}
body{position:relative;font-family:Lexend,sans-serif;color:${c.text};background:linear-gradient(180deg,${t.top},${t.mid} 50%,${t.bottom})}
.scene,.grain,.light{position:absolute;inset:0;width:100%;height:100%}
.light{background:radial-gradient(${GLOWS[tone]},${t.glow},transparent 72%)}
.grain{background:${GRAIN};background-size:110px;mix-blend-mode:soft-light;opacity:.28}
header{position:absolute;left:${space.edge}px;right:${space.edge}px;top:${space.top}px;text-align:${align};z-index:5}
h1{margin:0;font-weight:${type.headline.weight};text-wrap:balance}
h1 em{display:inline-block;font-style:normal;color:${c.accent}}
header p{margin:${space.gap}px 0 0;font-size:${type.sub.size}px;line-height:${type.sub.line}px;font-weight:${type.sub.weight};letter-spacing:${type.sub.tracking}px;color:${c.muted};text-wrap:balance}
header p em{font-style:normal;color:${c.accent}}
footer{position:absolute;left:0;right:0;bottom:${space.footer}px;display:flex;align-items:center;justify-content:center;white-space:nowrap;font-size:${type.footer.size}px;line-height:${type.footer.line}px;font-weight:${type.footer.weight};letter-spacing:${type.footer.tracking}px;color:${c.text};z-index:7}
footer b{width:4px;height:4px;margin:0 11px;border-radius:2px;background:${c.accent}}
.scrim{position:absolute;left:0;right:0;bottom:0;height:150px;z-index:2;background:linear-gradient(180deg,transparent,${scrimEnd} 48%)}
.chips{display:flex;gap:8px}
.chips span{padding:8px 14px;border-radius:99px;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}
.phone{position:absolute;z-index:1;box-shadow:0 50px 90px -10px rgba(0,0,0,.6),0 14px 34px rgba(0,0,0,.4)}
.phone .rim{position:relative;height:100%;background:linear-gradient(115deg,#C9D6D3,#4B5B59 16%,#26312F 42%,#5F706D 72%,#DCE7E4)}
.phone .bezel{height:100%;background:#000;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}
.phone .screen{position:relative;height:100%;overflow:hidden;background:#04110F}
.phone img{display:block;width:100%}
.phone .status{position:absolute;left:0;top:0;width:100%}
.phone .home{position:absolute;left:50%;transform:translateX(-50%);border-radius:9px;background:#fff;opacity:.85}
.phone .button{position:absolute;border-radius:2px;background:linear-gradient(90deg,#8FA19D,#33403E)}
.phone .dim{position:absolute;inset:0;background:#020C0B}
.pulled{position:absolute;box-shadow:0 34px 60px rgba(0,0,0,.6),0 8px 20px rgba(0,0,0,.45)}
.pulled>div{position:relative;width:100%;height:100%;overflow:hidden;background:${ink.raised}}
.pulled>div:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1.5px rgba(190,255,236,.34),inset 0 1.5px 0 rgba(255,255,255,.3)}
.pulled img{position:absolute;display:block;max-width:none}
.pulled.glow,.floating.glow{box-shadow:0 34px 60px rgba(0,0,0,.6),0 8px 20px rgba(0,0,0,.45),0 0 70px rgba(143,240,210,.3)}
.floating{position:absolute}
.floating.card{background:linear-gradient(180deg,#12403A,${ink.raised});box-shadow:inset 0 0 0 1.5px rgba(190,255,236,.24),0 34px 60px rgba(0,0,0,.55)}
.floating.card.glow{box-shadow:inset 0 0 0 1.5px rgba(190,255,236,.34),0 34px 60px rgba(0,0,0,.55),0 0 70px rgba(143,240,210,.3)}
${t.light ? LIGHT_CSS : ''}${extra}
</style></head><body><div class="light"></div><svg class="scene" viewBox="0 0 440 956">${SCENES[tone](t)}</svg><div class="grain"></div><header><h1>${emphasis(headline)}</h1>${sub ? `<p>${emphasis(sub)}</p>` : ''}</header>${body}${scrim ? '<div class="scrim"></div>' : ''}${footer ? `<footer>${footerLine(footer)}</footer>` : ''}<script>${fitHeader.toString()}
window.slideReady=Promise.all([500,600,700,800].map((w)=>document.fonts.load(w+' 20px Lexend'))).then(()=>fitHeader(${fit}))</script></body></html>`;
}
