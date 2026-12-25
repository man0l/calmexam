import { slide } from '../engine.mjs';
import { slides } from '../copy.mjs';

const copy = slides.find((s) => s.id === '06-practice');

export default {
  name: '06-practice',
  captures: [],
  render: () => slide({ tone: 'lagoon', headline: copy.headline, sub: copy.sub, footer: copy.footer }),
};
