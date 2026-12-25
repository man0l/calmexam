import { ink } from '../tokens.mjs';
import { LOGOS, TILES } from './logos.mjs';
import { FONT, lockGlyph, night, svg, uid } from './util.mjs';

const SHIFT = 0.7;
const GLOSSY = new Set(['#000000']);

export const APPS = Object.keys(TILES);

export function tileGroup(name, { x = 0, y = 0, size = 100, locked = true, tilt = 0, dim = 0, badge = 1, badgeSide = 'right', shadow = true } = {}) {
  const id = uid('tile');
  const tile = TILES[name] ?? { bg: night.raised, fg: '#FFFFFF', glyph: name.slice(0, 1) };
  const logo = LOGOS[name];
  const k = size / 100;
  const defs = [
    `<linearGradient id="${id}-edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${GLOSSY.has(tile.bg) ? 0.42 : 0.6}"/><stop offset=".4" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity="${GLOSSY.has(tile.bg) ? 0.16 : 0}"/></linearGradient>`,
    `<filter id="${id}-shadow" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#000" flood-opacity=".5"/></filter>`,
    `<filter id="${id}-badge" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#000" flood-opacity=".45"/></filter>`,
  ];
  if (tile.gradient) {
    defs.push(
      `<radialGradient id="${id}-bg" gradientUnits="userSpaceOnUse" cx="30" cy="107" r="150">${tile.gradient.map((s) => `<stop offset="${s.offset}" stop-color="${s.color}"/>`).join('')}</radialGradient>`,
    );
  }
  const bg = tile.gradient ? `url(#${id}-bg)` : tile.bg;
  let mark;
  if (logo) {
    const m = (logo.scale * 100) / 26;
    const at = 50 - (logo.scale * 100) / 2 + m;
    const accents = (tile.accents ?? []).map((c, i) => `<path d="${logo.d}" fill="${c}" transform="translate(${i ? SHIFT : -SHIFT} ${i ? SHIFT : -SHIFT})"/>`).join('');
    const outline = tile.outline ? ` stroke="${tile.outline}" stroke-width="1.4" stroke-linejoin="round"` : '';
    mark = `<g transform="translate(${at} ${at}) scale(${m})">${accents}<path d="${logo.d}" fill="${tile.fg}"${outline}/></g>`;
  } else {
    mark = `<text x="50" y="63" font-family="${FONT}" font-size="38" font-weight="700" fill="${tile.fg}" text-anchor="middle">${tile.glyph}</text>`;
  }
  const lock = locked
    ? `<g transform="translate(${badgeSide === 'left' ? 12 : 88} 88) scale(${badge})"><g filter="url(#${id}-badge)"><circle r="23" fill="${night.bg}"/></g><circle r="19.5" fill="${ink.mint}"/><path d="M-15.5 -6.5a17 17 0 0 1 31 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>${lockGlyph(0, -0.8, 1.02, night.bg, ink.mint)}</g>`
    : '';
  return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${tilt} 50 50)"><defs>${defs.join('')}</defs>
<g${shadow ? ` filter="url(#${id}-shadow)"` : ''}><rect width="100" height="100" rx="26" fill="${bg}"/></g>${mark}
${dim ? `<rect width="100" height="100" rx="26" fill="${night.bg}" opacity="${dim}"/>` : ''}
<rect x=".7" y=".7" width="98.6" height="98.6" rx="25.4" fill="none" stroke="url(#${id}-edge)" stroke-width="1.4"/>${lock}</g>`;
}

export function appTile(name, { size = 112, locked = true, tilt = 0, dim = 0, badgeSide = 'right' } = {}) {
  return svg({ width: size, box: [0, 0, 100, 100], label: locked ? `${name}, locked` : name, body: tileGroup(name, { locked, tilt, dim, badgeSide }) });
}
