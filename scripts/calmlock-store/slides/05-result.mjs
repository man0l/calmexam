import { slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '05-result');

export default {
  name: '05-result',
  captures: [],
  render: () => slide({ tone: 'lagoon', headline: copy.headline, sub: copy.sub, footer: copy.footer }),
};
