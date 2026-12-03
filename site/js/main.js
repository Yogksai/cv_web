/* Theme toggle, mobile menu and contact form. Runs after translations.js and i18n.js. */
(function () {
  'use strict';
  var root = document.documentElement;
  var I18N = window.I18N; /* undefined if translations.js or i18n.js failed to load */

  /* ---------- Mobile menu (needs no translations) ---------- */
  function initMenu() {
    var button = document.getElementById('menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!button || !nav) return;

    function isOpen() {
      return button.getAttribute('aria-expanded') === 'true';
    }
    function setOpen(open) {
      button.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    }

    button.addEventListener('click', function () {
      setOpen(!isOpen());
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        button.focus();
      }
    });
    window.matchMedia('(min-width: 641px)').addEventListener('change', function (event) {
      if (event.matches) setOpen(false);
    });
  }

  /* ---------- Theme toggle ---------- */
  function initThemeToggle() {
    var button = document.getElementById('theme-toggle');
    if (!button) return;

    function syncLabel() {
      var key = root.getAttribute('data-theme') === 'dark' ? 'ui.themeToLight' : 'ui.themeToDark';
      button.setAttribute('data-i18n-attr', 'aria-label:' + key);
      if (I18N) I18N.apply(button);
    }
    function saveTheme(theme) {
      try {
        localStorage.setItem('theme', theme);
      } catch (e) { /* storage blocked */ }
    }

    syncLabel();
    button.addEventListener('click', function () {
      var theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      saveTheme(theme);
      syncLabel();
    });
  }

  /* ---------- Contact form ---------- */
  var RULES = [
    { id: 'name', min: 2, max: 80, error: 'error.name' },
    { id: 'subject', min: 3, max: 120, error: 'error.subject' },
    { id: 'message', min: 10, max: 2000, error: 'error.message' }
  ];

  /* A note keeps its key in data-i18n, so a language switch re-translates it. Empty notes are hidden by CSS. */
  function setNote(el, key) {
    if (key) {
      el.setAttribute('data-i18n', key);
      I18N.apply(el);
    } else {
      el.removeAttribute('data-i18n');
      el.textContent = '';
    }
  }

  function setInvalid(rule, invalid) {
    var input = document.getElementById(rule.id);
    if (invalid) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    setNote(document.getElementById(rule.id + '-error'), invalid ? rule.error : null);
    return input;
  }

  /* Shows an error under every wrong field; returns { values, firstInvalid }. */
  function validate() {
    var values = {};
    var firstInvalid = null;
    RULES.forEach(function (rule) {
      var value = document.getElementById(rule.id).value.trim();
      values[rule.id] = value;
      var input = setInvalid(rule, value.length < rule.min || value.length > rule.max);
      if (input.getAttribute('aria-invalid') && !firstInvalid) firstInvalid = input;
    });
    return { values: values, firstInvalid: firstInvalid };
  }

  /* Every part goes through encodeURIComponent, so input cannot add mail headers. */
  function buildMailto(values) {
    var address = document.querySelector('[data-email]').getAttribute('href').replace(/^mailto:/, '');
    var subject = values.subject.replace(/[\r\n]+/g, ' ');
    var message = values.message.replace(/\r?\n/g, '\r\n');
    var body = message + '\r\n\r\n' + I18N.t('form.bodyName') + ': ' + values.name;
    return 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var status = document.getElementById('form-status');

    RULES.forEach(function (rule) {
      document.getElementById(rule.id).addEventListener('input', function () {
        setInvalid(rule, false);
        setNote(status, null);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setNote(status, null);
      var result = validate();
      if (result.firstInvalid) {
        result.firstInvalid.focus();
        return;
      }
      window.location.href = buildMailto(result.values);
      setNote(status, 'form.success');
    });
  }

  initMenu();
  initThemeToggle();
  if (I18N) initContactForm();
})();
