import { ink } from '../tokens.mjs';
import { haloShape } from './stone.mjs';
import { tileGroup } from './tile.mjs';
import { IOS_FONT, night, svg, text, uid } from './util.mjs';

const hourglass = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s})" fill="none" stroke="#6E6AE8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-9 -13H9M-9 13H9M-7 -13v4c0 5 7 6 7 9s-7 4-7 9v4M7 -13v4c0 5-7 6-7 9s7 4 7 9v4"/><path d="M-4.5 11c0-3 3-4 4.5-5.5C1.5 7 4.5 8 4.5 11z" fill="#6E6AE8" stroke="none"/></g>`;

const finger = (x, y) => `<g transform="translate(${x} ${y}) rotate(-16)"><path d="M-6.5 0a6.5 6.5 0 0 1 13 0v17l12.5 2.7c5 1.1 8 4.8 7.4 10l-1.9 15.3c-.7 5.3-4.6 9-10 9H4c-4 0-7-1.6-9.3-4.7L-18.7 31c-2-2.8-1.5-6 1-7.9 2.4-1.8 5.4-1.4 7.5.7l3.7 3.7z" fill="#fff" stroke="${night.bg}" stroke-width="2.4" stroke-linejoin="round"/></g>`;

export function compareCard({ width = 384, app = 'Instagram' } = {}) {
  const id = uid('cmp');
  const W = 384;
  const them = `<g>
${text(4, 15, 'Screen Time limit', { size: 17, weight: 700, fill: ink.white })}
<rect x="0" y="28" width="${W}" height="200" rx="28" fill="${night.sheet}"/>
<rect x="0" y="28" width="${W}" height="200" rx="28" fill="${night.bg}" opacity=".12"/>
${hourglass(W / 2, 59, 0.98)}
${text(W / 2, 99, 'Time Limit', { size: 21, weight: 700, fill: night.sheetInk, anchor: 'middle', font: IOS_FONT, tracking: -0.3 })}
${text(W / 2, 121, `You’ve reached your limit on ${app}.`, { size: 15, weight: 400, fill: '#4A4A4F', anchor: 'middle', font: IOS_FONT, tracking: -0.2 })}
<path d="M0 139.5H${W}M0 183.5H${W}" stroke="${night.sheetLine}" stroke-width="1"/>
${text(W / 2, 167, 'OK', { size: 17, weight: 600, fill: night.sheetBlue, anchor: 'middle', font: IOS_FONT })}
<path d="M0 184H${W}v16a28 28 0 0 1-28 28H28a28 28 0 0 1-28-28z" fill="${ink.rust}" opacity=".26"/>
${text(W / 2, 212, 'Ignore Limit', { size: 17, weight: 500, fill: night.sheetBlue, anchor: 'middle', font: IOS_FONT })}
<circle cx="274" cy="207" r="25" fill="${ink.rust}" opacity=".3"/><circle cx="274" cy="207" r="15" fill="${ink.rust}" opacity=".55"/>
${finger(275, 207)}
<rect x="0" y="238" width="220" height="36" rx="18" fill="${night.bgDeep}" opacity=".88"/>${text(110, 262, 'One tap and it’s gone', { size: 17, weight: 600, fill: '#F0A590', anchor: 'middle' })}</g>`;
  const choices = ['3', '5', '15', '25'];
  const us = `<g transform="translate(0 306)">
${haloShape(`${id}-halo`, W / 2, 140, 290, 210, 0.34)}
<defs><linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17514A"/><stop offset="1" stop-color="#0C2F2B"/></linearGradient>
<linearGradient id="${id}-line" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9FFF0"/><stop offset="1" stop-color="${ink.mint}" stop-opacity=".55"/></linearGradient></defs>
${text(4, 15, 'CalmLock', { size: 17, weight: 700, fill: ink.mint })}
<rect x="0" y="35" width="${W}" height="236" rx="28" fill="${night.bgDeep}"/>
<rect x="0" y="28" width="${W}" height="236" rx="28" fill="url(#${id}-card)"/>
<rect x="1" y="29" width="${W - 2}" height="234" rx="27" fill="none" stroke="url(#${id}-line)" stroke-width="2"/>
${tileGroup(app, { x: 22, y: 48, size: 60, shadow: false, badge: 1.15 })}
${text(102, 73, `${app} is locked`, { size: 15, weight: 500, fill: ink.muted })}
${text(102, 97, 'One SAT question to open', { size: 20, weight: 700, tracking: -0.5 })}
<path d="M22 130H${W - 22}" stroke="${ink.line}" stroke-width="1"/>
${text(22, 161, 'If 3x + 5 = 20, what is x?', { size: 20, weight: 600, tracking: -0.3 })}
${choices
  .map((c, i) => {
    const x = 22 + i * 86.5;
    const on = c === '5';
    return `<rect x="${x}" y="186" width="80" height="54" rx="16" fill="${on ? night.mintEdge : night.bgDeep}"/><rect x="${x}" y="182" width="80" height="54" rx="16" fill="${on ? ink.mint : '#123F3A'}"/>${text(x + 40, 217, c, { size: 21, weight: 700, fill: on ? night.bg : '#fff', anchor: 'middle' })}`;
  })
  .join('')}</g>`;
  return svg({ width, box: [0, 0, W, 578], label: 'Screen Time limit compared with CalmLock', body: `${them}${us}` });
}

