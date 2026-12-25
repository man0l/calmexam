export const CANVAS = { width: 440, height: 956, scale: 3 };
export const APP_VIEWPORT = { width: 390, height: 844, scale: 5 };
export const APP_INSETS = { top: 59, right: 0, bottom: 30, left: 0 };

export const tones = {
  lagoon: { top: '#0F6458', mid: '#0A4840', bottom: '#04211E', glow: 'rgba(143, 232, 206, 0.42)', shape: '#8FE8CE', shade: '#021715' },
  tide: { top: '#123A6B', mid: '#1B5C93', bottom: '#071B33', glow: 'rgba(130, 200, 255, 0.46)', shape: '#8CCBFF', shade: '#030F20' },
  moss: { top: '#1D3D22', mid: '#2F5C31', bottom: '#4A7A40', glow: 'rgba(196, 232, 150, 0.36)', shape: '#C6E8A0', shade: '#08190D' },
  mint: { top: '#DDF8EE', mid: '#B9F4E1', bottom: '#8FF0D2', glow: 'rgba(255, 255, 255, 0.8)', shape: '#FFFFFF', shade: '#5CCFAE', light: true },
};
export const TONE_ORDER = ['lagoon', 'tide', 'moss'];

export const ink = {
  white: '#FFFFFF',
  mint: '#8FF0D2',
  muted: '#C9E4DD',
  faint: '#5F8C85',
  raised: '#0C2C29',
  line: 'rgba(255, 255, 255, 0.09)',
  lineStrong: 'rgba(143, 216, 196, 0.45)',
  rust: '#E08A73',
  rustSoft: 'rgba(196, 85, 60, 0.2)',
  amber: '#D9962B',
  sand: '#F2D9A9',
};

export const inkOnLight = { text: '#06302B', accent: '#0F6458', muted: '#1F5850' };

export const type = {
  headline: { size: 50, line: 54, weight: 800, tracking: -1.4 },
  sub: { size: 20, line: 27, weight: 500, tracking: -0.2 },
  footer: { size: 15, line: 20, weight: 600, tracking: 0 },
  giant: { size: 150, line: 150, weight: 800, tracking: -6 },
};

export const headlineSizes = {
  auto: { max: 70, min: 36, height: 216 },
  xl: { max: 88, min: 48, height: 290 },
  lg: { max: 60, min: 36, height: 230 },
  md: { max: 48, min: 32, height: 170 },
  sm: { max: 38, min: 28, height: 130 },
};
export const headlineRatio = { line: 1.05, tracking: -0.035 };

export const space = { edge: 24, top: 52, gap: 14, below: 28, footer: 26 };
export const phone = { width: 388, radius: 55, bezel: 9, rim: 3 };
export const card = { radius: 22 };
