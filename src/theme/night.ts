import type { TextStyle } from 'react-native';
import { fonts } from './typography';

export const night = {
  bg: '#061E1C',
  bgDeep: '#03110F',
  raised: '#0C2C29',
  raisedPressed: '#123733',
  raisedEdge: '#041513',
  line: 'rgba(255, 255, 255, 0.09)',
  lineStrong: 'rgba(143, 216, 196, 0.45)',
  glow: '#8FD8C4',
  glowSoft: 'rgba(143, 216, 196, 0.16)',
  glowFaint: 'rgba(143, 216, 196, 0.06)',
  stoneTop: '#E8F6F1',
  stoneMid: '#8FD8C4',
  stoneLow: '#2E7F73',
  stoneShadow: 'rgba(0, 0, 0, 0.35)',
  mintPressed: '#76C9B2',
  mintEdge: '#4FA593',
  muted: '#9CC9C0',
  faint: '#5F8C85',
  white: '#FFFFFF',
  correctSoft: 'rgba(46, 148, 102, 0.22)',
  wrongSoft: 'rgba(196, 85, 60, 0.2)',
  wrongLine: '#E08A73',
  sandLine: '#F2D9A9',
  sheet: '#F2F2F7',
  sheetInk: '#1C1C1E',
  sheetBlue: '#0A84FF',
  sheetLine: 'rgba(60, 60, 67, 0.29)',
} as const;

export const appTiles: Record<string, { bg: string; fg: string; glyph: string }> = {
  Instagram: { bg: '#C13584', fg: '#FFFFFF', glyph: 'Ig' },
  TikTok: { bg: '#111111', fg: '#FFFFFF', glyph: 'Tt' },
  YouTube: { bg: '#E62117', fg: '#FFFFFF', glyph: 'Yt' },
  Snapchat: { bg: '#FFFC00', fg: '#111111', glyph: 'Sc' },
  X: { bg: '#000000', fg: '#FFFFFF', glyph: 'X' },
  Reddit: { bg: '#FF4500', fg: '#FFFFFF', glyph: 'R' },
  Facebook: { bg: '#1877F2', fg: '#FFFFFF', glyph: 'f' },
  Netflix: { bg: '#141414', fg: '#E50914', glyph: 'N' },
  Games: { bg: '#5B4BDB', fg: '#FFFFFF', glyph: 'G' },
};

export const nightType = {
  hero: { fontFamily: fonts.bold, fontSize: 96, lineHeight: 100, letterSpacing: -3, fontVariant: ['tabular-nums'] },
  big: { fontFamily: fonts.bold, fontSize: 64, lineHeight: 70, letterSpacing: -2, fontVariant: ['tabular-nums'] },
  chart: { fontSize: 12 },
  chartStrong: { fontSize: 13 },
} as const satisfies Record<string, TextStyle>;
