import { EXAMS, TOPICS } from '../../../src/engine';
import { LOCALES, hasMessage, hreflangAlternates, isProd, isPublished, locale, t } from '../i18n';
import { APP_STORE_ID, CONTACT, ORIGIN, appStoreUrl, hubPath, landingFor, landingPath, lp, topicPath } from '../site';
import { clientJs } from './client';
import { hasOg, ogPath } from './screens';
import { CSS } from './styles';
import { esc, ldJson } from './util';

export const LOGO_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="#0D3A36"/><path d="M10 47c6-3 12-3 18 0s12 3 18 0 6-1.5 8-1.5" stroke="#147A6E" stroke-width="3" stroke-linecap="round" fill="none"/><ellipse cx="18" cy="40" rx="7" ry="4.5" fill="#F2D9A9"/><ellipse cx="32" cy="31" rx="8" ry="5" fill="#8FD8C4"/><ellipse cx="46" cy="20" rx="9" ry="5.5" fill="#fff"/></svg>';

export interface PageOpts {
  path: string;
  title: string;
  description: string;
  body: string;
  jsonLd?: unknown[];
  noindex?: boolean;
  ogType?: string;
  /** Page key (see CONTENT in i18n) used to decide whether this locale's copy exists; omit for chrome-only pages. */
  key?: string;
}

/** indiestack cookie-free analytics (page views) and AI bot tracking (Worker). */
export const INDIESTACK_ORIGIN = 'https://indiestack.manol-trendafilov.workers.dev';
export const INDIESTACK_SITE = '769f2f15dd0f432e827a27af0a4bad5d';

const LEXEND = 'family=Lexend:wght@400;500;600;700';
const FONT_FAMILY: Record<string, string> = {
  en: LEXEND,
  ar: `${LEXEND}&family=Noto+Sans+Arabic:wght@400;500;600;700`,
  'pt-br': LEXEND,
  'pt-pt': LEXEND,
  es: LEXEND,
  ko: `${LEXEND}&family=Noto+Sans+KR:wght@400;500;600;700`,
  vi: LEXEND,
};
const FONTS_URL = Object.fromEntries(Object.entries(FONT_FAMILY).map(([k, v]) => [k, `https://fonts.googleapis.com/css2?${v}&display=swap`])) as Record<string, string>;

export function page(o: PageOpts): string {
  const loc = locale();
  const localPath = lp(o.path);
  const url = ORIGIN + (localPath === '/' ? '/' : localPath);
  // A locale page stays out of the index until its locale is live and its copy is translated.
  const noindex = o.noindex || !isPublished(loc, o.key);
  const alternates = noindex ? [] : hreflangAlternates(o.path, ORIGIN, (l) => isPublished(l, o.key));
  const ld = (o.jsonLd ?? []).map(ldJson).join('');
  return `<!doctype html>
<html lang="${loc.lang}" dir="${loc.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`).join('\n')}
<meta property="og:type" content="${o.ogType ?? 'website'}">
<meta property="og:site_name" content="CalmExam">
<meta property="og:locale" content="${loc.ogLocale}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${url}">
${hasOg() ? `<meta property="og:image" content="${ORIGIN}${ogPath()}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
<meta name="theme-color" content="#F4F7F5">
<meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}, app-argument=${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS_URL[loc.code]}">
<style>${CSS}</style>
<script defer src="${INDIESTACK_ORIGIN}/a.js" data-site="${INDIESTACK_SITE}"></script>
${ld}
</head>
<body>
<a class="skip" href="#main">${esc(t('nav.skip'))}</a>
${header(o.path, o.key)}
<main id="main">
${o.body}
</main>
${footer(o.path, o.key)}
<script>${clientJs()}</script>
</body>
</html>`;
}

function switcher(path: string, key: string | undefined, where: 'head' | 'foot'): string {
  const cur = locale();
  const items = LOCALES.filter((l) => isPublished(l, key) || l.code === cur.code)
    .map(
      (l) =>
        `<li><a href="${localizeFor(path, l.code)}" hreflang="${l.hreflang}" lang="${l.lang}"${l.code === cur.code ? ' aria-current="true"' : ''}>${esc(l.label)}</a></li>`,
    );
  if (items.length < 2) return '';
  return `<details class="lang lang-${where}"><summary aria-label="${esc(t('lang.label'))}"><span aria-hidden="true">🌐</span> ${esc(cur.label)}</summary><ul>${items.join('')}</ul></details>`;
}

function localizeFor(path: string, code: string): string {
  const l = LOCALES.find((x) => x.code === code)!;
  return l.prefix ? (path === '/' ? `/${l.prefix}` : `/${l.prefix}${path}`) : path;
}

function header(path: string, key?: string): string {
  return `<header class="top"><div class="wrap">
<a class="brand" href="${lp('/')}" aria-label="${esc(t('nav.home'))}">${LOGO_SVG}<span>CalmExam</span></a>
<nav class="main" aria-label="${esc(t('nav.main'))}">
<a class="hide-sm" href="${lp(hubPath('sat'))}">${esc(t('nav.sat'))}</a>
<a class="hide-sm" href="${lp(hubPath('ap-calc-ab'))}">${esc(t('nav.ap'))}</a>
<a class="hide-sm" href="${lp(hubPath('a-level'))}">${esc(t('nav.alevel'))}</a>
${switcher(path, key, 'head')}
<a class="btn" href="${appStoreUrl()}" rel="noopener">${esc(t('nav.getApp'))}</a>
</nav>
</div></header>
${LOCALES.filter((l) => isPublished(l, 'home')).length > 1 ? `<div class="langbar" data-langbar hidden><span data-langbar-text></span> <a data-langbar-link href="/">OK</a> <button type="button" data-langbar-close aria-label="${esc(t('lang.dismiss'))}">×</button></div>` : ''}`;
}

function footer(path: string, key?: string): string {
  const examCols = EXAMS.map(
    (e) => `<div><h2><a href="${lp(hubPath(e.id))}">${esc(e.name)}</a></h2><ul>${landingFor(e.id)
      .map((l) => `<li><a href="${lp(landingPath(l))}">${esc(l.crumb)}</a></li>`)
      .join('')}${TOPICS.filter((tp) => tp.exam === e.id)
      .map((tp) => `<li><a href="${lp(topicPath(tp))}">${esc(tp.name)}</a></li>`)
      .join('')}</ul></div>`,
  ).join('');
  return `<footer class="foot"><div class="wrap">
<div class="cols">
<div><a class="brand" href="${lp('/')}">${LOGO_SVG}<span>CalmExam</span></a>
<p style="margin-top:12px">${esc(t('foot.tagline'))}</p>
${switcher(path, key, 'foot')}
<ul><li><a href="${appStoreUrl()}" rel="noopener">${esc(t('foot.download'))}</a></li><li><a href="${lp('/')}#join">${esc(t('foot.waitlist'))}</a></li><li><a href="${lp('/privacy')}">${esc(t('foot.privacy'))}</a></li><li><a href="${lp('/terms')}">${esc(t('foot.terms'))}</a></li><li><a href="mailto:${CONTACT}">${CONTACT}</a></li></ul></div>
${examCols}
</div>
<p class="legal">${esc(t('foot.legal', { year: new Date().getUTCFullYear() }))}</p>
${locale().code !== 'en' && !isProd() && hasMessage('stub.note') ? `<p class="legal" data-i18n-stub>${esc(t('stub.note'))}</p>` : ''}
</div></footer>`;
}

const BADGE_WIDTH: Record<string, number> = { ko: 130 };

export function badges(): string {
  const loc = locale();
  const badge = loc.code === 'en' ? '/assets/badges/app-store-badge.svg' : `/assets/badges/app-store-badge-${loc.code}.svg`;
  return `<div class="badges">
<p class="soon">${t('badges.soon')}</p>
<div class="row">
<a href="${appStoreUrl()}" rel="noopener" aria-label="${esc(t('badges.appStoreLabel'))}"><img class="apple" src="${badge}" width="${BADGE_WIDTH[loc.code] ?? 120}" height="40" alt="${esc(t('badges.appStoreAlt'))}"></a>
<a href="${lp('/')}#join" aria-label="${esc(t('badges.googleLabel'))}"><img class="google" src="/assets/badges/google-play-badge.png" width="154" height="60" alt="${esc(t('badges.googleAlt'))}"></a>
</div></div>`;
}

export function waitlistForm(id: string, source: string, state?: 'joined' | 'error' | 'server'): string {
  const notice =
    state === 'joined'
      ? `<p class="thanks" role="status">${esc(t('wl.joined'))}</p>`
      : state === 'error'
        ? `<p class="thanks err" role="alert">${esc(t('wl.badEmail'))}</p>`
        : state === 'server'
          ? `<p class="thanks err" role="alert">${esc(t('wl.server'))}</p>`
          : '';
  return `${notice}<form class="wl" data-wl method="post" action="/api/waitlist" aria-label="${esc(t('wl.aria'))}">
<input type="hidden" name="source" value="${esc(source)}">
<div class="field"><label for="${id}-email">${esc(t('wl.email'))}</label><input id="${id}-email" type="email" name="email" dir="ltr" required maxlength="254" autocomplete="email" placeholder="you@example.com"></div>
<div class="row2">
<div class="field"><label for="${id}-exam">${esc(t('wl.exam'))}</label><select id="${id}-exam" name="exam">
<option value="sat">${esc(t('wl.sat'))}</option><option value="ap-calc-ab">${esc(t('wl.ap'))}</option><option value="a-level">${esc(t('wl.alevel'))}</option><option value="other">${esc(t('wl.other'))}</option></select></div>
<input type="hidden" name="platform" value="android">
</div>
<button class="btn" type="submit">${esc(t('wl.submit'))}</button>
<p class="msg" aria-live="polite"></p>
<p class="faint" style="margin:0">${esc(t('wl.fine'))} <a href="${lp('/privacy')}">${esc(t('foot.privacy'))}</a></p>
</form>`;
}

export interface Faq {
  q: string;
  a: string;
}

export function faqSection(faqs: Faq[], title = t('faq.title')): string {
  return `<section class="faq" aria-labelledby="faq"><div class="wrap narrow">
<h2 id="faq">${esc(title)}</h2>
${faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</div></section>`;
}

export function faqLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale().lang,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: ORIGIN + lp(it.path) })),
  };
}

export function ctaSection(source: string, title = t('cta.title')): string {
  return `<section class="cta band" aria-labelledby="cta-h"><div class="wrap narrow">
<h2 id="cta-h">${esc(title)}</h2>
<p class="lead" style="margin:0 auto 28px">${esc(t('cta.lead'))}</p>
<div class="card" style="max-width:600px;margin:0 auto;color:var(--ink)">
${badges()}
${waitlistForm('cta', source)}
</div>
</div></section>`;
}
