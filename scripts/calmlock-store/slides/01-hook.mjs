import { appTile, lockShield } from '../art/index.mjs';
import { slides } from '../copy.mjs';
import { floating, pulled, slide } from '../engine.mjs';

const QUESTION = 'unlock&app=Instagram';

const TILES = [
  { app: 'Instagram', size: 134, tilt: -11, badgeSide: 'left', at: { left: 14, below: 28 } },
  { app: 'TikTok', size: 130, tilt: 10, badgeSide: 'right', at: { right: 14, below: 22 } },
  { app: 'Snapchat', size: 122, tilt: 9, badgeSide: 'left', at: { left: 30, bottom: 314 } },
  { app: 'YouTube', size: 126, tilt: -9, badgeSide: 'right', at: { right: 30, bottom: 316 } },
];

const CSS = 'header p{font-size:19px;letter-spacing:-.35px;white-space:nowrap}';

export const hookSlide = (copy, { maxLines, lock = 376 } = {}) => ({
  name: copy.id,
  captures: [QUESTION],
  render: ({ shots, rects }) =>
    slide({
      tone: 'tide',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      css: CSS,
      maxLines,
      body: [
        floating(lockShield({ size: lock, glow: 0.7 }), { bottom: 278, z: 2 }),
        ...TILES.map(({ app, at, ...tile }) => floating(appTile(app, tile), at)),
        pulled(shots[QUESTION], rects[QUESTION]['problem-card'], { bottom: 64, width: 408, z: 4 }),
      ].join(''),
    }),
});

export default hookSlide(slides.find((s) => s.id === '01-hook'));
