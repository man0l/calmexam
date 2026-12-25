import { slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '07-calm');

export default {
  name: '07-calm',
  captures: [],
  render: () => slide({ tone: 'lagoon', headline: copy.headline, sub: copy.sub, footer: copy.footer }),
};
