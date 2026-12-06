#!/usr/bin/env node
/* Checks: kk, ru and en have the same keys; every key used in HTML or JS exists; reports unused keys. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..', 'site');
const source = fs.readFileSync(path.join(root, 'js', 'translations.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const tr = sandbox.window.TRANSLATIONS;
const langs = ['kk', 'ru', 'en'];
let errors = 0;
const fail = (msg) => { errors++; console.error('ERROR: ' + msg); };

// 1. Same keys in every language, no empty values.
const all = new Set(langs.flatMap((l) => Object.keys(tr[l] || {})));
for (const l of langs) {
  if (!tr[l]) { fail(`language ${l} is missing`); continue; }
  for (const k of all) {
    if (!(k in tr[l])) fail(`${l} is missing key ${k}`);
    else if (typeof tr[l][k] !== 'string' || tr[l][k].trim() === '') fail(`${l}.${k} is empty`);
  }
}

// 2. Keys used in HTML and JS.
const used = new Map();
const use = (key, where) => { if (!used.has(key)) used.set(key, new Set()); used.get(key).add(where); };
for (const file of fs.readdirSync(root).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) use(m[1], file);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    for (const pair of m[1].split(';')) use(pair.slice(pair.indexOf(':') + 1).trim(), file);
  }
}
const jsDir = path.join(root, 'js');
for (const file of fs.readdirSync(jsDir).filter((f) => f.endsWith('.js') && f !== 'translations.js')) {
  const js = fs.readFileSync(path.join(jsDir, file), 'utf8');
  for (const m of js.matchAll(/['"]((?:ui|nav|page|home|edu|course|proj|plans|contact|form|error|privacy|footer|notfound|site)\.[A-Za-z0-9.]+)['"]/g)) use(m[1], file);
}
for (const [key, where] of used) {
  if (!all.has(key)) fail(`key "${key}" used in ${[...where].join(', ')} does not exist`);
}
for (const k of all) {
  if (!used.has(k)) console.warn(`warning: key "${k}" is not used`);
}

console.log(`${all.size} keys per language (${langs.join(', ')}); ${used.size} keys used.`);
if (errors) { console.error(`${errors} error(s).`); process.exit(1); }
console.log('check-i18n: OK');
