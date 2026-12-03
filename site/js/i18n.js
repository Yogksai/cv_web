/* Chooses, applies and remembers the language. Texts come from translations.js. */
(function () {
  'use strict';
  var LANGS = ['kk', 'ru', 'en'];
  var texts = window.TRANSLATIONS || {};
  var current = 'en';

  function isLang(value) {
    return LANGS.indexOf(value) !== -1;
  }

  function fromBrowser() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (isLang(code)) return code;
    }
    return null;
  }

  function fromUrl() {
    try {
      return new URLSearchParams(window.location.search).get('lang');
    } catch (e) {
      return null;
    }
  }

  function fromStorage() {
    try {
      return localStorage.getItem('lang');
    } catch (e) {
      return null; /* storage blocked */
    }
  }

  /* ?lang=, then the saved choice, then the browser language, then Kazakh. */
  function detect() {
    var param = fromUrl();
    if (isLang(param)) return param;
    var saved = fromStorage();
    if (isLang(saved)) return saved;
    return fromBrowser() || 'kk';
  }

  /* Text for a key in the current language; English if missing; null if unknown. */
  function t(key) {
    var table = texts[current];
    if (table && table[key] !== undefined) return table[key];
    if (texts.en && texts.en[key] !== undefined) return texts.en[key];
    console.warn('i18n: missing key ' + key);
    return null;
  }

  function collect(root, selector) {
    var list = Array.prototype.slice.call(root.querySelectorAll(selector));
    if (root.matches && root.matches(selector)) list.unshift(root);
    return list;
  }

  function translateTexts(root) {
    collect(root, '[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (value !== null) el.textContent = value;
    });
  }

  /* data-i18n-attr="aria-label:key;content:key2" */
  function translateAttributes(root) {
    collect(root, '[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var cut = pair.indexOf(':');
        if (cut < 1) return;
        var value = t(pair.slice(cut + 1).trim());
        if (value !== null) el.setAttribute(pair.slice(0, cut).trim(), value);
      });
    });
  }

  /* Translate one element or the whole document. */
  function apply(root) {
    root = root || document;
    translateTexts(root);
    translateAttributes(root);
  }

  function save(lang) {
    try {
      localStorage.setItem('lang', lang);
    } catch (e) { /* storage blocked */ }
  }

  function dropLangParam() {
    try {
      var url = new URL(window.location.href);
      if (!url.searchParams.has('lang')) return;
      url.searchParams.delete('lang');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* ignore */ }
  }

  function render() {
    document.documentElement.setAttribute('lang', current);
    apply(document);
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === current));
    });
  }

  function setLanguage(lang) {
    if (!isLang(lang)) return;
    current = lang;
    render();
    save(lang);
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } }));
  }

  /* A click on a language button: the choice now beats any ?lang= in the address. */
  function chooseLanguage(lang) {
    dropLangParam();
    setLanguage(lang);
  }

  function bindButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (button) {
      button.addEventListener('click', function () {
        chooseLanguage(button.getAttribute('data-lang'));
      });
    });
  }

  window.I18N = { t: t, apply: apply };
  bindButtons();
  setLanguage(detect());
})();
