import type { TextStyle } from 'react-native';
import { fonts } from './typography';

export const night = {
  bg: '#061E1C',
  bgDeep: '#03110F',
  raised: '#0C2C29',
  raisedPressed: '#123733',
  raisedEdge: '#041513',
  lifted: '#134640',
  liftedInset: '#0B312D',
  liftedLine: 'rgba(143, 216, 196, 0.2)',
  liftedTop: 'rgba(143, 216, 196, 0.42)',
  liftedEdge: '#020D0C',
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
  lift: '#123F3A',
  liftPressed: '#195049',
  liftEdge: '#0B2E2A',
  liftLine: 'rgba(143, 216, 196, 0.24)',
  paperEdge: '#A9CFC4',
  answerFill: 'rgba(143, 216, 196, 0.14)',
  correctFill: '#17523C',
  wrongFill: '#40291F',
  wrongEdge: '#8A4636',
} as const;

export interface AppTileColors {
  bg: string;
  fg: string;
  glyph: string;
  gradient?: readonly { offset: number; color: string }[];
  accents?: readonly string[];
  outline?: string;
}

export const appTiles: Record<string, AppTileColors> = {
  Instagram: {
    bg: '#D6249F',
    fg: '#FFFFFF',
    glyph: 'Ig',
    gradient: [
      { offset: 0, color: '#FDF497' },
      { offset: 0.05, color: '#FDF497' },
      { offset: 0.45, color: '#FD5949' },
      { offset: 0.6, color: '#D6249F' },
      { offset: 0.9, color: '#285AEB' },
    ],
  },
  TikTok: { bg: '#000000', fg: '#FFFFFF', glyph: 'Tt', accents: ['#25F4EE', '#FE2C55'] },
  Snapchat: { bg: '#FFFC00', fg: '#FFFFFF', glyph: 'Sc', outline: '#000000' },
  WhatsApp: { bg: '#25D366', fg: '#FFFFFF', glyph: 'W' },
  Facebook: { bg: '#FFFFFF', fg: '#0866FF', glyph: 'f' },
  YouTube: { bg: '#FFFFFF', fg: '#FF0000', glyph: 'Yt' },
  X: { bg: '#000000', fg: '#FFFFFF', glyph: 'X' },
  Reddit: { bg: '#FF4500', fg: '#FFFFFF', glyph: 'R' },
  Netflix: { bg: '#000000', fg: '#E50914', glyph: 'N' },
  Games: { bg: '#5B4BDB', fg: '#FFFFFF', glyph: 'G' },
};

export const nightType = {
  hero: { fontFamily: fonts.bold, fontSize: 96, lineHeight: 100, letterSpacing: -3, fontVariant: ['tabular-nums'] },
  big: { fontFamily: fonts.bold, fontSize: 64, lineHeight: 70, letterSpacing: -2, fontVariant: ['tabular-nums'] },
  chart: { fontSize: 12 },
  chartStrong: { fontSize: 13 },
  prompt: { fontFamily: fonts.medium, fontSize: 22, lineHeight: 32, letterSpacing: -0.3, fontVariant: ['tabular-nums'] },
  choice: { fontFamily: fonts.medium, fontSize: 20, lineHeight: 28, fontVariant: ['tabular-nums'] },
  answer: { fontFamily: fonts.bold, fontSize: 32, lineHeight: 40, letterSpacing: -0.6, fontVariant: ['tabular-nums'] },
} as const satisfies Record<string, TextStyle>;
