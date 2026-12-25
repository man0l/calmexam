import { belowHeader, phone, pulled, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '06-practice');

const CARD = { width: 424, gap: 108 };
const PHONE = { width: 388, lift: 74 };

export default {
  name: '06-practice',
  captures: ['progress'],
  render: ({ shots, rects }) => {
    const card = rects.progress['weak-topics'];
    return slide({
      tone: 'moss',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      body:
        phone(shots.progress, { top: belowHeader(CARD.gap - PHONE.lift), width: PHONE.width, dim: 0.3 }) +
        pulled(shots.progress, card, { top: belowHeader(CARD.gap), width: CARD.width, radius: 24 }),
    });
  },
};
