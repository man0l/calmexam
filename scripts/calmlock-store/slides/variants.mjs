import { variants } from '../copy.mjs';
import { hookSlide } from './01-hook.mjs';

const LAYOUTS = {
  '01-hook-trade': { lock: 392 },
  '01-hook-habit': { maxLines: 3, lock: 336 },
};

export default variants.map((copy) => hookSlide(copy, LAYOUTS[copy.id]));
