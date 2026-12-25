import { phone, slide } from '../engine.mjs';

export default {
  name: '02-wall',
  captures: ['unlock'],
  render: ({ shots }) =>
    slide({
      tone: 'tide',
      headline: 'Open TikTok?\n*Answer first.*',
      body: phone(shots.unlock, { top: 250 }),
    }),
};
