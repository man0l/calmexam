export type LocaleCode = 'en' | 'ar' | 'pt-br' | 'pt-pt' | 'es' | 'ko' | 'vi';

export interface LocaleDef {
  code: LocaleCode;
  prefix: string;
  lang: string;
  hreflang: string;
  dir: 'ltr' | 'rtl';
  label: string;
  ogLocale: string;
  storefront: string;
  regions: string[];
  live: boolean;
  updated: string;
}

export const LOCALES: LocaleDef[] = [
  { code: 'en', prefix: '', lang: 'en', hreflang: 'en', dir: 'ltr', label: 'English', ogLocale: 'en_US', storefront: '', regions: [], live: true, updated: '' },
  { code: 'ar', prefix: 'ar', lang: 'ar', hreflang: 'ar', dir: 'rtl', label: 'العربية', ogLocale: 'ar_AR', storefront: 'sa', regions: ['EG', 'SA', 'AE'], live: true, updated: '2026-12-21' },
  { code: 'pt-br', prefix: 'pt-br', lang: 'pt-BR', hreflang: 'pt-BR', dir: 'ltr', label: 'Português (Brasil)', ogLocale: 'pt_BR', storefront: 'br', regions: [], live: true, updated: '2026-12-21' },
  { code: 'pt-pt', prefix: 'pt-pt', lang: 'pt-PT', hreflang: 'pt-PT', dir: 'ltr', label: 'Português (Portugal)', ogLocale: 'pt_PT', storefront: 'pt', regions: [], live: true, updated: '2026-12-21' },
  { code: 'es', prefix: 'es', lang: 'es', hreflang: 'es', dir: 'ltr', label: 'Español', ogLocale: 'es_419', storefront: 'mx', regions: ['MX', 'CO', 'AR', 'CL', 'PE', '419'], live: true, updated: '2026-12-21' },
  { code: 'ko', prefix: 'ko', lang: 'ko', hreflang: 'ko', dir: 'ltr', label: '한국어', ogLocale: 'ko_KR', storefront: 'kr', regions: [], live: true, updated: '2026-12-21' },
  { code: 'vi', prefix: 'vi', lang: 'vi', hreflang: 'vi', dir: 'ltr', label: 'Tiếng Việt', ogLocale: 'vi_VN', storefront: 'vn', regions: [], live: true, updated: '2026-12-21' },
];

export const DEFAULT_LOCALE = LOCALES[0];

const BY_CODE = new Map(LOCALES.map((l) => [l.code, l]));
const BY_PREFIX = new Map(LOCALES.filter((l) => l.prefix).map((l) => [l.prefix, l]));

export function getLocale(code: LocaleCode): LocaleDef {
  return BY_CODE.get(code) ?? DEFAULT_LOCALE;
}

export function splitLocale(pathname: string): { locale: LocaleDef; path: string } {
  const m = pathname.match(/^\/([a-z]{2}(?:-[a-z]{2})?)(\/.*)?$/);
  const locale = m ? BY_PREFIX.get(m[1]) : undefined;
  if (!locale) return { locale: DEFAULT_LOCALE, path: pathname };
  return { locale, path: m![2] || '/' };
}

export function localizePath(path: string, locale: LocaleDef): string {
  if (!locale.prefix) return path;
  if (path === '/') return `/${locale.prefix}`;
  if (path.startsWith('/#')) return `/${locale.prefix}${path.slice(1)}`;
  return `/${locale.prefix}${path}`;
}

export function hreflangAlternates(path: string, origin: string, isLive: (l: LocaleDef) => boolean): { hreflang: string; href: string }[] {
  const out: { hreflang: string; href: string }[] = [];
  for (const l of LOCALES) {
    if (!isLive(l)) continue;
    const href = origin + localizePath(path, l);
    out.push({ hreflang: l.hreflang, href });
    for (const r of l.regions) out.push({ hreflang: `${l.lang}-${r}`, href });
  }
  const en = LOCALES[0];
  out.push({ hreflang: 'x-default', href: origin + localizePath(path, en) });
  return out;
}
