#!/usr/bin/env node
/*
 * Checks the site texts. No dependencies.
 *   ERROR (exit 1): kk, ru and en have different keys or empty values;
 *                   a key used in site/*.html or site/js/*.js does not exist;
 *                   a value differs from docs_ai/CONTENT.md (or a key is in only one of the two).
 *   warning:        a key is never used; a Kazakh or Russian word mixes Latin and Cyrillic letters.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const base = path.join(__dirname, '..');
const site = path.join(base, 'site');
const langs = ['kk', 'ru', 'en'];
let errors = 0;
let warnings = 0;
const fail = (msg) => { errors++; console.error('ERROR: ' + msg); };
const warn = (msg) => { warnings++; console.warn('warning: ' + msg); };

// 1. Load translations.js in a sandbox.
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(site, 'js', 'translations.js'), 'utf8'), sandbox);
const tr = sandbox.window.TRANSLATIONS || {};

// 2. Same keys in every language, no empty values.
const all = new Set(langs.flatMap((l) => Object.keys(tr[l] || {})));
for (const l of langs) {
  if (!tr[l]) { fail(`language ${l} is missing`); continue; }
  for (const k of all) {
    if (!(k in tr[l])) fail(`${l} is missing key ${k}`);
    else if (typeof tr[l][k] !== 'string' || tr[l][k].trim() === '') fail(`${l}.${k} is empty`);
  }
}

// 3. Keys used in HTML and JS must exist.
const used = new Map();
const use = (key, where) => { if (!used.has(key)) used.set(key, new Set()); used.get(key).add(where); };
for (const file of fs.readdirSync(site).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(site, file), 'utf8');
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) use(m[1], file);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    for (const pair of m[1].split(';')) use(pair.slice(pair.indexOf(':') + 1).trim(), file);
  }
}
const jsDir = path.join(site, 'js');
const keyLike = /['"]((?:ui|nav|page|home|edu|course|proj|plans|contact|form|error|privacy|footer|notfound|site)\.[A-Za-z0-9.]+)['"]/g;
for (const file of fs.readdirSync(jsDir).filter((f) => f.endsWith('.js') && f !== 'translations.js')) {
  for (const m of fs.readFileSync(path.join(jsDir, file), 'utf8').matchAll(keyLike)) use(m[1], 'js/' + file);
}
for (const [key, where] of used) {
  if (!all.has(key)) fail(`key "${key}" used in ${[...where].join(', ')} does not exist`);
}
for (const k of all) {
  if (!used.has(k)) warn(`key "${k}" is not used`);
}

// 4. Every value must equal docs_ai/CONTENT.md (columns: Key | EN | RU | KK).
const content = new Map();
for (const line of fs.readFileSync(path.join(base, 'docs_ai', 'CONTENT.md'), 'utf8').split('\n')) {
  if (!line.startsWith('| ')) continue;
  const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  if (cells.length === 4 && /^[A-Za-z]+\.[A-Za-z0-9.]+$/.test(cells[0])) {
    content.set(cells[0], { en: cells[1], ru: cells[2], kk: cells[3] });
  }
}
for (const [key, expected] of content) {
  if (!all.has(key)) { fail(`CONTENT.md key "${key}" is missing in translations.js`); continue; }
  for (const l of langs) {
    if (tr[l] && tr[l][key] !== expected[l]) fail(`${l}.${key} differs from CONTENT.md`);
  }
}
for (const k of all) {
  if (!content.has(k)) fail(`translations.js key "${k}" is not in CONTENT.md`);
}

// 5. Warn about Latin letters inside Kazakh or Russian words (usually a typing slip).
for (const l of ['kk', 'ru']) {
  for (const [key, value] of Object.entries(tr[l] || {})) {
    for (const word of value.match(/[\p{L}\p{M}]+/gu) || []) {
      if (/\p{Script=Latin}/u.test(word) && /\p{Script=Cyrillic}/u.test(word)) {
        warn(`${l}.${key}: word "${word}" mixes Latin and Cyrillic letters`);
      }
    }
  }
}

console.log(`${all.size} keys per language (${langs.join(', ')}); ${content.size} keys in CONTENT.md; ${used.size} keys used.`);
console.log(`${errors} error(s), ${warnings} warning(s).`);
if (errors) process.exit(1);
console.log('check-i18n: OK');
