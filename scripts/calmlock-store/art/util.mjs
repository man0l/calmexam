let counter = 0;
export const uid = (prefix) => `cl-${prefix}-${(counter += 1)}`;

export const night = {
  bg: '#061E1C',
  bgDeep: '#03110F',
  raised: '#0C2C29',
  stoneTop: '#E8F6F1',
  stoneMid: '#8FD8C4',
  stoneLow: '#2E7F73',
  mintEdge: '#4FA593',
  sheet: '#F2F2F7',
  sheetInk: '#1C1C1E',
  sheetBlue: '#0A84FF',
  sheetLine: 'rgba(60, 60, 67, 0.29)',
};

export const FONT = 'Lexend, sans-serif';
export const IOS_FONT = "'SF Pro Text', -apple-system, Inter, Lexend, sans-serif";

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const svg = ({ width, box, label = '', body }) => {
  const [, , w, h] = box;
  const height = Math.round(((width * h) / w) * 100) / 100;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${box.join(' ')}" role="img" aria-label="${esc(label).replace(/"/g, '&quot;')}" style="display:block;overflow:visible;flex:none">${body}</svg>`;
};

export const text = (x, y, value, { size = 16, weight = 600, fill = '#FFFFFF', anchor = 'start', tracking = 0, font = FONT, opacity = 1 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${tracking}" opacity="${opacity}">${esc(value)}</text>`;

export const lockGlyph = (cx, cy, s, color, hole) => `<g transform="translate(${cx} ${cy}) scale(${s})">
<path d="M-6 -2v-5a6 6 0 0 1 12 0v5" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>
<rect x="-10" y="-3" width="20" height="15" rx="4" fill="${color}"/>
<circle cx="0" cy="4.5" r="2.1" fill="${hole}"/></g>`;
