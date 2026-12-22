import { hash, type Problem } from '../../../../src/engine';
import type { LocaleCode } from '../locales';
import { FILE_STRINGS, PROBLEM_STRINGS, TEMPLATE_FILE, TEMPLATE_STRINGS } from './strings';
import { AR_PROBLEMS } from './ar';
import { ES_PROBLEMS } from './es';
import { KO_PROBLEMS } from './ko';
import { PTBR_PROBLEMS } from './pt-br';
import { PTPT_PROBLEMS } from './pt-pt';
import { VI_PROBLEMS } from './vi';

export { PROBLEM_STRINGS };
export type ProblemDict = Record<string, string>;

export const PROBLEM_DICTS: Partial<Record<LocaleCode, ProblemDict>> = {
  ar: AR_PROBLEMS,
  'pt-br': PTBR_PROBLEMS,
  'pt-pt': PTPT_PROBLEMS,
  es: ES_PROBLEMS,
  ko: KO_PROBLEMS,
  vi: VI_PROBLEMS,
};

const RTL: ReadonlySet<LocaleCode> = new Set(['ar']);
const NO_PLURAL_SUFFIX: ReadonlySet<LocaleCode> = new Set(['ar', 'ko', 'vi']);
const LRI = '\u2066';
const PDI = '\u2069';
const HOLE = /\{(\d+)\}/g;

export function problemKey(en: string): string {
  return hash(en).toString(36);
}

const KEYS = PROBLEM_STRINGS.map(problemKey);
const EXACT = new Map<string, number>();
PROBLEM_STRINGS.forEach((s, k) => {
  if (!/\{\d+\}/.test(s)) EXACT.set(s, k);
});
PROBLEM_STRINGS.forEach((s, k) => {
  const bare = s.trim();
  if (bare !== s && !/\{\d+\}/.test(s) && !EXACT.has(bare)) EXACT.set(bare, k);
});

interface Compiled {
  parts: string[] | null;
  weight: number;
}

const compiled = new Map<number, Compiled>();

function normalize(s: string): string {
  return s.replace(/-(?=\d)/g, '−');
}

function compile(k: number): Compiled {
  let c = compiled.get(k);
  if (c) return c;
  const parts = PROBLEM_STRINGS[k].split(/\{\d+\}/);
  const weight = parts.join('').length;
  c = { parts: parts.length === 1 ? null : parts.map(normalize), weight };
  compiled.set(k, c);
  return c;
}

function startsAt(s: string, lit: string, pos: number): number {
  if (s.startsWith(lit, pos)) return pos + lit.length;
  if (lit.startsWith('·') && s.startsWith(lit.slice(1), pos)) return pos + lit.length - 1;
  if (lit.startsWith('-') && s.startsWith('−' + lit.slice(1), pos)) return pos + lit.length;
  return -1;
}

function endsWithAt(s: string, lit: string): number {
  if (s.endsWith(lit)) return s.length - lit.length;
  return -1;
}

function solve(s: string, parts: string[], fill: (v: string) => string | null, budget: { n: number }): string[] | null {
  const first = startsAt(s, parts[0], 0);
  if (first < 0) return null;
  const last = parts.length - 1;
  const out: string[] = [];
  const step = (i: number, pos: number): boolean => {
    const lit = parts[i + 1];
    if (i + 1 === last) {
      const end = endsWithAt(s, lit);
      if (end < pos) return false;
      const v = fill(s.slice(pos, end));
      if (v === null) return false;
      out[i] = v;
      return true;
    }
    for (let end = pos; end <= s.length; end++) {
      if (--budget.n < 0) return false;
      const next = startsAt(s, lit, end);
      if (next < 0) continue;
      const v = fill(s.slice(pos, end));
      if (v === null) continue;
      out[i] = v;
      if (step(i + 1, next)) return true;
    }
    return false;
  };
  return step(0, first) ? out : null;
}

interface Candidates {
  patterns: number[];
  phrases: { re: RegExp; k: number; text: string }[];
}

const candidateCache = new Map<string, Candidates>();
let phraseList: Candidates['phrases'] | null = null;

function globalPhrases(): Candidates['phrases'] {
  phraseList ??= PROBLEM_STRINGS.map((_, k) => k)
    .filter((k) => !compile(k).parts && PROBLEM_STRINGS[k].trim().length >= 3)
    .sort((a, b) => PROBLEM_STRINGS[b].trim().length - PROBLEM_STRINGS[a].trim().length)
    .map((k) => ({ k, text: PROBLEM_STRINGS[k].trim(), re: new RegExp('(?<![A-Za-z])' + PROBLEM_STRINGS[k].trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z])', 'g') }));
  return phraseList;
}
const MATH = /sin|cos|tan|cot|sec|csc|ln|log|lim|min|max|d[xyt]/g;

function hasWords(s: string): boolean {
  return /[A-Za-z]{3,}/.test(s.replace(MATH, ''));
}

function candidates(templateId: string): Candidates {
  let c = candidateCache.get(templateId);
  if (c) return c;
  const own = TEMPLATE_STRINGS[templateId] ?? [];
  const file = FILE_STRINGS[TEMPLATE_FILE[templateId] ?? ''] ?? [];
  const all = [...new Set([...own, ...file])];
  const patterns = all.filter((k) => compile(k).parts).sort((a, b) => compile(b).weight - compile(a).weight);
  c = { patterns, phrases: globalPhrases() };
  candidateCache.set(templateId, c);
  return c;
}

function phraseFallback(s: string, c: Candidates, dict: ProblemDict): string | null {
  let out = s;
  let rest = s;
  for (const { re, k, text } of c.phrases) {
    if (!rest.includes(text)) continue;
    const tr = dict[KEYS[k]];
    if (tr === undefined) continue;
    out = out.replace(re, () => tr.trim());
    rest = rest.replace(re, ' ');
  }
  return out !== s && !hasWords(rest) ? out : null;
}

function exact(s: string, dict: ProblemDict): string | undefined {
  return exactCased(s, dict) ?? (/^[a-z]{3,}$/.test(s) ? exactCased(s + 's', dict) : undefined);
}

function exactCased(s: string, dict: ProblemDict): string | undefined {
  const k = EXACT.get(s);
  if (k !== undefined) {
    const tr = dict[KEYS[k]];
    return tr !== undefined && PROBLEM_STRINGS[k] !== s ? tr.trim() : tr;
  }
  const first = s.charAt(0);
  const upper = first.toUpperCase();
  const lower = first.toLowerCase();
  if (first === upper && first !== lower) {
    const low = EXACT.get(lower + s.slice(1));
    const tr = low === undefined ? undefined : dict[KEYS[low]];
    return tr === undefined ? undefined : tr.charAt(0).toLocaleUpperCase() + tr.slice(1);
  }
  const cap = EXACT.get(upper + s.slice(1));
  const tr = cap === undefined ? undefined : dict[KEYS[cap]];
  return tr === undefined ? undefined : tr.charAt(0).toLocaleLowerCase() + tr.slice(1);
}

interface Run {
  ids: Candidates;
  dict: ProblemDict;
  rtl: boolean;
  dropSuffix: boolean;
  memo: Map<string, string | null>;
  budget: { n: number };
}

function translate(s: string, run: Run, depth: number): string | null {
  if (!s) return s;
  const key = depth + '|' + s;
  if (run.memo.has(key)) return run.memo.get(key)!;
  run.memo.set(key, null);
  const res = translateUncached(s, run, depth);
  run.memo.set(key, res);
  return res;
}

function translateUncached(s: string, run: Run, depth: number): string | null {
  const { ids, dict } = run;
  const direct = exact(s, dict) ?? exact(s.replace(/−/g, '-'), dict);
  if (direct !== undefined) return direct;
  if (depth > 2) return null;
  for (const k of ids.patterns) {
    const tr = dict[KEYS[k]];
    if (tr === undefined) continue;
    const holes = solve(s, compile(k).parts!, (v) => {
      if (run.dropSuffix && /^e?s$/.test(v)) return '';
      if (!hasWords(v)) {
        const short = /[A-Za-z]{2}/.test(v) ? exact(v, dict) : undefined;
        if (short !== undefined) return short;
      }
      if (!hasWords(v)) return v;
      return translate(v, run, depth + 1);
    }, run.budget);
    if (holes) return tr.replace(HOLE, (_, i: string) => holes[Number(i)] ?? '');
  }
  return depth === 0 ? phraseFallback(s, ids, dict) : null;
}

const BUDGET = 20000;
const NON_RTL_RUN = /[^\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]+/g;

function isolateMath(s: string): string {
  return s.replace(NON_RTL_RUN, (run) => {
    const m = run.match(/^([\s.,:;!?،؛؟]*)([\s\S]*?)([\s.,:;!?،؛؟]*)$/)!;
    return /[0-9A-Za-z]/.test(m[2]) ? m[1] + LRI + m[2] + PDI + m[3] : run;
  });
}

function newRun(p: Problem, dict: ProblemDict, rtl: boolean, dropSuffix = false): Run {
  return { ids: candidates(p.templateId), dict, rtl, dropSuffix, memo: new Map(), budget: { n: BUDGET } };
}

export function localizeProblem(p: Problem, code: LocaleCode): Problem {
  const dict = PROBLEM_DICTS[code];
  if (!dict) return p;
  const run = newRun(p, dict, RTL.has(code), NO_PLURAL_SUFFIX.has(code));
  const tr = (s: string) => {
    run.budget.n = BUDGET;
    const out = translate(s, run, 0) ?? s;
    return run.rtl && out !== s ? isolateMath(out) : out;
  };
  const choices = p.choices.map(tr);
  return {
    ...p,
    prompt: tr(p.prompt),
    choices,
    answer: choices[p.answerIndex],
    steps: p.steps.map(tr),
    pitfalls: p.pitfalls.map(tr),
  };
}

export function untranslated(p: Problem, code: LocaleCode): string[] {
  const dict = PROBLEM_DICTS[code];
  if (!dict) return [];
  const run = newRun(p, dict, false);
  return [p.prompt, ...p.choices, ...p.steps, ...p.pitfalls].filter((s) => {
    run.budget.n = BUDGET;
    return hasWords(s) && translate(s, run, 0) === null;
  });
}
