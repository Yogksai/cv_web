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

  function detect() {
    try {
      var param = new URLSearchParams(window.location.search).get('lang');
      if (isLang(param)) return param;
    } catch (e) { /* ignore */ }
    try {
      var saved = localStorage.getItem('lang');
      if (isLang(saved)) return saved;
    } catch (e) { /* storage blocked */ }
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

  /* Translate one element or the whole document. */
  function apply(root) {
    root = root || document;
    collect(root, '[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (value !== null) el.textContent = value;
    });
    collect(root, '[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var cut = pair.indexOf(':');
        if (cut < 1) return;
        var value = t(pair.slice(cut + 1).trim());
        if (value !== null) el.setAttribute(pair.slice(0, cut).trim(), value);
      });
    });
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

  window.I18N = {
    t: t,
    apply: apply,
    setLanguage: function (lang) {
      dropLangParam();
      setLanguage(lang);
    },
    current: function () {
      return current;
    }
  };

  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (button) {
    button.addEventListener('click', function () {
      window.I18N.setLanguage(button.getAttribute('data-lang'));
    });
  });

  setLanguage(detect());
})();
