import { EXAMS, ExamId, Exam, Topic, TOPICS, getExam } from '../../src/engine';
import { locale, localizePath } from './i18n';
import { LANDINGS, Landing, findLanding } from './landing';

export { findLanding };

export const ORIGIN = 'https://calmexam.com';
export const CONTACT = 'hello@calmexam.com';
export const APP_STORE_ID = '6836514358';
export const CALMLOCK_APP_STORE_ID = '6841590274';

export function appStoreUrl(): string {
  const cc = locale().storefront;
  return `https://apps.apple.com/${cc ? cc + '/' : ''}app/calmexam/id${APP_STORE_ID}`;
}

export const PLAY_PACKAGE = 'com.balkanbit.calmexam';

export function playStoreUrl(): string {
  const loc = locale();
  return `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}${loc.code === 'en' ? '' : '&hl=' + loc.lang}`;
}

/** Internal href in the active locale: '/privacy' becomes '/ar/privacy' on Arabic pages, English is unchanged. */
export function lp(path: string): string {
  return localizePath(path, locale());
}

export const EXAM_PREFIX: Record<ExamId, string> = {
  sat: 'sat-math',
  'ap-calc-ab': 'ap-calculus',
  'a-level': 'a-level-maths',
};

/** Canonical (English, unprefixed) paths. Wrap with lp() when emitting an href. */
export function hubPath(exam: ExamId): string {
  return '/' + getExam(exam).hubSlug;
}

export function topicPath(t: Topic): string {
  return `/${EXAM_PREFIX[t.exam]}/${t.slug}-practice-problems`;
}

export function findHub(path: string): Exam | undefined {
  return EXAMS.find((e) => '/' + e.hubSlug === path);
}

export function findTopic(path: string): Topic | undefined {
  return TOPICS.find((t) => topicPath(t) === path);
}

/** Days since the Unix epoch: the daily seed for server-rendered sets (fresh daily, cache friendly). */
export function daySeed(now = Date.now()): number {
  return Math.floor(now / 86400000);
}

export function landingPath(l: Landing): string {
  return '/' + l.slug;
}

export function landingFor(exam: ExamId): Landing[] {
  return LANDINGS.filter((l) => l.exam === exam);
}

/** Page key used by the i18n layer (see CONTENT in i18n/index.ts). */
export function pageKey(path: string): string | undefined {
  if (path === '/') return 'home';
  if (path === '/privacy' || path === '/terms') return `legal:${path.slice(1)}`;
  const hub = findHub(path);
  if (hub) return `hub:${hub.id}`;
  const landing = findLanding(path);
  if (landing) return `landing:${landing.slug}`;
  const topic = findTopic(path);
  if (topic) return `topic:${topic.id}`;
  return undefined;
}

export function allPaths(): string[] {
  return ['/', ...EXAMS.map((e) => hubPath(e.id)), ...LANDINGS.map(landingPath), ...TOPICS.map(topicPath), '/privacy', '/terms'];
}
