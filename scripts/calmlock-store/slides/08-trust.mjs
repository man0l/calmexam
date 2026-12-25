import { belowHeader, floating, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { lockShield, privacyCard } from '../art/index.mjs';
import { ink } from '../tokens.mjs';

const copy = slides.find((s) => s.id === '08-trust');

const ROWS = [
  { icon: 'shield', title: 'Apple Screen Time', sub: 'Locks run on Apple’s own system' },
  { icon: 'eyeOff', title: 'Your apps stay private', sub: 'CalmLock never sees your apps' },
  { icon: 'lock', title: 'No account', sub: 'No ads' },
];

const rings = `<svg class="rings" viewBox="0 0 440 440">${[
  [150, 0.24, 0.07],
  [194, 0.16, 0.045],
  [238, 0.09, 0.025],
]
  .map(([r, line, fill]) => `<circle cx="220" cy="220" r="${r}" fill="${ink.mint}" fill-opacity="${fill}" stroke="${ink.mint}" stroke-opacity="${line}" stroke-width="1.5"/>`)
  .join('')}</svg>`;

const css = `.rings{position:absolute;left:0;top:calc(var(--header-bottom) - 48px);width:440px;height:440px;overflow:visible;z-index:1}
.floating text[font-size="15.5"]{font-size:17px;letter-spacing:-.2px}
.floating text[x="98"]{transform:translateX(-4px)}`;

export default {
  name: '08-trust',
  captures: [],
  render: () =>
    slide({
      tone: 'lagoon',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      size: 60,
      css,
      body: rings + floating(lockShield({ size: 332, glow: 0.7 }), { top: belowHeader(2), z: 2 }) + floating(privacyCard({ width: 408, rows: ROWS }), { bottom: 48 }),
    }),
};
