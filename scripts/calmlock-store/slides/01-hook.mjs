import { slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '01-hook');

export default {
  name: '01-hook',
  captures: [],
  render: () => slide({ tone: 'lagoon', headline: copy.headline, sub: copy.sub, footer: copy.footer }),
};
