import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { CANVAS, ink, phone as phoneSpec, space, tones, type } from './tokens.mjs';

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

export function phone(png, { width = phoneSpec.width, top = 0, left = null } = {}) {
  const x = left ?? (CANVAS.width - width) / 2;
  return `<div class="phone" style="left:${x}px;top:${top}px;width:${width}px"><img src="${dataUri(png)}"></div>`;
}

export async function slide({ tone = 'lagoon', headline, sub = '', body = '', footer = '', css = '' }) {
  const t = tones[tone];
  return `<!doctype html><html><head><style>
${await fonts()}
*{box-sizing:border-box}
html,body{margin:0;width:${CANVAS.width}px;height:${CANVAS.height}px;overflow:hidden}
body{position:relative;font-family:Lexend,sans-serif;color:${ink.white};background:radial-gradient(120% 60% at 50% 38%,${t.glow},transparent 70%),linear-gradient(180deg,${t.top},${t.bottom})}
header{position:absolute;left:${space.edge}px;right:${space.edge}px;top:${space.top}px;text-align:center;z-index:2}
h1{margin:0;font-size:${type.headline.size}px;line-height:${type.headline.line}px;font-weight:${type.headline.weight};letter-spacing:${type.headline.tracking}px}
h1 em{font-style:normal;color:${ink.mint}}
header p{margin:${space.gap}px 0 0;font-size:${type.sub.size}px;line-height:${type.sub.line}px;font-weight:${type.sub.weight};color:${ink.muted}}
footer{position:absolute;left:0;right:0;bottom:26px;text-align:center;font-size:${type.footer.size}px;font-weight:${type.footer.weight};letter-spacing:${type.footer.tracking}px;color:${ink.muted};z-index:3}
.phone{position:absolute;border-radius:${phoneSpec.radius}px;padding:${phoneSpec.bezel}px;background:#0A1716;box-shadow:0 0 0 1.5px rgba(255,255,255,.14),0 30px 80px rgba(0,0,0,.55)}
.phone img{display:block;width:100%;border-radius:${phoneSpec.radius - phoneSpec.bezel}px}
${css}
</style></head><body><header><h1>${emphasis(headline)}</h1>${sub ? `<p>${emphasis(sub)}</p>` : ''}</header>${body}${footer ? `<footer>${footer}</footer>` : ''}</body></html>`;
}
