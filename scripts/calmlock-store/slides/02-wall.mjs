import { belowHeader, phone, pulled, slide, union } from '../engine.mjs';

const UNLOCK = 'unlock&app=TikTok';

export default {
  name: '02-wall',
  captures: [UNLOCK],
  render: ({ shots, rects }) => {
    const r = rects[UNLOCK];
    const question = union([r['problem-prompt'], r['unlock-option-0'], r['unlock-option-3']], { x: 12, y: 14 });
    question.y -= 42;
    question.h += 42;
    return slide({
      tone: 'tide',
      headline: 'Open TikTok?\n*Answer first.*',
      footer: ['Digital SAT Math', 'No account', 'No ads'],
      body: phone(shots[UNLOCK], { below: 26, width: 372 }) + pulled(shots[UNLOCK], question, { top: belowHeader(164), width: 424 }),
    });
  },
};
