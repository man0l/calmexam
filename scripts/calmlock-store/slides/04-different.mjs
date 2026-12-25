import { slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '04-different');

export default {
  name: '04-different',
  captures: [],
  render: () => slide({ tone: 'lagoon', headline: copy.headline, sub: copy.sub, footer: copy.footer }),
};
