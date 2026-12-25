import { ink } from '../tokens.mjs';
import { haloShape } from './stone.mjs';
import { night, svg, text, uid } from './util.mjs';

export function bigNumber({ value = '180', label = 'SAT Math questions a month', width = 384, start = 'Day 1', end = 'Day 30' } = {}) {
  const id = uid('num');
  const v = String(value);
  const size = v.length > 3 ? 150 : 196;
  const [x0, x1, top, base] = [22, 340, 306, 452];
  const rise = `M${x0} ${base - 6}C${x0 + 110} ${base - 34} ${x1 - 110} ${top + 56} ${x1} ${top}`;
  const flat = `M${x0} ${base - 6}H${x1}`;
  return svg({
    width,
    box: [0, 0, 384, 500],
    label: `${v} ${label}`,
    body: `<defs>
<linearGradient id="${id}-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3FCF8"/><stop offset=".5" stop-color="#B9EBDD"/><stop offset="1" stop-color="#6CC4AE"/></linearGradient>
<linearGradient id="${id}-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ink.mint}" stop-opacity=".45"/><stop offset="1" stop-color="${ink.mint}" stop-opacity="0"/></linearGradient>
<linearGradient id="${id}-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4FA593"/><stop offset="1" stop-color="#C9FFF0"/></linearGradient></defs>
${haloShape(`${id}-halo`, 192, 92, 230, 150, 0.36)}
${text(188, 158, v, { size, weight: 800, fill: `url(#${id}-n)`, anchor: 'middle', tracking: -size * 0.05 })}
${text(192, 200, label, { size: 23, weight: 700, anchor: 'middle', tracking: -0.4 })}
<rect x="0" y="232" width="384" height="268" rx="28" fill="${ink.raised}" fill-opacity=".82"/><rect x=".75" y="232.75" width="382.5" height="266.5" rx="27.25" fill="none" stroke="${ink.lineStrong}" stroke-opacity=".6" stroke-width="1.5"/>
${[0, 1, 2].map((i) => `<path d="M${x0} ${top + i * 49}H362" stroke="${ink.line}" stroke-dasharray="3 6"/>`).join('')}
<path d="M${x0} ${base}H362" stroke="${ink.line}" stroke-width="1.5"/>
<path d="${rise}L${x1} ${base}L${x0} ${base}Z" fill="url(#${id}-area)"/>
<path d="${flat}" fill="none" stroke="${ink.faint}" stroke-width="4.5" stroke-linecap="round"/>
<path d="${rise}" fill="none" stroke="url(#${id}-line)" stroke-width="7" stroke-linecap="round"/>
<circle cx="${x1}" cy="${base - 6}" r="6" fill="${ink.faint}"/>
<circle cx="${x1}" cy="${top}" r="21" fill="${ink.mint}" opacity=".2"/><circle cx="${x1}" cy="${top}" r="11" fill="#E8F6F1"/><circle cx="${x1}" cy="${top}" r="5" fill="${night.stoneLow}"/>
${text(x0, 268, 'With CalmLock', { size: 18, weight: 700, fill: ink.mint, tracking: -0.2 })}
${text(x1 - 16, base - 21, 'Scrolling alone', { size: 15, weight: 600, fill: ink.muted, anchor: 'end' })}
${text(x0, 480, start, { size: 14, weight: 500, fill: ink.muted })}${text(362, 480, end, { size: 14, weight: 500, fill: ink.muted, anchor: 'end' })}`,
  });
}
