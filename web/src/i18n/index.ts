import { DEFAULT_LOCALE, LOCALES, LocaleCode, LocaleDef, getLocale } from './locales';
import { en } from './messages/en';
import { ar } from './messages/ar';
import { ptBr } from './messages/pt-br';
import { ptPt } from './messages/pt-pt';
import { es } from './messages/es';
import { ko } from './messages/ko';
import { vi } from './messages/vi';
import { AR_CONTENT } from './content/ar';
import { PTBR_CONTENT } from './content/pt-br';
import { PTPT_CONTENT } from './content/pt-pt';
import { ES_CONTENT } from './content/es';
import { KO_CONTENT } from './content/ko';
import { VI_CONTENT } from './content/vi';

export * from './locales';
export type Messages = Record<string, string>;
export type MessageKey = keyof typeof en;

export const MESSAGES: Record<LocaleCode, Partial<Record<MessageKey, string>>> = { en, ar, 'pt-br': ptBr, 'pt-pt': ptPt, es, ko, vi };

interface Ctx {
  locale: LocaleDef;
  host: string;
}

// Module state set once per request before the synchronous render (same pattern as manifest.ts).
let ctx: Ctx = { locale: DEFAULT_LOCALE, host: 'calmexam.com' };

export function setRequestContext(locale: LocaleDef, host: string): void {
  ctx = { locale, host };
}

export function locale(): LocaleDef {
  return ctx.locale;
}

/** Previews and workers.dev serve every locale (and stay noindex); calmexam.com only the locales flagged live. */
export function isLive(l: LocaleDef, host = ctx.host): boolean {
  return l.live || host !== PROD_HOST;
}

export const PROD_HOST = 'calmexam.com';

export function isProd(host = ctx.host): boolean {
  return host === PROD_HOST;
}

/**
 * Long-form copy overrides per locale, keyed `hub:<examId>`, `topic:<topicId>`, `landing:<slug>`, `legal:privacy`, `legal:terms`.
 * Each value is a partial of the English object and is merged over it, so a locale can translate one field at a time.
 * Filled in by the per-locale translation tasks; empty in the foundation.
 */
export const CONTENT: Partial<Record<LocaleCode, Record<string, unknown>>> = { ar: AR_CONTENT, 'pt-br': PTBR_CONTENT, 'pt-pt': PTPT_CONTENT, es: ES_CONTENT, ko: KO_CONTENT, vi: VI_CONTENT };

export function localized<T extends object>(key: string, en: T, loc: LocaleCode = ctx.locale.code): T {
  const over = loc === 'en' ? undefined : (CONTENT[loc]?.[key] as Partial<T> | undefined);
  return over ? { ...en, ...over } : en;
}

/** True when the locale has its own copy for this page (key = page key, undefined = chrome-only page). */
export function isTranslated(loc: LocaleDef, key?: string): boolean {
  if (loc.code === 'en' || !key) return true;
  if (key === 'home') return MESSAGES[loc.code]['home.h1'] !== undefined;
  return CONTENT[loc.code]?.[key] !== undefined;
}

/** A page is indexed/linked from hreflang and the sitemap only when its locale is live and its copy is translated. */
export function isPublished(loc: LocaleDef, key?: string, host = ctx.host): boolean {
  if (loc.code === 'en') return true;
  if (host !== PROD_HOST) return true;
  return loc.live && isTranslated(loc, key);
}

export function t(key: MessageKey, vars?: Record<string, string | number>, loc: LocaleCode = ctx.locale.code): string {
  const raw = MESSAGES[loc][key] ?? en[key];
  return vars ? raw.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? '')) : raw;
}

export function hasMessage(key: MessageKey, loc: LocaleCode = ctx.locale.code): boolean {
  return loc === 'en' || MESSAGES[loc][key] !== undefined;
}

export interface CoverageReport {
  locale: LocaleCode;
  total: number;
  missing: MessageKey[];
  unknown: string[];
}

/** Keys a locale has not translated yet (they fall back to English) and keys it defines that English does not. */
export function coverage(): CoverageReport[] {
  const keys = Object.keys(en) as MessageKey[];
  return LOCALES.filter((l) => l.code !== 'en').map((l) => {
    const own = MESSAGES[l.code];
    return {
      locale: l.code,
      total: keys.length,
      missing: keys.filter((k) => own[k] === undefined),
      unknown: Object.keys(own).filter((k) => !(k in en)),
    };
  });
}

export function localeFor(code: LocaleCode): LocaleDef {
  return getLocale(code);
}
