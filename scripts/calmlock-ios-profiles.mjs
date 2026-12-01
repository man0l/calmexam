import { createPrivateKey, sign } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

const BUNDLE_ID = process.env.BUNDLE_ID ?? 'com.balkanbit.calmlock';
const EXTENSIONS = ['DeviceActivityMonitor', 'ShieldAction', 'ShieldConfiguration'];
const REQUIRED = ['APP_GROUPS', 'FAMILY_CONTROLS'];
const OUT = process.env.PROFILES_JSON ?? 'build/calmlock-profiles.json';
const DRY_RUN = process.env.DRY_RUN === 'true';
const KEY_ID = process.env.APP_STORE_CONNECT_KEY_ID;
const ISSUER = process.env.APP_STORE_CONNECT_ISSUER_ID;
const KEY = Buffer.from(process.env.APP_STORE_CONNECT_API_KEY_BASE64 ?? '', 'base64').toString('utf8');
const API = 'https://api.appstoreconnect.apple.com';

if (!KEY_ID || !ISSUER || !KEY) throw new Error('App Store Connect API credentials are missing');

const b64url = (b) => Buffer.from(b).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: 'ES256', kid: KEY_ID, typ: 'JWT' }));
  const body = b64url(JSON.stringify({ iss: ISSUER, iat: now, exp: now + 1100, aud: 'appstoreconnect-v1' }));
  const sig = sign('sha256', Buffer.from(`${head}.${body}`), { key: createPrivateKey(KEY), dsaEncoding: 'ieee-p1363' });
  return `${head}.${body}.${b64url(sig)}`;
}

async function asc(method, path, body) {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: `Bearer ${token()}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status}: ${text}`);
  return text ? JSON.parse(text) : {};
}

const targets = [
  { identifier: BUNDLE_ID, name: 'CalmLock App Store' },
  ...EXTENSIONS.map((ext) => ({ identifier: `${BUNDLE_ID}.${ext}`, name: `CalmLock ${ext} App Store` })),
];

const problems = [];
for (const t of targets) {
  const found = await asc('GET', `/v1/bundleIds?filter[identifier]=${encodeURIComponent(t.identifier)}&filter[platform]=IOS&limit=20`);
  const bundle = found.data.find((b) => b.attributes.identifier === t.identifier);
  if (!bundle) {
    problems.push(`${t.identifier}: App ID is not registered`);
    continue;
  }
  t.bundleId = bundle.id;
  const caps = await asc('GET', `/v1/bundleIds/${bundle.id}/bundleIdCapabilities`);
  const have = new Set(caps.data.map((c) => c.attributes.capabilityType));
  const missing = REQUIRED.filter((c) => !have.has(c));
  if (missing.length) problems.push(`${t.identifier}: missing ${missing.join(', ')} on the App ID`);
}
if (problems.length) {
  throw new Error(`Fix these App IDs at https://developer.apple.com/account/resources/identifiers/list first:\n${problems.join('\n')}`);
}
console.log(`All ${targets.length} App IDs have ${REQUIRED.join(' and ')}`);
if (DRY_RUN) process.exit(0);

const certs = await asc('GET', '/v1/certificates?filter[certificateType]=DISTRIBUTION,IOS_DISTRIBUTION&limit=50');
const now = Date.now();
const certIds = certs.data.filter((c) => Date.parse(c.attributes.expirationDate) > now).map((c) => c.id);
if (!certIds.length) throw new Error('No valid Apple Distribution certificate on the team');

const dir = join(homedir(), 'Library/MobileDevice/Provisioning Profiles');
await mkdir(dir, { recursive: true });
const map = {};
for (const t of targets) {
  const existing = await asc('GET', `/v1/profiles?filter[name]=${encodeURIComponent(t.name)}&limit=20`);
  for (const p of existing.data.filter((p) => p.attributes.name === t.name)) {
    await asc('DELETE', `/v1/profiles/${p.id}`);
  }
  const created = await asc('POST', '/v1/profiles', {
    data: {
      type: 'profiles',
      attributes: { name: t.name, profileType: 'IOS_APP_STORE' },
      relationships: {
        bundleId: { data: { type: 'bundleIds', id: t.bundleId } },
        certificates: { data: certIds.map((id) => ({ type: 'certificates', id })) },
      },
    },
  });
  const { uuid, profileContent } = created.data.attributes;
  await writeFile(join(dir, `${uuid}.mobileprovision`), Buffer.from(profileContent, 'base64'));
  map[t.identifier] = t.name;
  console.log(`${t.identifier} -> ${t.name} (${uuid})`);
}

await mkdir(join(OUT, '..'), { recursive: true });
await writeFile(OUT, JSON.stringify(map, null, 2));
