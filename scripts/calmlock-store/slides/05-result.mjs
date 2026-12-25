import { belowHeader, floating, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { ink } from '../tokens.mjs';

const copy = slides.find((s) => s.id === '05-result');
const headline = copy.headline.replace(/\b180\b/, '<span class="giant">180</span>');

const DAYS = 30;
const PER_DAY = 6;
const CHART = { width: 392, height: 480, base: 402, peak: 384 };

const TOPICS = [
  ['Linear equations', '<path d="M4 3v17h17M7 16L19 5"/>'],
  ['Quadratics', '<path d="M4 4c3 21 13 21 16 0M2 20h20"/>'],
  ['Circles', '<circle cx="12" cy="12" r="9"/><path d="M12 12h9"/>'],
];

const topics = TOPICS.map(([name, glyph]) => `<div class="topic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${ink.mint}" stroke-width="2.4" stroke-linecap="round">${glyph}</svg>${name}</div>`).join('');

const label = (x, y, value, size, fill, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" letter-spacing="-.3">${value}</text>`;

function chart() {
  const { width, height, base, peak } = CHART;
  const pitch = width / DAYS;
  const bar = pitch - 3.4;
  const bars = Array.from({ length: DAYS }, (_, i) => {
    const h = (peak * (i + 1) * PER_DAY) / (DAYS * PER_DAY);
    const last = i === DAYS - 1;
    return `<rect x="${i * pitch + 1.7}" y="${base - h}" width="${bar}" height="${h}" rx="${Math.min(bar / 2, h / 2)}" fill="url(#${last ? 'r5-last' : 'r5-bar'})"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Lexend" style="display:block;overflow:visible">
<defs><linearGradient id="r5-bar" gradientUnits="userSpaceOnUse" x1="0" y1="${base}" x2="${width}" y2="${base - peak}"><stop offset="0" stop-color="#3C8C7C"/><stop offset="1" stop-color="${ink.mint}"/></linearGradient>
<linearGradient id="r5-last" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${ink.mint}"/></linearGradient></defs>
${bars}
<g transform="translate(${width * 0.36} ${base - peak * 0.36 - 31}) rotate(${(-Math.atan2(peak, width) * 180) / Math.PI})">${label(0, 0, 'With CalmLock', 20, ink.mint)}</g>
${label(0, base + 33, 'Scrolling alone', 17, ink.muted)}
<path d="M142 ${base + 27}H${width - 7}" stroke="${ink.muted}" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/><circle cx="${width - 7}" cy="${base + 27}" r="7" fill="${ink.muted}"/>
${label(0, base + 66, 'Day 1', 17, ink.white)}${label(width, base + 66, 'Day 30', 17, ink.white, 'end')}</svg>`;
}

export default {
  name: '05-result',
  captures: [],
  render: () =>
    slide({
      tone: 'lagoon',
      headline,
      sub: copy.sub,
      footer: copy.footer,
      size: 62,
      css: `header p{font-size:21.5px;color:${ink.white}}
h1 em{display:block}
h1 .giant{display:block;font-size:232px;line-height:186px;letter-spacing:-15px;margin:8px -14px 6px -26px;padding-right:9px;background:linear-gradient(180deg,#F3FCF8 12%,${ink.mint} 60%,#5FC4AB 96%);-webkit-background-clip:text;color:transparent}
.topic{display:flex;align-items:center;gap:9px;width:max-content;margin-bottom:10px;padding:10px 16px 10px 12px;border-radius:99px;font-size:18px;line-height:22px;font-weight:600;letter-spacing:-.3px;background:linear-gradient(180deg,#12403A,${ink.raised});box-shadow:inset 0 0 0 1.5px rgba(190,255,236,.24),0 12px 24px rgba(0,0,0,.3)}`,
      body: floating(chart(), { top: belowHeader(18) }) + floating(topics, { top: belowHeader(38), left: 24 }),
    }),
};
