/* Theme toggle, mobile menu and contact form. Runs after translations.js and i18n.js. */
(function () {
  'use strict';
  var root = document.documentElement;
  var I18N = window.I18N;

  /* ---------- Theme toggle ---------- */
  var themeButton = document.getElementById('theme-toggle');

  function syncThemeButton() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'ui.themeToLight' : 'ui.themeToDark';
    themeButton.setAttribute('data-i18n-attr', 'aria-label:' + next);
    I18N.apply(themeButton);
  }

  if (themeButton) {
    syncThemeButton();
    themeButton.addEventListener('click', function () {
      var theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      try {
        localStorage.setItem('theme', theme);
      } catch (e) { /* storage blocked */ }
      syncThemeButton();
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuButton = document.getElementById('menu-toggle');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });
    window.matchMedia('(min-width: 641px)').addEventListener('change', function (event) {
      if (event.matches) setMenu(false);
    });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');
  var rules = [
    { id: 'name', min: 2, max: 80, error: 'error.name' },
    { id: 'subject', min: 3, max: 120, error: 'error.subject' },
    { id: 'message', min: 10, max: 2000, error: 'error.message' }
  ];

  /* The message lives in data-i18n, so a language switch re-translates it. Empty notes are hidden by CSS (:empty). */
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

  rules.forEach(function (rule) {
    document.getElementById(rule.id).addEventListener('input', function () {
      setInvalid(rule, false);
      setNote(status, null);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    setNote(status, null);
    var values = {};
    var firstInvalid = null;
    rules.forEach(function (rule) {
      var value = document.getElementById(rule.id).value.trim();
      values[rule.id] = value;
      var bad = value.length < rule.min || value.length > rule.max;
      var input = setInvalid(rule, bad);
      if (bad && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    var address = document.querySelector('[data-email]').getAttribute('href').replace(/^mailto:/, '');
    var subject = values.subject.replace(/[\r\n]+/g, ' ');
    var body = values.message.replace(/\r?\n/g, '\r\n') + '\r\n\r\n' + I18N.t('form.bodyName') + ': ' + values.name;
    window.location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setNote(status, 'form.success');
  });
})();
