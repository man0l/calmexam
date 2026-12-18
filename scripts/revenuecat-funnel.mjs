// Read-only onboarding and paywall funnel for one app in the shared RevenueCat
// project. CalmExam and CalmLock live in the same project, so every customer is
// assigned to an app from its app_variant attribute (1.0.7+), then its products,
// then its funnel attributes. Sandbox-only, pre-launch and Play test-lab customers are left
// out of the funnel and counted separately.
//
// Env: REVENUECAT_SECRET_KEY, optional REVENUECAT_PROJECT_ID, optional
// APP_VARIANT=calmexam (default) or calmlock, optional SINCE (first-seen date,
// default 2026-11-21), optional MIN_VERSION (default 1.0.5), optional JSON=1.

const API = 'https://api.revenuecat.com/v2';
const KEY = process.env.REVENUECAT_SECRET_KEY ?? process.env.REVENUECAT_API_KEY;
const VARIANT = process.env.APP_VARIANT === 'calmlock' ? 'calmlock' : 'calmexam';
const SINCE = Date.parse(process.env.SINCE ?? '2026-11-21');
const MIN_VERSION = process.env.MIN_VERSION ?? '1.0.5';
const STEPS = ['welcome', 'exam', 'date', 'placement', 'plan', 'completed'];

if (!KEY) {
  console.error('REVENUECAT_SECRET_KEY is not set');
  process.exit(1);
}

async function rc(path, attempt = 0) {
  const res = await fetch(API + path, { headers: { Authorization: `Bearer ${KEY}` } });
  if (res.status === 429 && attempt < 5) {
    await new Promise((r) => setTimeout(r, Number(res.headers.get('retry-after') ?? 2) * 1000));
    return rc(path, attempt + 1);
  }
  const text = await res.text();
  if (!res.ok) throw new Error(`GET ${path} -> ${res.status} ${text}`);
  return text ? JSON.parse(text) : {};
}

async function list(path) {
  const items = [];
  let next = `${path}${path.includes('?') ? '&' : '?'}limit=100`;
  while (next) {
    const page = await rc(next.replace(/^https:\/\/api\.revenuecat\.com\/v2/, '').replace(/^\/v2/, ''));
    items.push(...(page.items ?? []));
    next = page.next_page ?? null;
  }
  return items;
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx]);
      }
    }),
  );
  return out;
}

function versionAtLeast(v, min) {
  const a = String(v ?? '0').split('.').map(Number);
  const b = min.split('.').map(Number);
  for (let k = 0; k < Math.max(a.length, b.length); k++) {
    if ((a[k] ?? 0) !== (b[k] ?? 0)) return (a[k] ?? 0) > (b[k] ?? 0);
  }
  return true;
}

function pct(n, d) {
  return d ? `${Math.round((n / d) * 100)}%` : '-';
}

const TEST_DEVICE = /^(OnePlus8Pro-android-30$|sdk_gphone)/i;

function appOf(c) {
  if (c.attrs.app_variant) return c.attrs.app_variant;
  if (c.skus.some((s) => s.startsWith('calmlock'))) return 'calmlock';
  if (c.skus.some((s) => s.startsWith('calmexam'))) return 'calmexam';
  if (String(c.attrs.paywall_source ?? '').startsWith('lock_')) return 'calmlock';
  if (c.attrs.onboarding_step) return 'calmexam';
  if (c.platform === 'Android') return 'calmexam';
  return 'unknown';
}

const pid =
  process.env.REVENUECAT_PROJECT_ID || ((await rc('/projects?limit=100')).items ?? []).find((p) => /calmexam/i.test(p.name))?.id;
if (!pid) throw new Error('Set REVENUECAT_PROJECT_ID');

const products = Object.fromEntries((await list(`/projects/${pid}/products`)).map((p) => [p.id, p.store_identifier]));
const raw = await list(`/projects/${pid}/customers`);

const customers = await mapLimit(raw, 6, async (c) => {
  const id = encodeURIComponent(c.id);
  const [attrs, subs] = await Promise.all([list(`/projects/${pid}/customers/${id}/attributes`), list(`/projects/${pid}/customers/${id}/subscriptions`)]);
  return {
    ...c,
    platform: /android/i.test(c.last_seen_platform ?? '') ? 'Android' : /ios/i.test(c.last_seen_platform ?? '') ? 'iOS' : 'other',
    attrs: Object.fromEntries(attrs.map((a) => [a.name, a.value])),
    subs,
    skus: subs.map((s) => products[s.product_id] ?? ''),
  };
});

const excluded = { otherApp: 0, unknownApp: 0, preLaunch: 0, sandboxOnly: 0, testDevice: 0, oldBuild: 0 };
const cohort = [];
for (const c of customers) {
  const app = appOf(c);
  if (app === 'unknown') excluded.unknownApp++;
  else if (app !== VARIANT) excluded.otherApp++;
  else if ((c.first_seen_at ?? 0) < SINCE) excluded.preLaunch++;
  else if (TEST_DEVICE.test(String(c.attrs.$deviceVersion ?? ''))) excluded.testDevice++;
  else if (c.subs.length && c.subs.every((s) => s.environment === 'sandbox')) excluded.sandboxOnly++;
  else if (!versionAtLeast(c.last_seen_app_version, MIN_VERSION)) excluded.oldBuild++;
  else cohort.push(c);
}

const platforms = ['iOS', 'Android'];
const byPlatform = (rows, p) => rows.filter((c) => c.platform === p);
const row = (label, pick) => `| ${label} | ${platforms.map((p) => pick(byPlatform(cohort, p))).join(' | ')} | ${pick(cohort)} |`;
const count = (pred) => (rows) => rows.filter(pred).length;
const reached = (step) => (c) => STEPS.indexOf(c.attrs.onboarding_step ?? 'welcome') >= STEPS.indexOf(step);
const sawPaywall = (c) => !!c.attrs.paywall_outcome;
const trial = (c) => c.subs.some((s) => s.environment !== 'sandbox');
const paid = (c) => c.subs.some((s) => s.environment !== 'sandbox' && s.status === 'active' && s.gives_access);

if (process.env.JSON === '1') {
  console.log(JSON.stringify({ variant: VARIANT, excluded, cohort: cohort.map((c) => ({ id: c.id, platform: c.platform, version: c.last_seen_app_version, country: c.last_seen_country, first_seen_at: c.first_seen_at, attrs: c.attrs, skus: c.skus })) }, null, 2));
  process.exit(0);
}

console.log(`# ${VARIANT} funnel (project ${pid})`);
console.log(`\n${customers.length} customers in the project. Cohort: ${cohort.length} (${VARIANT}, first seen since ${new Date(SINCE).toISOString().slice(0, 10)}, app ≥ ${MIN_VERSION}, not sandbox-only).`);
console.log(`Left out: ${excluded.otherApp} other app, ${excluded.unknownApp} unknown app (old iOS builds without attributes), ${excluded.preLaunch} pre-launch, ${excluded.sandboxOnly} sandbox-only, ${excluded.testDevice} Play pre-launch test devices, ${excluded.oldBuild} on builds before ${MIN_VERSION}.`);

console.log(`\n| Step | ${platforms.join(' | ')} | Total |`);
console.log(`|---|${platforms.map(() => '---').join('|')}|---|`);
console.log(row('Customers', (r) => r.length));
for (const step of STEPS.slice(1)) console.log(row(`Reached ${step}`, (r) => `${count(reached(step))(r)} (${pct(count(reached(step))(r), r.length)})`));
console.log(row('Saw a paywall', (r) => `${count(sawPaywall)(r)} (${pct(count(sawPaywall)(r), r.length)})`));
console.log(row('Started a trial or subscription', (r) => `${count(trial)(r)} (${pct(count(trial)(r), count(sawPaywall)(r))} of viewers)`));
console.log(row('Paying now', (r) => count(paid)(r)));

const tally = (key) => {
  const t = {};
  for (const c of cohort) {
    const v = c.attrs[key];
    if (!v) continue;
    const k = `${v} (${c.platform})`;
    t[k] = (t[k] ?? 0) + 1;
  }
  return Object.entries(t).sort((a, b) => b[1] - a[1]);
};
for (const key of ['paywall_outcome', 'paywall_source', 'paywall_error']) {
  const t = tally(key);
  console.log(`\n${key}: ${t.length ? '' : 'none recorded'}`);
  for (const [k, n] of t) console.log(`- ${k}: ${n}`);
}
