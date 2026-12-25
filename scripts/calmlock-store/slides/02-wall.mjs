import { appTile } from '../art/index.mjs';
import { slides } from '../copy.mjs';
import { belowHeader, floating, phone, pulled, slide, union } from '../engine.mjs';

const UNLOCK = 'unlock&app=none&seed=12';
const copy = slides.find((s) => s.id === '02-wall');

export default {
  name: '02-wall',
  captures: [UNLOCK],
  render: ({ shots, rects }) => {
    const r = rects[UNLOCK];
    const question = union([r['problem-card'], r['unlock-option-0'], r['unlock-option-3']], { x: 10, y: 12 });
    return slide({
      ...copy,
      tone: 'lagoon',
      size: 56,
      scrim: true,
      body:
        phone(shots[UNLOCK], { below: 14, width: 394 }) +
        pulled(shots[UNLOCK], question, { top: belowHeader(198), width: 412 }) +
        floating(appTile('TikTok', { size: 136 }), { top: belowHeader(38), right: 18, tilt: 8, z: 4 }),
    });
  },
};
