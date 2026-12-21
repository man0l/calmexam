import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(here, '../../src/engine/templates');
const outFile = path.resolve(here, '../src/i18n/problems/strings.ts');
const check = process.argv.includes('--check');

const MATH_WORDS = new Set(['dx', 'dy', 'dt', 'du', 'ln', 'pi', 'cm', 'km', 'kg', 'mm', 'ml', 'mg', 'mi', 'ft', 'lb', 'oz', 'mph', 'cos', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'log', 'sqrt', 'arcsin', 'arccos', 'arctan', 'lim', 'max', 'min']);
const SKIP_PROPS = new Set(['id', 'exam', 'topicId', 'style']);

function isText(s) {
  const words = s.replace(/\{\d+\}/g, ' ').match(/[A-Za-z]{2,}/g) ?? [];
  return words.some((w) => !MATH_WORDS.has(w.toLowerCase()));
}

function isStringish(n) {
  return ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n);
}

function concatOperands(n) {
  if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken) return [...concatOperands(n.left), ...concatOperands(n.right)];
  if (ts.isParenthesizedExpression(n) && ts.isBinaryExpression(n.expression) && n.expression.operatorToken.kind === ts.SyntaxKind.PlusToken) return concatOperands(n.expression);
  return [n];
}

function isConcatRoot(n) {
  if (!ts.isBinaryExpression(n) || n.operatorToken.kind !== ts.SyntaxKind.PlusToken) return false;
  if (ts.isBinaryExpression(n.parent) && n.parent.operatorToken.kind === ts.SyntaxKind.PlusToken) return false;
  return concatOperands(n).some(isStringish);
}

function foldConcat(n) {
  let s = '';
  let hole = 0;
  for (const op of concatOperands(n)) {
    if (ts.isStringLiteral(op) || ts.isNoSubstitutionTemplateLiteral(op)) s += op.text;
    else if (ts.isTemplateExpression(op)) {
      s += op.head.text;
      op.templateSpans.forEach((sp) => (s += `{${hole++}}` + sp.literal.text));
    } else s += `{${hole++}}`;
  }
  return s;
}

function hasTextInside(n) {
  let found = false;
  const walk = (c) => {
    if (found) return;
    if ((ts.isStringLiteral(c) || ts.isNoSubstitutionTemplateLiteral(c)) && isText(c.text)) found = true;
    else if (ts.isTemplateExpression(c) && c !== n && isText(c.head.text + c.templateSpans.map((sp) => sp.literal.text).join(' '))) found = true;
    ts.forEachChild(c, walk);
  };
  ts.forEachChild(n, walk);
  return found;
}

function templateId(node) {
  for (let n = node.parent; n; n = n.parent) {
    if (ts.isObjectLiteralExpression(n)) {
      for (const p of n.properties) {
        if (ts.isPropertyAssignment(p) && p.name.getText() === 'id' && ts.isStringLiteral(p.initializer) && n.properties.some((q) => q.name?.getText() === 'build')) {
          return p.initializer.text;
        }
      }
    }
  }
  return null;
}

function propName(node) {
  for (let n = node.parent; n; n = n.parent) if (ts.isPropertyAssignment(n)) return n.name.getText();
  return '';
}

const strings = [];
const index = new Map();
const byTemplate = {};
const byFile = {};
const templateFile = {};

for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.ts')).sort()) {
  const file = f.replace(/\.ts$/, '');
  const src = ts.createSourceFile(f, fs.readFileSync(path.join(dir, f), 'utf8'), ts.ScriptTarget.Latest, true);
  const visit = (n) => {
    if (ts.isImportDeclaration(n)) return;
    let s = null;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) s = n.text;
    else if (ts.isTemplateExpression(n)) {
      s = n.head.text;
      n.templateSpans.forEach((sp, i) => (s += `{${i}}` + sp.literal.text));
    } else if (isConcatRoot(n)) s = foldConcat(n);
    if (s !== null && (isText(s) || (/\{\d+\}/.test(s) && hasTextInside(n))) && !(ts.isPropertyAssignment(n.parent) && n.parent.name === n) && !SKIP_PROPS.has(propName(n))) {
      let k = index.get(s);
      if (k === undefined) {
        k = strings.length;
        strings.push(s);
        index.set(s, k);
      }
      const tid = templateId(n);
      const bucket = tid ? (byTemplate[tid] ??= []) : (byFile[file] ??= []);
      if (!bucket.includes(k)) bucket.push(k);
    }
    if (ts.isPropertyAssignment(n) && n.name.getText() === 'id' && ts.isStringLiteral(n.initializer) && n.parent.properties.some((q) => q.name?.getText() === 'build')) {
      templateFile[n.initializer.text] = file;
    }
    ts.forEachChild(n, visit);
  };
  visit(src);
}

const hashOf = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
if (new Set(strings.map(hashOf)).size !== strings.length) {
  console.error('two problem strings share a key: change scripts/problem-i18n.mjs and src/i18n/problems/index.ts to a wider hash');
  process.exit(1);
}

const body = `export const PROBLEM_STRINGS: string[] = ${JSON.stringify(strings, null, 1)};

export const TEMPLATE_STRINGS: Record<string, number[]> = ${JSON.stringify(byTemplate)};

export const FILE_STRINGS: Record<string, number[]> = ${JSON.stringify(byFile)};

export const TEMPLATE_FILE: Record<string, string> = ${JSON.stringify(templateFile)};
`;

if (check) {
  const cur = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : '';
  if (cur !== body) {
    console.error('src/i18n/problems/strings.ts is stale: run node scripts/extract-problem-strings.mjs');
    process.exit(1);
  }
  console.log(`problem strings up to date (${strings.length})`);
} else {
  fs.writeFileSync(outFile, body);
  console.log(`wrote ${strings.length} problem strings, ${Object.keys(templateFile).length} templates`);
}
