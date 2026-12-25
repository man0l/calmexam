import { belowHeader, floating, slide } from '../engine.mjs';
import { slides } from '../copy.mjs';
import { compareCard } from '../art/index.mjs';
import { night } from '../art/util.mjs';
import { ink } from '../tokens.mjs';

const copy = slides.find((s) => s.id === '04-different');

const half = (y, h, width) => compareCard({ width, app: 'Instagram' }).replace(/height="[\d.]+" viewBox="[^"]+"/, `height="${(width * h) / 384}" viewBox="0 ${y} 384 ${h}"`);

export default {
  name: '04-different',
  captures: [],
  render: () =>
    slide({
      tone: 'tide',
      headline: copy.headline,
      sub: copy.sub,
      footer: copy.footer,
      size: 56,
      maxLines: 4,
      css: `.limit svg>g:last-child,.lock svg>g:first-child,.limit svg>g>text:first-child,.limit svg>g>text:last-of-type,.limit svg>g>rect:last-of-type{display:none}
.limit svg{filter:drop-shadow(0 22px 34px rgba(3,15,32,.5))}
.lock .floating{filter:drop-shadow(0 26px 40px rgba(3,15,32,.6))}
.skip{padding:7px 18px 9px;border-radius:99px;background:${night.bgDeep};color:${ink.sand};font-size:22px;line-height:28px;font-weight:700;letter-spacing:-.4px;white-space:nowrap}
.aura{position:absolute;left:-60px;right:-60px;bottom:-60px;height:460px;z-index:2;background:radial-gradient(50% 50% at 50% 50%,rgba(143,240,210,.5),rgba(143,240,210,.2) 55%,transparent)}`,
      body:
        `<div class="limit">${floating(half(28, 246, 352), { top: belowHeader(30), tilt: -2.5, z: 3 })}${floating('<div class="skip">Easy to skip</div>', { top: belowHeader(222), left: 44, tilt: -2.5, z: 4 })}</div><i class="aura"></i>` +
        `<div class="lock">${floating(half(306, 271, 408), { bottom: 30, z: 4 })}</div>`,
    }),
};
