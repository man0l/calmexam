import { ink } from '../tokens.mjs';
import { haloShape } from './stone.mjs';
import { esc, FONT, night, svg, text, uid } from './util.mjs';

const ICONS = {
  shield: '<path d="M12 2.8 19.5 5.6v5.6c0 4.7-3.1 8.4-7.5 10-4.4-1.6-7.5-5.3-7.5-10V5.6z"/><path d="m8.7 11.9 2.4 2.4 4.3-4.6"/>',
  eyeOff: '<path d="M9.9 5.3A9.6 9.6 0 0 1 12 5c5.5 0 9 5.2 9.5 7a12 12 0 0 1-2.7 3.9M6.3 6.8A12.6 12.6 0 0 0 2.5 12c.5 1.8 4 7 9.5 7 1.7 0 3.2-.5 4.5-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3.5 3.5l17 17"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="3"/><path d="M8 10.5V7.2a4 4 0 0 1 8 0v3.3M12 14.7v2"/>',
};

export function icon(name, { x = 0, y = 0, size = 24, color = ink.mint, stroke = 1.9 } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
}

const ROWS = [
  { icon: 'shield', title: 'Apple Screen Time', sub: 'Locks run on Apple’s own system' },
  { icon: 'eyeOff', title: 'Your apps stay private', sub: 'CalmLock never sees your apps' },
  { icon: 'lock', title: 'No account', sub: 'No ads · No tracking' },
];

export function privacyCard({ width = 384, rows = ROWS } = {}) {
  const id = uid('priv');
  const rowH = 104;
  const h = rows.length * rowH + 16;
  return svg({
    width,
    box: [0, 0, 384, h],
    label: rows.map((r) => `${r.title}. ${r.sub}`).join('. '),
    body: `<defs><linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#154A44"/><stop offset="1" stop-color="#0B2B28"/></linearGradient><linearGradient id="${id}-line" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ink.mint}" stop-opacity=".75"/><stop offset="1" stop-color="${ink.mint}" stop-opacity=".18"/></linearGradient><linearGradient id="${id}-peb" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#E8F6F1"/><stop offset=".5" stop-color="${ink.mint}"/><stop offset="1" stop-color="#4FA593"/></linearGradient></defs>
${haloShape(`${id}-halo`, 192, h / 2, 290, h * 0.75, 0.24)}
<rect y="7" width="384" height="${h}" rx="30" fill="${night.bgDeep}" opacity=".8"/><rect width="384" height="${h}" rx="30" fill="url(#${id}-card)"/><rect x=".75" y=".75" width="382.5" height="${h - 1.5}" rx="29.25" fill="none" stroke="url(#${id}-line)" stroke-width="1.5"/>
${rows
  .map((r, i) => {
    const y = 8 + i * rowH;
    return `${i ? `<path d="M98 ${y}H362" stroke="${ink.line}" stroke-width="1.2"/>` : ''}
<path transform="translate(${-15.7} ${y - 1.5}) scale(.535)" d="M130 45c30 0 54 18 56 47 2 31-24 55-58 55s-56-20-55-51c1-29 27-51 57-51z" fill="url(#${id}-peb)"/>
${icon(r.icon, { x: 37.5, y: y + 34, size: 32, color: night.bg, stroke: 2 })}
${text(98, y + 48, r.title, { size: 21, weight: 700, tracking: -0.4 })}
${text(98, y + 73, r.sub, { size: 15.5, weight: 500, fill: ink.muted })}`;
  })
  .join('')}`,
  });
}

export function chips(items, { size = 13, gap = 8 } = {}) {
  const pill = `display:inline-flex;align-items:center;white-space:nowrap;padding:${size * 0.55}px ${size * 0.95}px;border-radius:999px;background:rgba(3,17,15,.42);box-shadow:inset 0 0 0 1px rgba(143,216,196,.34);color:#DDF3EC;font:600 ${size}px/${size * 1.3}px ${FONT};letter-spacing:.1px`;
  return `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:${gap}px">${items.map((t) => `<span style="${pill}">${esc(t)}</span>`).join('')}</div>`;
}
