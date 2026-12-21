import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, '../src/i18n/problems');
const NAMES = { ar: 'AR', 'pt-br': 'PTBR', 'pt-pt': 'PTPT', es: 'ES', ko: 'KO', vi: 'VI' };

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const key = (s) => hash(s).toString(36);

function strings() {
  const src = fs.readFileSync(path.join(dir, 'strings.ts'), 'utf8');
  const m = src.match(/PROBLEM_STRINGS: string\[\] = (\[[\s\S]*?\]);\n/);
  return JSON.parse(m[1]);
}

function readDict(locale) {
  const src = fs.readFileSync(path.join(dir, `${locale}.ts`), 'utf8');
  return JSON.parse(src.slice(src.indexOf('{', src.indexOf('=')), src.lastIndexOf('}') + 1));
}

function writeDict(locale, dict, all) {
  const ordered = {};
  for (const s of all) if (dict[key(s)] !== undefined) ordered[key(s)] = dict[key(s)];
  fs.writeFileSync(path.join(dir, `${locale}.ts`), `import type { ProblemDict } from '.';\n\nexport const ${NAMES[locale]}_PROBLEMS: ProblemDict = ${JSON.stringify(ordered, null, 1)};\n`);
}

const holes = (s) => (s.match(/\{\d+\}/g) ?? []).sort().join(',');
const [cmd, locale, file] = process.argv.slice(2);
const all = strings();

if (cmd === 'missing' && NAMES[locale]) {
  const dict = readDict(locale);
  console.log(JSON.stringify(all.filter((s) => dict[key(s)] === undefined), null, 1));
} else if (cmd === 'export' && NAMES[locale]) {
  const dict = readDict(locale);
  console.log(JSON.stringify(Object.fromEntries(all.filter((s) => dict[key(s)] !== undefined).map((s) => [s, dict[key(s)]])), null, 1));
} else if (cmd === 'import' && NAMES[locale] && file) {
  const incoming = JSON.parse(fs.readFileSync(file, 'utf8'));
  const dict = fs.existsSync(path.join(dir, `${locale}.ts`)) ? readDict(locale) : {};
  const known = new Set(all);
  let added = 0;
  for (const [en, tr] of Object.entries(incoming)) {
    if (!known.has(en)) {
      console.error(`unknown string: ${JSON.stringify(en)}`);
      process.exitCode = 1;
      continue;
    }
    if (holes(en) !== holes(tr)) {
      console.error(`placeholder mismatch: ${JSON.stringify(en)} -> ${JSON.stringify(tr)}`);
      process.exitCode = 1;
      continue;
    }
    dict[key(en)] = tr;
    added++;
  }
  writeDict(locale, dict, all);
  console.log(`${locale}: imported ${added}, ${all.filter((s) => dict[key(s)] !== undefined).length}/${all.length} translated`);
} else {
  console.log('usage: node scripts/problem-i18n.mjs missing|export <locale> | import <locale> <file.json>');
  process.exitCode = 1;
}
