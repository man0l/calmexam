import { appTile, lockShield } from '../art/index.mjs';
import { slides } from '../copy.mjs';
import { floating, pulled, slide, union } from '../engine.mjs';

const QUESTION = 'unlock&app=none&seed=446';
const ANSWERS = 3;

const TILES = [
  { app: 'Instagram', size: 124, tilt: -11, badgeSide: 'left', at: { left: 12, below: 14, z: 3 } },
  { app: 'TikTok', size: 124, tilt: 10, badgeSide: 'right', at: { right: 12, below: 10, z: 3 } },
  { app: 'Snapchat', size: 112, tilt: 8, badgeSide: 'left', at: { left: 40, below: 112, z: 2 } },
  { app: 'YouTube', size: 112, tilt: -8, badgeSide: 'right', at: { right: 40, below: 112, z: 2 } },
];

const CSS = 'header{top:44px}header p{margin-top:12px;font-size:30px;line-height:36px;font-weight:700;letter-spacing:-.6px;color:#fff}';

const answerSheet = (rects) =>
  union([rects['problem-card'], ...Array.from({ length: ANSWERS }, (_, i) => rects[`unlock-option-${i}`])], 7);

export const hookSlide = (copy, { size = 70, lock = 306, tiles = 1 } = {}) => ({
  name: copy.id,
  captures: [QUESTION],
  render: ({ shots, rects }) =>
    slide({
      tone: 'tide',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      css: CSS,
      size,
      body: [
        floating(lockShield({ size: lock, glow: 0.7 }), { below: 4, z: 1 }),
        ...TILES.map(({ app, at, size: tile, ...look }) => floating(appTile(app, { ...look, size: tile * tiles }), { ...at, below: at.below * tiles })),
        pulled(shots[QUESTION], answerSheet(rects[QUESTION]), { bottom: 58, width: 378, radius: 28, z: 4 }),
      ].join(''),
    }),
});

export default hookSlide(slides.find((s) => s.id === '01-hook'));
