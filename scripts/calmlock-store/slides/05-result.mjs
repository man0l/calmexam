import { floating, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { CANVAS, ink, space } from '../tokens.mjs';

const copy = slides.find((s) => s.id === '05-result');
const [lead, giant, ...noun] = copy.headline.replaceAll('*', '').split('\n');
const headline = `<span class="lead">${lead}</span><span class="giant">${giant}</span><em>${noun.join('<br>')}</em>`;
const sub = copy.sub.replace(' = ', '\n= ');

const DAYS = 30;
const PER_DAY = 6;
const TOTAL = DAYS * PER_DAY;
const CHART = { top: 415, base: 890, gap: 3.2 };

function chart() {
  const width = CANVAS.width - 2 * space.edge;
  const peak = CHART.base - CHART.top;
  const pitch = (width + CHART.gap) / DAYS;
  const bar = pitch - CHART.gap;
  const bars = Array.from({ length: DAYS }, (_, i) => {
    const h = (peak * (i + 1) * PER_DAY) / TOTAL;
    return `<rect x="${i * pitch}" y="${peak - h}" width="${bar}" height="${h}" rx="${Math.min(bar / 2, h / 2)}" fill="url(#${i === DAYS - 1 ? 'r5-last' : 'r5-bar'})"/>`;
  }).join('');
  const label = (x, y, value, size, anchor = 'start') =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${ink.white}" text-anchor="${anchor}" letter-spacing="-.4">${value}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${peak}" viewBox="0 0 ${width} ${peak}" font-family="Lexend" style="display:block;overflow:visible">
<defs><linearGradient id="r5-bar" gradientUnits="userSpaceOnUse" x1="0" y1="${peak}" x2="${width}" y2="0"><stop offset="0" stop-color="#3C8C7C"/><stop offset="1" stop-color="${ink.mint}"/></linearGradient>
<linearGradient id="r5-last" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${ink.mint}"/></linearGradient></defs>
${bars}
${label(width, -14, `${TOTAL} solved`, 23, 'end')}
${label(0, peak + 32, 'Day 1', 19)}${label(width, peak + 32, `Day ${DAYS}`, 19, 'end')}</svg>`;
}

export default {
  name: '05-result',
  captures: [],
  render: () =>
    slide({
      tone: 'lagoon',
      headline,
      sub,
      footer: copy.footer,
      size: 55,
      align: 'left',
      css: `header p{margin-top:20px;font-size:25px;line-height:35px;font-weight:600;color:${ink.white}}
h1 em{display:block}
h1 .lead{display:block;font-size:36px;line-height:40px;letter-spacing:-1px}
h1 .giant{display:block;font-size:232px;line-height:186px;letter-spacing:-15px;margin:6px -14px 10px -12px;padding-right:9px;background:linear-gradient(180deg,#F3FCF8 12%,${ink.mint} 60%,#5FC4AB 96%);-webkit-background-clip:text;color:transparent}`,
      body: floating(chart(), { top: CHART.top, left: space.edge }),
    }),
};
