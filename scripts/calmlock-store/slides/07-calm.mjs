import { belowHeader, phone, pulled, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '07-calm');
const SCREEN = 'unlock-wrong&app=TikTok';
const FULL = 'unlock-wrong&app=TikTok&insets=0,0,0,0';

export default {
  name: '07-calm',
  captures: [SCREEN, FULL],
  render: ({ shots, rects }) =>
    slide({
      tone: 'tide',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      body:
        phone(shots[SCREEN], { below: 22, width: 356, crop: { y: 0, h: 560 } }) +
        pulled(shots[FULL], rects[FULL]['solution-card'], { bottom: 124, width: 420, radius: 22 }) +
        pulled(shots[FULL], rects[FULL]['unlock-retry'], { bottom: 36, width: 372, radius: 18, glow: false }),
    }),
};
