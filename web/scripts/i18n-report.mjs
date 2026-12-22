// Reports translation coverage per locale. Missing keys fall back to English at runtime, so they only warn;
// keys that do not exist in English and placeholders that differ from the English string are errors.
// Usage: node scripts/i18n-report.mjs [--strict]   (--strict also fails on missing keys)
import { build } from 'esbuild';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

export async function i18nReport({ strict = false, quiet = false } = {}) {
  const out = join(here, '../dist/i18n-check.mjs');
  mkdirSync(dirname(out), { recursive: true });
  await build({ entryPoints: [join(here, '../src/i18n/index.ts')], outfile: out, bundle: true, format: 'esm', platform: 'neutral', logLevel: 'error' });
  const m = await import(pathToFileURL(out).href + `?t=${Date.now()}`);
  const vars = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((x) => x[1]).sort().join(',');
  let errors = 0;
  let missing = 0;
  for (const r of m.coverage()) {
    const own = m.MESSAGES[r.locale];
    const badVars = Object.keys(own).filter((k) => k in m.MESSAGES.en && vars(own[k]) !== vars(m.MESSAGES.en[k]));
    errors += r.unknown.length + badVars.length;
    missing += r.missing.length;
    const done = r.total - r.missing.length;
    if (!quiet) {
      console.log(`i18n ${r.locale}: ${done}/${r.total} keys translated, ${r.missing.length} fall back to English`);
      if (r.unknown.length) console.log(`  ERROR unknown keys: ${r.unknown.join(', ')}`);
      if (badVars.length) console.log(`  ERROR placeholder mismatch: ${badVars.join(', ')}`);
    }
  }
  const pout = join(here, '../dist/i18n-problems-check.mjs');
  await build({ entryPoints: [join(here, '../src/i18n/problems/index.ts')], outfile: pout, bundle: true, format: 'esm', platform: 'neutral', logLevel: 'error' });
  const pm = await import(pathToFileURL(pout).href + `?t=${Date.now()}`);
  const holes = (s) => (String(s).match(/\{\d+\}/g) ?? []).sort().join(',');
  const byKey = new Map(pm.PROBLEM_STRINGS.map((s) => [pm.problemKey(s), s]));
  for (const [loc, dict] of Object.entries(pm.PROBLEM_DICTS)) {
    const stale = Object.keys(dict).filter((k) => !byKey.has(k));
    const badHoles = Object.keys(dict).filter((k) => byKey.has(k) && holes(dict[k]) !== holes(byKey.get(k)));
    errors += badHoles.length;
    const done = pm.PROBLEM_STRINGS.filter((s) => dict[pm.problemKey(s)] !== undefined).length;
    if (!quiet) {
      console.log(`i18n ${loc} problems: ${done}/${pm.PROBLEM_STRINGS.length} strings translated${stale.length ? `, ${stale.length} stale` : ''}`);
      if (badHoles.length) console.log(`  ERROR placeholder mismatch: ${badHoles.map((k) => JSON.stringify(byKey.get(k))).join(', ')}`);
    }
  }
  const content = Object.entries(m.CONTENT).map(([l, v]) => `${l}=${Object.keys(v).length}`).join(' ') || 'none';
  if (!quiet) console.log(`i18n long-form content overrides: ${content}`);
  return { errors, missing, fail: errors > 0 || (strict && missing > 0) };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const r = await i18nReport({ strict: process.argv.includes('--strict') });
  process.exit(r.fail ? 1 : 0);
}
