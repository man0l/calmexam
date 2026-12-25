import { ink } from '../tokens.mjs';
import { haloShape, padlockGroup } from './stone.mjs';
import { tileGroup } from './tile.mjs';
import { svg, uid } from './util.mjs';

const SPOTS = [
  { x: 74, y: 84, s: 124, tilt: -11 },
  { x: 328, y: 74, s: 112, tilt: 10 },
  { x: 70, y: 322, s: 112, tilt: 9 },
  { x: 326, y: 326, s: 124, tilt: -9 },
  { x: 200, y: 20, s: 66, tilt: 4 },
  { x: 200, y: 398, s: 66, tilt: -4 },
];

export function orbit({ apps = ['Instagram', 'TikTok', 'Snapchat', 'YouTube'], size = 400 } = {}) {
  const id = uid('orbit');
  const rings = [112, 166, 222]
    .map((r, i) => `<circle cx="200" cy="206" r="${r}" fill="none" stroke="${ink.mint}" stroke-opacity="${0.34 - i * 0.09}" stroke-width="1.3" ${i === 1 ? 'stroke-dasharray="1 9" stroke-linecap="round"' : ''}/>`)
    .join('');
  const beads = [[366, 206, 4], [36, 206, 3], [178, 41.4, 3.5], [240, 367, 3]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="${ink.mint}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${ink.mint}"/>`)
    .join('');
  const tiles = apps
    .slice(0, SPOTS.length)
    .map((name, i) => {
      const { x, y, s, tilt } = SPOTS[i];
      return `${haloShape(`${id}-t${i}`, x, y, s * 0.95, s * 0.95, 0.2)}${tileGroup(name, { x: x - s / 2, y: y - s / 2, size: s, tilt, badge: 1.2, badgeSide: x < 200 ? 'left' : 'right' })}`;
    })
    .join('');
  return svg({
    width: size,
    box: [0, 0, 400, 410],
    label: `${apps.join(', ')} locked by CalmLock`,
    body: `${haloShape(`${id}-halo`, 200, 206, 250, 250, 0.26)}${rings}${beads}<g transform="translate(200 206) scale(1.52) translate(-100 -98)">${padlockGroup({ glow: 0.55, rings: 2 })}</g>${tiles}`,
  });
}
