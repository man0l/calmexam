import { ES_PAGES } from './es-pages';
import { ES_TOPICS_SAT } from './es-topics-sat';
import { ES_TOPICS_AP } from './es-topics-ap';

export const ES_CONTENT: Record<string, unknown> = { ...ES_PAGES, ...ES_TOPICS_SAT, ...ES_TOPICS_AP };
