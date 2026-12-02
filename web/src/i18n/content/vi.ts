import { VI_PAGES } from './vi-pages';
import { VI_TOPICS_SAT } from './vi-topics-sat';
import { VI_TOPICS_AP } from './vi-topics-ap';

export const VI_CONTENT: Record<string, unknown> = { ...VI_PAGES, ...VI_TOPICS_SAT, ...VI_TOPICS_AP };
