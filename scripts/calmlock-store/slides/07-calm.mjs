import { belowHeader, phone, phoneSize, pulled, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '07-calm');
const SCREEN = 'unlock-wrong&app=none&seed=12';
const SOLUTION = `${SCREEN}&insets=0,40,0,40`;
const PHONE_GAP = 32;

export default {
  name: '07-calm',
  captures: [SCREEN, SOLUTION],
  render: ({ shots, rects }) => {
    const top = rects[SCREEN]['unlock-option-0'].y - 86;
    const last = rects[SCREEN]['unlock-option-2'];
    const visible = last.y + last.h + 10 - top;
    const { u } = phoneSize();
    return slide({
      tone: 'tide',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      size: 56,
      css: 'h1{margin:0 -18px}h1 em{white-space:nowrap}.phone{-webkit-mask-image:linear-gradient(180deg,transparent,#000 30px)!important}',
      body:
        phone(shots[SCREEN], { below: PHONE_GAP, crop: { y: top, h: visible + 60 } }) +
        pulled(shots[SOLUTION], rects[SOLUTION]['solution-card'], { top: belowHeader(PHONE_GAP + visible * u + 12), width: 420, radius: 24 }),
    });
  },
};
