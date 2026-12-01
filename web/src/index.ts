import appStoreBadge from '../assets/badges/app-store-badge.svg';
import appStoreBadgeAr from '../assets/badges/app-store-badge-ar.svg';
import appStoreBadgeEs from '../assets/badges/app-store-badge-es.svg';
import appStoreBadgeKo from '../assets/badges/app-store-badge-ko.svg';
import appStoreBadgePtBr from '../assets/badges/app-store-badge-pt-br.svg';
import appStoreBadgePtPt from '../assets/badges/app-store-badge-pt-pt.svg';
import appStoreBadgeVi from '../assets/badges/app-store-badge-vi.svg';
import googlePlayBadge from '../assets/badges/google-play-badge.png';
import { withAIBotTracking } from 'indiestack-ai-bots';
import { CORS, handleExplain, handleHealth, handleProblems, handleWaitlist, json } from './api';
import type { Env } from './env';
import { challengePage, parseChallenge } from './html/challenge';
import { hubPage, topicPage } from './html/exam-pages';
import { landingPage } from './html/landing';
import { homePage } from './html/home';
import { LOCALES, LocaleDef, hreflangAlternates, isPublished, localizePath, locale, setRequestContext, splitLocale, t } from './i18n';
import { INDIESTACK_ORIGIN, INDIESTACK_SITE, LOGO_SVG } from './html/layout';
import { notFoundPage, privacyPage, termsPage } from './html/legal';
import { hasOg, hasScreenPng } from './html/screens';
import { RAW_BASE, activeManifest, loadManifest, setActiveManifest } from './manifest';
import { CONTENT_UPDATED } from './content';
import { EXAMS, problemFromId } from '../../src/engine';
import { ORIGIN, allPaths, daySeed, findHub, findLanding, findTopic, hubPath, pageKey } from './site';

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy':
    `default-src 'self'; script-src 'self' 'unsafe-inline' ${INDIESTACK_ORIGIN}; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' ${INDIESTACK_ORIGIN}; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`,
};

function html(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Language': locale().lang,
      'Cache-Control': status === 200 ? 'public, max-age=600' : 'public, max-age=60',
      ...SECURITY_HEADERS,
    },
  });
}

function asset(body: BodyInit, type: string): Response {
  return new Response(body, {
    headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' },
  });
}

function text(body: string, type: string): Response {
  return new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'public, max-age=3600' } });
}

// lastmod is the date the page content last changed, not today: the core sets are fixed, only the daily set rotates.
// Every published locale of a page is its own <url>; each lists all published alternates plus x-default.
function sitemap(): string {
  const urls = allPaths()
    .flatMap((p) => {
      const legal = p === '/privacy' || p === '/terms';
      const pri = p === '/' ? '1.0' : legal ? '0.2' : findHub(p) ? '0.9' : findLanding(p) ? '0.8' : '0.7';
      const freq = legal ? 'yearly' : 'weekly';
      const key = pageKey(p);
      const live = LOCALES.filter((l) => isPublished(l, key));
      const alts = live.length > 1 ? hreflangAlternates(p, ORIGIN, (l) => isPublished(l, key)) : [];
      const links = alts.map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('');
      return live.map(
        (l) =>
          `<url><loc>${ORIGIN}${localizePath(p, l)}</loc><lastmod>${CONTENT_UPDATED}</lastmod><changefreq>${freq}</changefreq><priority>${pri}</priority>${links}</url>`,
      );
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

function llmsTxt(): string {
  const langs = LOCALES.filter((l) => l.code !== 'en' && isPublished(l, 'home'))
    .map((l) => `- ${l.label} (${l.hreflang}): ${ORIGIN}${localizePath('/', l)}`)
    .join('\n');
  return `# CalmExam

> CalmExam is an exam math coach for SAT Math, AP Calculus AB and A-Level Maths. Every practice answer is computed by a generator, never predicted by a model.

- Practice sets (free, no account): ${EXAMS.map((e) => ORIGIN + hubPath(e.id)).join(', ')}
- iOS app: https://apps.apple.com/app/calmexam/id6836514358
- Sitemap: ${ORIGIN}/sitemap.xml

## Languages

English is served at the unprefixed URLs. Other languages live under a path prefix and are listed with hreflang alternates in the sitemap and in each page head. A page is only listed once its translation exists.
${langs || '- No translated locales are published yet.'}
`;
}

const ROBOTS = `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`;

async function handleApi(req: Request, env: Env, url: URL): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  const route = url.pathname.replace(/\/+$/, '');
  try {
    if (route === '/api/health' && req.method === 'GET') return handleHealth();
    if (route === '/api/problems' && req.method === 'GET') return handleProblems(url);
    if (route === '/api/waitlist' && req.method === 'POST') return await handleWaitlist(req, env);
    if (route === '/api/explain' && req.method === 'POST') return await handleExplain(req, env);
    if (['/api/health', '/api/problems', '/api/waitlist', '/api/explain'].includes(route)) {
      return json({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'GET, POST, OPTIONS' });
    }
    return json({ ok: false, error: 'not_found' }, 404);
  } catch (err) {
    console.error('api error', route, String(err));
    return json({ ok: false, error: 'server_error' }, 500);
  }
}

const app = {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);

    if (url.hostname === 'www.calmexam.com') {
      return Response.redirect(`${ORIGIN}${url.pathname}${url.search}`, 301);
    }
    if (url.pathname.startsWith('/api/') || url.pathname === '/api') return handleApi(req, env, url);

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    let path = url.pathname;
    if (path.length > 1 && path.endsWith('/')) {
      path = path.replace(/\/+$/, '');
      return Response.redirect(`${url.origin}${path}${url.search}`, 301);
    }

    // No Accept-Language or IP redirect: the URL alone picks the locale.
    const split = splitLocale(path);
    path = split.path;

    setActiveManifest(await loadManifest());
    // Set after the last await: the render below is synchronous, so the module-level context cannot be clobbered by another request.
    setRequestContext(split.locale, url.hostname);
    const shot = path.match(/^\/screens\/([a-z]+)\.png$/);
    const proxied = split.locale.prefix ? null : shot && hasScreenPng(shot[1]) ? `screens/${shot[1]}.png` : path === '/og.png' && hasOg() ? 'og.png' : null;
    const res = proxied ? await proxyAsset(proxied) : route(path, url, split.locale);
    const headers = new Headers(res.headers);
    // Only calmexam.com should be indexed (workers.dev / previews keep canonical links but add noindex).
    if (url.hostname !== 'calmexam.com') headers.set('X-Robots-Tag', 'noindex');
    return new Response(req.method === 'HEAD' ? null : res.body, { status: res.status, headers });
  },
};

// indiestack: server-side AI bot tracking (GPTBot, ClaudeBot, Perplexity...). Never blocks or alters the response;
// it finds ctx.waitUntil in the args itself. (Its typings take one rest type, hence unknown[].)
export default {
  fetch: withAIBotTracking((req: Request, ...rest: unknown[]) => app.fetch(req, rest[0] as Env), { websiteId: INDIESTACK_SITE }),
} satisfies ExportedHandler<Env>;

/** Proxies an allow-listed image (manifest ids only, never user-controlled URLs) from the GitHub repo. */
async function proxyAsset(file: string): Promise<Response> {
  try {
    // The manifest version is part of the upstream URL so Cloudflare's edge cache (keyed on the URL) refreshes
    // when new screenshots land; raw.githubusercontent.com ignores the query string.
    const v = encodeURIComponent(activeManifest().version || '1');
    const upstream = await fetch(`${RAW_BASE}${file}?v=${v}`, { cf: { cacheTtl: 86400, cacheEverything: true } } as RequestInit);
    if (!upstream.ok) {
      return new Response('Not found', { status: upstream.status === 404 ? 404 : 502, headers: { 'Cache-Control': 'public, max-age=60' } });
    }
    return new Response(upstream.body, {
      headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' },
    });
  } catch {
    return new Response('Bad gateway', { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}

/** Apple's official localized "Download on the App Store" badges, one per locale. */
const LOCALIZED_BADGES: Record<string, string> = {
  '/assets/badges/app-store-badge-ar.svg': appStoreBadgeAr,
  '/assets/badges/app-store-badge-es.svg': appStoreBadgeEs,
  '/assets/badges/app-store-badge-ko.svg': appStoreBadgeKo,
  '/assets/badges/app-store-badge-pt-br.svg': appStoreBadgePtBr,
  '/assets/badges/app-store-badge-pt-pt.svg': appStoreBadgePtPt,
  '/assets/badges/app-store-badge-vi.svg': appStoreBadgeVi,
};

const SITE_FILES = new Set(['/robots.txt', '/sitemap.xml', '/llms.txt', '/favicon.svg', '/favicon.ico', '/og.png']);

function route(path: string, url: URL, loc: LocaleDef): Response {
  // Site-wide files and static assets exist once, at the root; a locale prefix on them is a 404.
  if (loc.prefix && (SITE_FILES.has(path) || path.startsWith('/assets/') || path.startsWith('/screens/'))) return html(notFoundPage(), 404);
  switch (path) {
    case '/': {
      const err = url.searchParams.get('error');
      const state = url.searchParams.get('joined') === '1' ? 'joined' : err === 'server' ? 'server' : err ? 'error' : undefined;
      return html(homePage(daySeed(), state));
    }
    case '/privacy':
      return html(privacyPage());
    case '/terms':
      return html(termsPage());
    case '/robots.txt':
      return text(ROBOTS, 'text/plain');
    case '/sitemap.xml':
      return text(sitemap(), 'application/xml');
    case '/llms.txt':
      return text(llmsTxt(), 'text/plain');
    case '/favicon.svg':
      return asset(LOGO_SVG.replace(' aria-hidden="true"', ''), 'image/svg+xml');
    case '/favicon.ico':
      return Response.redirect(`${url.origin}/favicon.svg`, 301);
    case '/assets/badges/app-store-badge.svg':
      return asset(appStoreBadge, 'image/svg+xml');
    case '/assets/badges/google-play-badge.png':
      return asset(googlePlayBadge, 'image/png');
  }
  if (LOCALIZED_BADGES[path]) return asset(LOCALIZED_BADGES[path], 'image/svg+xml');
  const hub = findHub(path);
  if (hub) return html(hubPage(hub, daySeed()));
  const landing = findLanding(path);
  if (landing) return html(landingPage(landing, daySeed()));
  const topic = findTopic(path);
  if (topic) return html(topicPage(topic, daySeed()));
  const challenge = parseChallenge(path);
  const shared = challenge ? problemFromId(`${challenge.templateId}:${challenge.seed}`) : null;
  if (shared) return html(challengePage(shared));
  return html(notFoundPage(), 404);
}
