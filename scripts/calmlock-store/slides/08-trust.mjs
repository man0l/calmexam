import { belowHeader, floating, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { lockShield, privacyCard } from '../art/index.mjs';

const copy = slides.find((s) => s.id === '08-trust');

const HIDDEN = [
  { x: 30, y: 332, size: 78, tilt: -12, opacity: 0.9 },
  { x: 340, y: 350, size: 70, tilt: 11, opacity: 0.8 },
  { x: -18, y: 458, size: 66, tilt: 9, opacity: 0.55 },
  { x: 384, y: 470, size: 76, tilt: -9, opacity: 0.6 },
];

const hidden = HIDDEN.map(
  ({ x, y, size, tilt, opacity }) =>
    `<div class="hidden-app" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px;border-radius:${size * 0.27}px;transform:rotate(${tilt}deg);opacity:${opacity}"><i></i></div>`,
).join('');

const css = `.hidden-app{position:absolute;z-index:1;overflow:hidden;background:linear-gradient(160deg,rgba(232,246,241,.34),rgba(143,216,196,.1));box-shadow:inset 0 0 0 1.5px rgba(214,255,242,.34),0 18px 30px rgba(0,0,0,.28)}
.hidden-app i{position:absolute;inset:24%;border-radius:50%;background:rgba(232,246,241,.8);filter:blur(9px)}`;

export default {
  name: '08-trust',
  captures: [],
  render: () =>
    slide({
      tone: 'lagoon',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      size: 'xl',
      css,
      body: hidden + floating(lockShield({ size: 304, glow: 0.7 }), { top: belowHeader(4), z: 2 }) + floating(privacyCard({ width: 368 }), { bottom: 64 }),
    }),
};
