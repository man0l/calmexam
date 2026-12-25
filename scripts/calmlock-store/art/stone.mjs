import { ink } from '../tokens.mjs';
import { night, svg, text, uid } from './util.mjs';

const STONE = 'M100 52c30 0 54 16 56 44 2 30-24 52-58 52s-56-18-55-48c1-28 27-48 57-48z';

export function haloShape(id, cx, cy, rx, ry, strength = 0.5) {
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${ink.mint}" stop-opacity="${strength}"/><stop offset=".45" stop-color="${ink.mint}" stop-opacity="${strength * 0.36}"/><stop offset=".75" stop-color="${ink.mint}" stop-opacity="${strength * 0.09}"/><stop offset="1" stop-color="${ink.mint}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
}

export function ripples(cx, cy, count = 3) {
  const rings = Array.from({ length: count }, (_, i) => `<ellipse cx="${cx}" cy="${cy}" rx="${62 + i * 17}" ry="${11 + i * 5}" fill="none" stroke="${ink.mint}" stroke-opacity="${0.42 - i * 0.11}" stroke-width="1.1"/>`);
  return rings.reverse().join('');
}

export function stoneBody() {
  const id = uid('stone');
  return `<defs>
<radialGradient id="${id}-body" cx="36%" cy="22%" r="92%"><stop offset="0" stop-color="#F3FCF8"/><stop offset=".22" stop-color="#C9EFE4"/><stop offset=".5" stop-color="${night.stoneMid}"/><stop offset=".8" stop-color="#4FA795"/><stop offset="1" stop-color="${night.stoneLow}"/></radialGradient>
<linearGradient id="${id}-rim" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#BDF3E4" stop-opacity="0"/><stop offset="1" stop-color="#C9FFF0" stop-opacity=".85"/></linearGradient>
<radialGradient id="${id}-shade" cx="50%" cy="20%" r="85%"><stop offset=".7" stop-color="#0B4A42" stop-opacity="0"/><stop offset="1" stop-color="#0B4A42" stop-opacity=".5"/></radialGradient>
<filter id="${id}-soft" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="${id}-vein" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation=".7"/></filter>
<clipPath id="${id}-clip"><path d="${STONE}"/></clipPath></defs>
<path d="${STONE}" fill="url(#${id}-body)"/>
<g clip-path="url(#${id}-clip)">
<path d="${STONE}" fill="url(#${id}-shade)"/>
<g fill="none" stroke="#fff" filter="url(#${id}-vein)"><path d="M38 124c30 10 78 12 122-14" stroke-opacity=".13" stroke-width="2.2"/><path d="M40 131c32 10 76 11 118-13" stroke-opacity=".08" stroke-width="1.2"/><path d="M44 78c30-14 74-16 112 4" stroke-opacity=".1" stroke-width="1.4"/></g>
<ellipse cx="80" cy="66" rx="25" ry="7.5" fill="#fff" opacity=".85" transform="rotate(-17 80 66)" filter="url(#${id}-soft)"/>
</g>
<path d="${STONE}" fill="none" stroke="url(#${id}-rim)" stroke-width="1.5"/>`;
}

export function stoneGroup({ glow = 0.6, rings = 3 } = {}) {
  const id = uid('scene');
  return `${haloShape(`${id}-halo`, 100, 102, 118, 108, glow)}${ripples(100, 149, rings)}
<defs><radialGradient id="${id}-cast"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".7" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="100" cy="149" rx="60" ry="11" fill="url(#${id}-cast)"/>${stoneBody()}`;
}

export function stone({ value = '10', unit = 'MINUTES', size = 320, glow = 0.6 } = {}) {
  const v = String(value);
  const fontSize = v.length > 3 ? 32 : v.length === 3 ? 42 : 54;
  const number = text(99, unit ? 100 + fontSize * 0.23 : 100 + fontSize * 0.36, v, { size: fontSize, weight: 800, fill: night.bg, anchor: 'middle', tracking: -fontSize * 0.045 });
  const caption = unit ? text(100.6, 128, unit, { size: 9.6, weight: 700, fill: night.bg, anchor: 'middle', tracking: 1.3 }) : '';
  return svg({ width: size, box: [20, 36, 160, 144], label: `${v} ${unit}`, body: `${stoneGroup({ glow })}${number}${caption}` });
}

export function padlockGroup({ glow = 0.6, rings = 3 } = {}) {
  const id = uid('lock');
  const shackle = 'M71 92V58a29 29 0 0 1 58 0v34';
  return `<defs>
<linearGradient id="${id}-bar" x1="0" y1="0" x2="1" y2=".9"><stop offset="0" stop-color="#F3FCF8"/><stop offset=".4" stop-color="#A9E4D4"/><stop offset="1" stop-color="#3E9484"/></linearGradient>
<linearGradient id="${id}-foot" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#0B4A42" stop-opacity="0"/><stop offset="1" stop-color="#0B4A42" stop-opacity=".75"/></linearGradient>
<radialGradient id="${id}-cast"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".7" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}-hole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night.bgDeep}"/><stop offset="1" stop-color="#0B3F39"/></linearGradient></defs>
${haloShape(`${id}-halo`, 100, 104, 122, 118, glow)}${ripples(100, 167, rings)}
<ellipse cx="100" cy="167" rx="60" ry="11" fill="url(#${id}-cast)"/>
<path d="${shackle}" fill="none" stroke="url(#${id}-bar)" stroke-width="16"/>
<path d="${shackle}" fill="none" stroke="url(#${id}-foot)" stroke-width="16"/>
<path d="M66.5 84V58a33.5 33.5 0 0 1 48-30" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.2" stroke-linecap="round"/>
<g transform="translate(0 18)">${stoneBody()}
<path d="M100 85a11.5 11.5 0 0 1 6 21.3l3.4 15.2a3 3 0 0 1-3 3.7H93.6a3 3 0 0 1-3-3.7l3.4-15.2A11.5 11.5 0 0 1 100 85z" fill="url(#${id}-hole)"/>
<path d="M90.7 125.2h18.6" stroke="#fff" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/></g>`;
}

export function lockShield({ size = 300, glow = 0.6 } = {}) {
  return svg({ width: size, box: [14, 14, 172, 180], label: 'CalmLock stone lock', body: padlockGroup({ glow }) });
}
