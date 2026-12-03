#!/usr/bin/env node
/*
 * Checks the site texts and the shared markup. No dependencies.
 *   ERROR (exit 1): kk, ru and en have different keys or empty values;
 *                   a key used in site/*.html or site/js/*.js does not exist;
 *                   a value differs from docs_ai/CONTENT.md (or a key is in only one of the two);
 *                   the English fallback in an HTML page differs from the `en` value;
 *                   an element with data-i18n has child elements (its text would wipe them);
 *                   the header or the footer is not identical on every page.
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

const read = (...parts) => fs.readFileSync(path.join(...parts), 'utf8');
const htmlFiles = () => fs.readdirSync(site).filter((f) => f.endsWith('.html')).sort();

function loadTranslations() {
  const sandbox = { window: {} };
  vm.runInNewContext(read(site, 'js', 'translations.js'), sandbox);
  return sandbox.window.TRANSLATIONS || {};
}

/* Same keys in every language, no empty values. Returns the set of all keys. */
function checkSameKeys(tr) {
  const all = new Set(langs.flatMap((l) => Object.keys(tr[l] || {})));
  for (const l of langs) {
    if (!tr[l]) { fail(`language ${l} is missing`); continue; }
    for (const k of all) {
      if (!(k in tr[l])) fail(`${l} is missing key ${k}`);
      else if (typeof tr[l][k] !== 'string' || tr[l][k].trim() === '') fail(`${l}.${k} is empty`);
    }
  }
  return all;
}

/* Keys used in HTML (data-i18n, data-i18n-attr) and in JS (string literals that look like a key). */
function collectUsedKeys(all) {
  const used = new Map();
  const use = (key, where) => { if (!used.has(key)) used.set(key, new Set()); used.get(key).add(where); };
  for (const file of htmlFiles()) {
    const html = read(site, file);
    for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) use(m[1], file);
    for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
      for (const pair of m[1].split(';')) use(pair.slice(pair.indexOf(':') + 1).trim(), file);
    }
  }
  // A literal counts as a key when its first part is a real key namespace (kk.nav.x -> "nav").
  const namespaces = new Set([...all].map((k) => k.split('.')[0]));
  const jsDir = path.join(site, 'js');
  for (const file of fs.readdirSync(jsDir).filter((f) => f.endsWith('.js') && f !== 'translations.js')) {
    for (const m of read(jsDir, file).matchAll(/['"]([a-z]+\.[A-Za-z0-9.]+)['"]/g)) {
      if (namespaces.has(m[1].split('.')[0])) use(m[1], 'js/' + file);
    }
  }
  return used;
}

function checkUsedKeys(all, used) {
  for (const [key, where] of used) {
    if (!all.has(key)) fail(`key "${key}" used in ${[...where].join(', ')} does not exist`);
  }
  for (const k of all) {
    if (!used.has(k)) warn(`key "${k}" is not used`);
  }
}

/* docs_ai/CONTENT.md tables: | Key | EN | RU | KK |  ->  Map key -> {en, ru, kk} */
function loadContent() {
  const content = new Map();
  for (const line of read(base, 'docs_ai', 'CONTENT.md').split('\n')) {
    if (!line.startsWith('| ')) continue;
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    if (cells.length === 4 && /^[A-Za-z]+\.[A-Za-z0-9.]+$/.test(cells[0])) {
      content.set(cells[0], { en: cells[1], ru: cells[2], kk: cells[3] });
    }
  }
  return content;
}

function checkAgainstContent(tr, all, content) {
  for (const [key, expected] of content) {
    if (!all.has(key)) { fail(`CONTENT.md key "${key}" is missing in translations.js`); continue; }
    for (const l of langs) {
      if (tr[l] && tr[l][key] !== expected[l]) fail(`${l}.${key} differs from CONTENT.md`);
    }
  }
  for (const k of all) {
    if (!content.has(k)) fail(`translations.js key "${k}" is not in CONTENT.md`);
  }
}

/* Latin letters inside Kazakh or Russian words are usually a typing slip. */
function warnMixedScripts(tr) {
  for (const l of ['kk', 'ru']) {
    for (const [key, value] of Object.entries(tr[l] || {})) {
      for (const word of value.match(/[\p{L}\p{M}]+/gu) || []) {
        if (/\p{Script=Latin}/u.test(word) && /\p{Script=Cyrillic}/u.test(word)) {
          warn(`${l}.${key}: word "${word}" mixes Latin and Cyrillic letters`);
        }
      }
    }
  }
}

const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
  .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function parseAttributes(tag) {
  const attrs = {};
  for (const m of tag.matchAll(/([a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = decode(m[2]);
  return attrs;
}

/* The English text written in the HTML (the no-JavaScript fallback) must equal the `en` value. */
function checkHtmlFallback(tr) {
  for (const file of htmlFiles()) {
    const html = read(site, file);
    const simple = new Set();
    for (const m of html.matchAll(/<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>([^<]*)<\/\1>/g)) {
      simple.add(m.index);
      if (tr.en[m[2]] !== undefined && decode(m[3]) !== tr.en[m[2]]) fail(`${file}: fallback text of "${m[2]}" differs from en`);
    }
    for (const m of html.matchAll(/<[a-z0-9]+\b[^>]*\bdata-i18n="[^"]+"[^>]*>/g)) {
      if (!simple.has(m.index)) fail(`${file}: element with data-i18n has child elements: ${m[0].slice(0, 60)}`);
    }
    for (const m of html.matchAll(/<[a-z0-9]+\b[^>]*\bdata-i18n-attr="[^"]+"[^>]*>/g)) {
      const attrs = parseAttributes(m[0]);
      for (const pair of attrs['data-i18n-attr'].split(';')) {
        const cut = pair.indexOf(':');
        const name = pair.slice(0, cut).trim();
        const key = pair.slice(cut + 1).trim();
        if (tr.en[key] !== undefined && attrs[name] !== tr.en[key]) fail(`${file}: fallback ${name} of "${key}" differs from en`);
      }
    }
  }
}

/* Header and footer are copied into every page (no build step), so they must stay identical. */
function checkSharedMarkup() {
  const parts = { header: new Map(), footer: new Map() };
  for (const file of htmlFiles()) {
    const html = read(site, file);
    const header = html.slice(html.indexOf('<body>'), html.indexOf('<main')).replace(/ aria-current="page"/g, '');
    const footer = html.slice(html.indexOf('<footer'));
    for (const [name, text] of [['header', header], ['footer', footer]]) {
      if (!parts[name].has(text)) parts[name].set(text, []);
      parts[name].get(text).push(file);
    }
  }
  for (const [name, variants] of Object.entries(parts)) {
    if (variants.size > 1) fail(`${name} differs between pages: ${[...variants.values()].map((f) => f.join('+')).join(' | ')}`);
  }
}

const tr = loadTranslations();
const all = checkSameKeys(tr);
const used = collectUsedKeys(all);
checkUsedKeys(all, used);
const content = loadContent();
checkAgainstContent(tr, all, content);
warnMixedScripts(tr);
checkHtmlFallback(tr);
checkSharedMarkup();

console.log(`${all.size} keys per language (${langs.join(', ')}); ${content.size} keys in CONTENT.md; ${used.size} keys used; ${htmlFiles().length} pages.`);
console.log(`${errors} error(s), ${warnings} warning(s).`);
if (errors) process.exit(1);
console.log('check-i18n: OK');
