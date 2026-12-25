import { appTile } from '../art/index.mjs';
import { belowHeader, floating, phone, phoneSize, pulled, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { CANVAS } from '../tokens.mjs';

const copy = slides.find((s) => s.id === '03-unlock');
const STEADY = 'unlock-steady&app=none';
const GAP = 16;
const PHONE_WIDTH = 352;
const CARD_WIDTH = CANVAS.width - 20;

export default {
  name: '03-unlock',
  captures: [STEADY],
  render: ({ shots, rects }) => {
    const { 'unlock-stone': stone, 'unlock-stats': stats, 'unlock-done': button } = rects[STEADY];
    const { u, edge } = phoneSize(PHONE_WIDTH);
    const inPhone = (y) => GAP + edge + y * u;
    const cardBottom = (inPhone(stats.y + stats.h) + inPhone(button.y)) / 2;
    const crop = { x: 0, y: stone.y + 8, w: 390 };
    crop.h = stats.y - 70 - crop.y;
    const cardTop = cardBottom - (crop.h * CARD_WIDTH) / crop.w;
    return slide({
      tone: 'mint',
      size: 60,
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      css: '.phone .home{display:none}.pulled.glow{box-shadow:0 0 34px rgba(6,48,43,.34),0 6px 10px -4px rgba(2,20,18,.5)}',
      body:
        phone(shots[STEADY], { below: GAP, width: PHONE_WIDTH }) +
        pulled(shots[STEADY], crop, { top: belowHeader(cardTop), width: CARD_WIDTH, radius: 34 }) +
        floating(appTile('TikTok', { size: 100, locked: false }), { top: belowHeader(cardTop - 50), right: 14, tilt: 9, z: 4 }),
    });
  },
};
