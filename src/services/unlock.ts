import { generate, Rng, templatesFor, topicsFor, type ExamId, type Problem, type Topic } from '../engine';

export const PACE_SECONDS = 95;
export const EMERGENCY_SECONDS = 30;
export const EMERGENCY_PER_DAY = 2;
export const EMERGENCY_MINUTES = 5;
export const QUESTION_COUNTS = [1, 2, 3] as const;
export const UNLOCK_MINUTES = [5, 10, 15] as const;
export const FREE_UNLOCK_MINUTES = 10;
export const FREE_APP_LIMIT = 1;
export const MAX_BONUS_MINUTES = 5;
export const MIN_UNLOCK_MINUTES = 5;
export const RETRIES_PER_QUESTION = 1;

export type QuestionCount = (typeof QUESTION_COUNTS)[number];
export type UnlockMinutes = (typeof UNLOCK_MINUTES)[number];

const EASY_MAX = 2;

export function buildUnlockPack(exam: ExamId, weak: Topic[], count: number, seed: number): Problem[] {
  const rng = new Rng(seed);
  const all = topicsFor(exam);
  const easy = (topicId: string) => {
    const ts = templatesFor(exam, topicId);
    const light = ts.filter((t) => t.difficulty <= EASY_MAX);
    return light.length ? light : ts;
  };
  const out: Problem[] = [];
  for (let i = 0; out.length < count && i < count * 8; i++) {
    const topic = weak.length > 0 && (i + seed) % 3 < 2 ? weak[Math.floor((i + seed) / 3) % weak.length] : rng.pick(all);
    const pool = easy(topic.id);
    if (!pool.length) continue;
    const p = generate(rng.pick(pool).id, seed + i * 97);
    if (!out.some((o) => o.id === p.id || o.prompt === p.prompt)) out.push(p);
  }
  return out;
}

export function freshQuestion(exam: ExamId, avoid: Problem, seed: number): Problem {
  const pool = templatesFor(exam, avoid.topicId).filter((t) => t.difficulty <= EASY_MAX);
  const rng = new Rng(seed);
  for (let i = 0; i < 12; i++) {
    const p = generate(rng.pick(pool.length ? pool : templatesFor(exam, avoid.topicId)).id, seed + i * 13);
    if (p.prompt !== avoid.prompt) return p;
  }
  return generate(avoid.templateId, seed + 1);
}

const ONE_LOCKED = 'your app';
const MANY_LOCKED = 'your apps';
const SAMPLE_APP = 'Instagram';

export function lockedAppName(names: string[], count: number): string {
  if (names.length) return names[0];
  if (count > 1) return MANY_LOCKED;
  return count === 1 ? ONE_LOCKED : SAMPLE_APP;
}

export function appIs(app: string): string {
  return `${app.charAt(0).toUpperCase()}${app.slice(1)} ${app === MANY_LOCKED ? 'are' : 'is'}`;
}

export function overFreeLimit(apps: number, categories: number): boolean {
  return apps > FREE_APP_LIMIT || categories > 0;
}

export function unlockMinutesFor(pro: boolean, chosen: UnlockMinutes): UnlockMinutes {
  return pro ? chosen : FREE_UNLOCK_MINUTES;
}

export interface Earned {
  base: number;
  bonus: number;
  total: number;
}

export function minutesEarned({
  correct,
  total,
  secondsUsed,
  baseMinutes = FREE_UNLOCK_MINUTES,
}: {
  correct: number;
  total: number;
  secondsUsed: number;
  baseMinutes?: number;
}): Earned {
  if (total <= 0) return { base: 0, bonus: 0, total: 0 };
  const base = Math.max(MIN_UNLOCK_MINUTES, Math.round(baseMinutes * (Math.min(correct, total) / total)));
  const budget = PACE_SECONDS * total;
  const onPace = secondsUsed <= budget;
  const bonus = correct === total && onPace ? Math.min(MAX_BONUS_MINUTES, Math.max(1, Math.round(((budget - secondsUsed) / budget) * MAX_BONUS_MINUTES))) : 0;
  return { base, bonus, total: base + bonus };
}

export function paceLabel(seconds: number): string {
  if (seconds <= PACE_SECONDS * 0.6) return 'Well ahead of SAT pace';
  if (seconds <= PACE_SECONDS) return 'On SAT pace';
  return 'Past SAT pace, take your time';
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
