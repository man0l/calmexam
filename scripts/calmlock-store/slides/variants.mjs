import { variants } from '../copy.mjs';
import { hookSlide } from './01-hook.mjs';

const LAYOUTS = {
  '01-hook-trade': { size: 58 },
  '01-hook-habit': { size: 56, lock: 268, tiles: 0.88 },
};

export default variants.map((copy) => hookSlide(copy, LAYOUTS[copy.id]));
