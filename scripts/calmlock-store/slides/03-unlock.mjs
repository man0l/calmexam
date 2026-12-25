import { appTile } from '../art/index.mjs';
import { floating, phone, phoneSize, pulled, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { CANVAS, tones } from '../tokens.mjs';

const copy = slides.find((s) => s.id === '03-unlock');
const STEADY = 'unlock-steady&app=TikTok';
const GAP = 14;

export default {
  name: '03-unlock',
  captures: [STEADY],
  render: ({ shots, rects }) => {
    const stone = rects[STEADY]['unlock-stone'];
    const stats = rects[STEADY]['unlock-stats'];
    const width = 388;
    const card = { x: 14, y: stone.y + 62, w: 362 };
    card.h = stats.y - 12 - card.y;
    const cardWidth = CANVAS.width - 16;
    const { u, edge } = phoneSize(width);
    const height = (card.h * cardWidth) / card.w;
    const top = (gap) => `calc(var(--header-bottom) + ${gap - height}px)`;
    const covered = GAP + edge + (stats.y + stats.h) * u + 8;
    return slide({
      tone: 'moss',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      css: `.fade{position:absolute;left:0;right:0;bottom:0;height:44px;z-index:2;background:linear-gradient(180deg,transparent,${tones.moss.shade})}`,
      body:
        phone(shots[STEADY], { below: GAP, width }) +
        '<div class="fade"></div>' +
        pulled(shots[STEADY], card, { top: top(covered), width: cardWidth, radius: 34 }) +
        floating(appTile('TikTok', { size: 104, locked: false }), { top: top(covered - 54), right: 16, tilt: 9, z: 4 }),
    });
  },
};
