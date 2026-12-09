#!/usr/bin/env node
import crypto from 'node:crypto';

const packageName = process.env.ANDROID_PACKAGE_NAME ?? 'com.balkanbit.calmexam';
const productId = process.env.PRODUCT_ID ?? 'calmexam_pro';
const serviceAccountJson = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON;
const apply = process.env.APPLY === 'true';

const TIERS = {
  tier2: {
    regions: ['BR', 'MX', 'CO', 'PE', 'EC', 'CL', 'AR', 'BO', 'PY', 'UY', 'GT', 'HN', 'SV', 'NI', 'CR', 'PA', 'DO', 'VE', 'TR', 'ZA', 'MA', 'DZ', 'TN', 'EG', 'UA', 'RS', 'BA', 'MK', 'AL', 'MD', 'ME', 'GE', 'AM', 'KZ'],
    usd: { annual: '24.99', monthly: '3.99' },
  },
  tier3: {
    regions: ['IN', 'PK', 'LK', 'BD', 'NP', 'VN', 'ID', 'PH', 'NG', 'KE', 'GH'],
    usd: { annual: '17.99', monthly: '2.99' },
  },
};

const base64url = (input) => Buffer.from(input).toString('base64url');

async function getAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${base64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: 'https://www.googleapis.com/auth/androidpublisher',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  }))}`;
  const jwt = `${unsigned}.${base64url(crypto.sign('RSA-SHA256', Buffer.from(unsigned), serviceAccount.private_key))}`;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  });
  if (!res.ok) throw new Error(`token exchange failed: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

const toMoney = (currencyCode, amount) => {
  const [units, frac = ''] = amount.split('.');
  return { currencyCode, units, nanos: Number(frac.padEnd(9, '0').slice(0, 9)) };
};
const fromMoney = (m) => Number(m.units ?? 0) + (m.nanos ?? 0) / 1e9;

async function main() {
  if (!serviceAccountJson) throw new Error('GOOGLE_PLAY_SERVICE_ACCOUNT_JSON is required');
  const token = await getAccessToken(JSON.parse(serviceAccountJson));
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const base = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${packageName}`;

  const subRes = await fetch(`${base}/subscriptions/${productId}`, { headers });
  if (!subRes.ok) throw new Error(`read ${productId} failed: ${subRes.status} ${await subRes.text()}`);
  const sub = await subRes.json();

  let changes = 0;
  let regionsVersion;
  for (const plan of sub.basePlans) {
    const period = plan.basePlanId === 'annual' ? 'annual' : plan.basePlanId === 'monthly' ? 'monthly' : null;
    if (!period) continue;
    for (const [tier, { regions, usd }] of Object.entries(TIERS)) {
      const convRes = await fetch(`${base}/pricing:convertRegionPrices`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ price: toMoney('USD', usd[period]) }),
      });
      if (!convRes.ok) throw new Error(`convert ${usd[period]} failed: ${convRes.status} ${await convRes.text()}`);
      const conv = await convRes.json();
      const converted = conv.convertedRegionPrices ?? {};
      regionsVersion = conv.regionVersion?.version ?? regionsVersion;
      for (const region of regions) {
        const config = plan.regionalConfigs.find((c) => c.regionCode === region);
        const target = converted[region]?.price;
        if (!config || !target) {
          console.log(`${plan.basePlanId} ${tier} ${region}: not offered, skipped`);
          continue;
        }
        const from = fromMoney(config.price);
        const to = fromMoney(target);
        if (config.price.currencyCode !== target.currencyCode || to >= from) {
          console.log(`${plan.basePlanId} ${tier} ${region}: ${from} ${config.price.currencyCode} -> ${to} ${target.currencyCode} is not a decrease, skipped`);
          continue;
        }
        console.log(`${plan.basePlanId} ${tier} ${region}: ${from} -> ${to} ${target.currencyCode}`);
        config.price = target;
        changes++;
      }
    }
  }

  console.log(`${changes} regional price decreases, regions version ${regionsVersion}`);
  if (!apply || !changes) {
    console.log(apply ? 'nothing to apply' : 'dry run, nothing changed');
    return;
  }
  if (!regionsVersion) throw new Error('Play did not report a regions version');
  const params = new URLSearchParams({ updateMask: 'basePlans', 'regionsVersion.version': regionsVersion });
  const patchRes = await fetch(`${base}/subscriptions/${productId}?${params}`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify(sub),
  });
  if (!patchRes.ok) throw new Error(`update ${productId} failed: ${patchRes.status} ${await patchRes.text()}`);
  console.log('applied');
}

main().catch((err) => {
  console.error(String(err.message ?? err));
  process.exit(1);
});
