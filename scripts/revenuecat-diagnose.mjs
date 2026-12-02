// Read-only check of the CalmLock RevenueCat app: prints the App Store app
// settings (secrets shown only as set / not set) and the most recently seen
// customers with their active entitlements and subscriptions, so a TestFlight
// purchase that never unlocked Pro can be traced without the dashboard.
//
// Env: REVENUECAT_SECRET_KEY, optional REVENUECAT_PROJECT_ID, optional
// APP_VARIANT=calmlock (default) or calmexam, optional CUSTOMERS (default 10).

const API = 'https://api.revenuecat.com/v2';
const KEY = process.env.REVENUECAT_SECRET_KEY;
const BUNDLE_ID = process.env.APP_VARIANT === 'calmexam' ? 'com.balkanbit.calmexam' : 'com.balkanbit.calmlock';
const CUSTOMERS = Number(process.env.CUSTOMERS ?? 10);

if (!KEY) {
  console.error('REVENUECAT_SECRET_KEY is not set');
  process.exit(1);
}

async function rc(path) {
  const res = await fetch(API + path, { headers: { Authorization: `Bearer ${KEY}` } });
  const text = await res.text();
  if (!res.ok) throw new Error(`GET ${path} -> ${res.status} ${text}`);
  return text ? JSON.parse(text) : {};
}

function redact(value) {
  if (Array.isArray(value)) return value.map(redact);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => [k, /secret|key|private|credential|password/i.test(k) && typeof v === 'string' ? (v ? '(set)' : '(empty)') : redact(v)]),
  );
}

function when(ms) {
  return ms ? new Date(ms).toISOString() : '-';
}

const pid =
  process.env.REVENUECAT_PROJECT_ID ||
  ((await rc('/projects?limit=100')).items ?? []).find((p) => /calmexam/i.test(p.name))?.id;
if (!pid) throw new Error('Set REVENUECAT_PROJECT_ID');

const apps = (await rc(`/projects/${pid}/apps?limit=100`)).items ?? [];
const app = apps.find((a) => a.app_store?.bundle_id === BUNDLE_ID);
if (!app) throw new Error(`No App Store app for ${BUNDLE_ID}`);
console.log(`app ${app.id} (${BUNDLE_ID})`);
console.log(JSON.stringify(redact(await rc(`/projects/${pid}/apps/${app.id}`)), null, 2));

let customers = [];
try {
  customers = (await rc(`/projects/${pid}/customers?limit=${CUSTOMERS}`)).items ?? [];
} catch (e) {
  console.log(`\ncustomers: not readable with this key (${e.message.split(' -> ')[1] ?? e.message})`);
}
customers.sort((a, b) => (b.last_seen_at ?? 0) - (a.last_seen_at ?? 0));
console.log(`\n${customers.length} most recent customers`);
for (const c of customers) {
  const id = String(c.id);
  const short = id.length > 14 ? `${id.slice(0, 10)}…${id.slice(-4)}` : id;
  let line = `- ${short} seen ${when(c.last_seen_at)} ${c.last_seen_platform ?? ''} ${c.last_seen_app_version ?? ''}`.trim();
  try {
    const ents = (await rc(`/projects/${pid}/customers/${encodeURIComponent(id)}/active_entitlements`)).items ?? [];
    const subs = (await rc(`/projects/${pid}/customers/${encodeURIComponent(id)}/subscriptions`)).items ?? [];
    line += ` | entitlements: ${ents.map((e) => e.entitlement_id).join(', ') || 'none'}`;
    line += ` | subscriptions: ${
      subs
        .map((s) =>
          [s.product_id, s.status, s.environment, s.auto_renewal_status, s.gives_access ? 'gives access' : 'no access', `ends ${when(s.current_period_ends_at)}`]
            .filter(Boolean)
            .join(' '),
        )
        .join('; ') || 'none'
    }`;
  } catch (e) {
    line += ` | details unavailable (${e.message.split(' -> ')[1] ?? e.message})`;
  }
  console.log(line);
}
