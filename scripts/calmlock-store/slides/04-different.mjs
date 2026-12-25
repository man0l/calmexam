import { belowHeader, floating, pulled, slide, union } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { night } from '../art/util.mjs';
import { ink } from '../tokens.mjs';

const copy = slides.find((s) => s.id === '04-different');
const QUESTION = 'unlock&app=none&seed=422';
const WIDTH = 392;
const BOTTOM = 22;

const hand = `<svg class="hand" width="78" height="84" viewBox="-24 -10 58 64"><g transform="rotate(-16)"><path d="M-6.5 0a6.5 6.5 0 0 1 13 0v17l12.5 2.7c5 1.1 8 4.8 7.4 10l-1.9 15.3c-.7 5.3-4.6 9-10 9H4c-4 0-7-1.6-9.3-4.7L-18.7 31c-2-2.8-1.5-6 1-7.9 2.4-1.8 5.4-1.4 7.5.7l3.7 3.7z" fill="${ink.white}" stroke="${night.bg}" stroke-width="2.2" stroke-linejoin="round"/></g></svg>`;

const limit = `<div class="limit"><div class="ignore">Ignore limit<i class="ripple"></i>${hand}</div><span>Easy to skip</span></div>`;

const CSS = `header{left:8px;right:8px}
.label{font-size:22px;line-height:28px;font-weight:700;letter-spacing:-.4px;white-space:nowrap}
.limit{width:328px;height:128px;padding:16px 22px 0;border-radius:26px;background:rgba(6,24,46,.42);box-shadow:inset 0 0 0 1.5px rgba(201,228,255,.3)}
.ignore{position:relative;height:60px;padding-left:26px;border-radius:30px;background:rgba(201,228,255,.1);box-shadow:inset 0 0 0 1.5px rgba(201,228,255,.36);color:${ink.white};font-size:24px;line-height:59px;font-weight:600;letter-spacing:-.5px}
.ripple{position:absolute;right:28px;top:-2px;width:64px;height:64px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.5) 0 36%,rgba(255,255,255,.2) 37% 68%,rgba(255,255,255,.09) 69%)}
.hand{position:absolute;right:9px;top:17px;overflow:visible;filter:drop-shadow(0 8px 12px rgba(3,15,32,.5))}
.limit span{display:block;margin:8px 0 0 26px;color:${ink.muted};font-size:20px;line-height:26px;font-weight:600;letter-spacing:-.2px}
.aura{position:absolute;left:-90px;right:-90px;bottom:-60px;height:680px;z-index:2;background:radial-gradient(50% 50% at 50% 50%,rgba(143,240,210,.5),rgba(143,240,210,.24) 62%,transparent)}
.solid .pulled.glow{box-shadow:0 0 0 1px rgba(143,240,210,.5),0 0 26px rgba(143,240,210,.6),0 0 80px rgba(143,240,210,.5)}
.solid .pulled>div:after{box-shadow:inset 0 0 0 3px ${ink.mint}}`;

export default {
  name: '04-different',
  captures: [QUESTION],
  render: ({ shots, rects }) => {
    const r = rects[QUESTION];
    const question = union([r['problem-card'], r['unlock-option-0'], r['unlock-option-3']], 12);
    const height = (question.h * WIDTH) / question.w;
    return slide({
      ...copy,
      tone: 'tide',
      size: 56,
      css: CSS,
      body:
        floating('<div class="label">A time limit</div>', { top: belowHeader(20), left: 24 }) +
        floating(limit, { top: belowHeader(60), tilt: -3.5 }) +
        '<i class="aura"></i>' +
        floating(`<div class="label" style="color:${ink.mint}">CalmLock</div>`, { bottom: BOTTOM + height + 10, left: 24 }) +
        `<div class="solid">${pulled(shots[QUESTION], question, { bottom: BOTTOM, width: WIDTH, radius: 30, z: 4 })}</div>`,
    });
  },
};
