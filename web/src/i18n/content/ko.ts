import { KO_PAGES } from './ko-pages';
import { KO_TOPICS_SAT } from './ko-topics-sat';
import { KO_TOPICS_AP } from './ko-topics-ap';

export const KO_CONTENT: Record<string, unknown> = { ...KO_PAGES, ...KO_TOPICS_SAT, ...KO_TOPICS_AP };
