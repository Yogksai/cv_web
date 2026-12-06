# cv_web: Implementation plan

Written before any site code, from AGENTS.md, SPEC.md and CONTENT.md. Nothing in `site/` or `scripts/` exists yet.
Section 6 lists what is unclear or contradictory in the documents. Items marked **[ASK]** need an answer before the step that depends on them.

---

## 1. Files to create

| File | What it does |
|---|---|
| `site/js/translations.js` | `window.TRANSLATIONS = { kk, ru, en }`. 92 keys per language, copied from CONTENT.md, one entry per line (about 290 lines, under the 400 limit). I generate it with a throw-away script that reads the CONTENT.md tables, so no text is retyped. The script stays outside the repo. |
| `site/js/theme.js` | Loaded in `<head>` without `defer`. Reads `localStorage.theme` (try/catch), falls back to `prefers-color-scheme`, sets `data-theme` on `<html>` before first paint. Also adds the class `js` to `<html>`, so the CSS knows the menu button is usable. |
| `site/js/i18n.js` | Picks the language, applies it, exposes `window.I18N = { t, apply, setLanguage, current }`, fires `languagechange`. |
| `site/js/main.js` | Theme toggle, mobile menu, contact form. Starts only after `i18n.js`. |
| `site/css/style.css` | Material 3 tokens as CSS variables (light in `:root`, dark in `[data-theme="dark"]`), reset, layout, header, nav, buttons, cards, chips, form, footer, focus styles, `.sr-only`, breakpoint at 640 px. Must stay under 400 lines, so it is written compactly. |
| `site/index.html` | Home: monogram, greeting, name, tagline, two buttons, About me, Beyond study (3 cards). |
| `site/education.html` | University, school, programme, year, high school, 7 course cards in the CONTENT.md order. No grades. |
| `site/projects.html` | GitDB: summary, 5 features, 4 chips (`Go`, `B+tree`, `SQL`, `Copy-on-write`), GitHub button (new tab). Future plans, 2 steps. |
| `site/contact.html` | Intro, email / GitHub / LinkedIn links, the form, the privacy section with `id="privacy"`. |
| `site/404.html` | Short message and a "Back to home" link. Uses only root-relative paths, because it can be served from any URL depth. |
| `site/favicon.svg` | "YK" monogram on the primary colour, no text beyond the two letters. |
| `site/.htaccess` | `ErrorDocument 404 /404.html`; http to https redirect; `Options -Indexes`; compression and cache headers. Security headers and any CSP go inside `<IfModule mod_headers.c>` so a missing module cannot cause a 500. |
| `scripts/check-i18n.js` | Fails when kk, ru and en have different keys, or when a key used in `data-i18n`, `data-i18n-attr` or in JS does not exist. Prints unused keys as a warning. Proposed extras are in section 6 (Q10). |

No other files (see Q9 for `.gitignore` and an html-validate config).

All five pages share the same `<head>` pattern, skip link, header and footer. Without a build step or includes, this markup is **copied** into each page. I will write it once in `index.html`, check it, and then copy it.

---

## 2. Language switching

**Markup.** Every text element has `data-i18n="key"` and keeps its English text in the HTML as the no-JavaScript fallback. Attributes use `data-i18n-attr="aria-label:key"` (several pairs separated by `;`). The title and description are handled in the same way: `<title data-i18n="page.home.title">` and `<meta name="description" data-i18n-attr="content:page.home.description">`. No per-page key logic is needed in JS.

**`i18n.js`.**
1. `detect()`: `?lang=` if it is kk/ru/en, else `localStorage.lang`, else `navigator.languages` (first match of kk/ru/en), else `kk`. Everything else is ignored.
2. `apply(lang, root = document)`: for each `[data-i18n]` set `textContent`; for each `[data-i18n-attr]` set the attributes; set `<html lang>`; set `aria-pressed` on the three buttons. Missing key: fall back to `en`, then leave the text alone and `console.warn` (never throw). Only `textContent` and `setAttribute` are used, never `innerHTML`.
3. `setLanguage(lang)`: apply, save to localStorage (try/catch), remove a `?lang=` parameter from the address with `history.replaceState` (try/catch), dispatch `languagechange` (`detail.lang`).
4. The buttons are in `<div role="group" aria-label="Choose language">`, each `<button type="button" lang="kk|ru|en" aria-pressed>`. The visible labels `ҚАЗ`, `РУС`, `ENG` and the aria-labels `Қазақша`, `Русский`, `English` are written directly in HTML, as CONTENT.md says they are not translated.
5. `apply` accepts a root node, so the form and the theme toggle can set `data-i18n` on an element and translate just that element.

**Dynamic texts all go through the same mechanism.** Form errors are `<p>` elements that get `data-i18n="error.name"` when shown and lose it when cleared. The theme toggle sets `data-i18n-attr="aria-label:ui.themeToLight"` or `...ToDark` according to the current theme. A language switch therefore re-translates them automatically, and `languagechange` is only needed by code that builds strings itself (the mailto body).

**Check.** `scripts/check-i18n.js` plus a grep that every Kazakh letter ә ғ қ ң ө ұ ү һ і occurs in the kk strings. The Roboto request must include the Cyrillic Extended range, which holds these letters.

---

## 3. Theme

- Tokens exactly as in SPEC B4. Every colour in `style.css` is a `var(--…)`; the only literal hex values are the token definitions.
- `theme.js` (head, synchronous): saved choice → system setting → light. A first-time visitor is not saved until they press the toggle.
- Toggle in `main.js`: flips `data-theme`, saves `theme` (try/catch), swaps the icon (sun/moon inline SVG, `aria-hidden`) and the `aria-label` key (`ui.themeToDark` / `ui.themeToLight`) and calls `I18N.apply` on the button. The state is carried by the label, not by `aria-pressed`, to avoid saying the same thing twice.
- Set `color-scheme: light dark` per theme so scrollbars and form controls follow.
- Text colours used: `on-surface`, `on-surface-variant`, `primary`, `error`, `on-primary`. I checked every text/background pair with a script (results in section 6, Q5). `outline` is used only for borders and the focus ring, never for text.

---

## 4. Contact form

- `<form novalidate>` with three `<label for>` + inputs: `name` (`autocomplete="name"`), `subject`, `message` (textarea). Labels use `form.name`, `form.subject`, `form.message`. Each input has a `<p class="error" id="…-error" hidden>` and `aria-describedby` pointing to it.
- On submit: `preventDefault`, trim the three values, check lengths (name 2–80, subject 3–120, message 10–2000). For every wrong field: show the error (set `data-i18n`, call `I18N.apply`), `aria-invalid="true"`. Focus the first invalid field. Nothing opens. This covers AC-06. Errors disappear when the user types in that field.
- When all are valid: build the link with `encodeURIComponent` for subject and body, so a `&cc=` or line break in the input cannot add mail headers:
  `mailto:<address>?subject=<enc>&body=<enc(message + "\r\n\r\n" + t("form.bodyName") + ": " + name)>`
  and set `window.location.href` to it. The address is read from the visible `<a href="mailto:…">` on the page, so it exists only once in the code. Then show `form.success` in an element with `role="status"`. The fields are not cleared.
- Nothing is stored, logged or sent. No `maxlength` attribute: it would stop typing at the limit and the "too long" part of the error text could never appear.
- After a language switch the visible error and success texts re-translate through section 2.

## 4b. Mobile menu

`<button aria-expanded="false" aria-controls="site-nav" aria-label="Menu">` shown only when `html.js` and width ≤ 640 px. It toggles `hidden` on the nav list. It closes on a second click, on Escape (focus returns to the button), on a link click, and when the window grows above 640 px. Without JavaScript the nav simply stays open.

---

## 5. Order of work, and how I verify each step

I make one change per commit, with the prefixes from AGENTS.md. **I will not commit until you ask.** Suggested commit titles are in brackets.

0. **Environment** (nothing to commit). `node` on this Mac does not start (see risk 1). Needed before any check can run.
1. **Texts and guard.** Generate `translations.js` from CONTENT.md; write `check-i18n.js`; run it. [`feat: add translations`, `feat: add i18n check script`]
2. **Theme and CSS base.** `theme.js`, tokens, reset, typography (Roboto, `font-display: swap`, a system fallback that has Cyrillic), layout, `.sr-only`, focus ring. [`feat: add theme and base styles`]
3. **`i18n.js`.** [`feat: add language switching`]
4. **Home page.** Header, skip link, footer, `index.html`. Check at 360 and 1280 px, 3 languages, 2 themes, keyboard only. Then copy header/footer to the other pages. [`feat: add home page`]
5. **`main.js`: menu and theme toggle.** AC-09. [`feat: add mobile menu and theme toggle`]
6. **Education and Projects.** AC-04, AC-05. [`feat: add education page`, `feat: add projects page`]
7. **Contact page and form.** AC-06, AC-07, AC-08. [`feat: add contact page and form`]
8. **404, favicon, `.htaccess`.** [`feat: add 404 page and server config`]
9. **Full verification.**
   - `node scripts/check-i18n.js` and `npx --yes html-validate site/*.html`: no errors.
   - Each page × kk/ru/en × light/dark × 360 and 1280 px (also 320 and 641–900 px for overflow): no horizontal scroll, no clipped text, no console errors.
   - AC-01..AC-09 one by one. Tab through every page; focus always visible.
   - `grep` for `innerHTML`, `eval`, `onclick=`, `href="css/`, `src="js/`, phone/address/grade words, hard-coded colours outside the tokens.
   - Total size per page below 500 KB; no file above 400 lines (`wc -l`).
   - Lighthouse (Accessibility ≥ 90, mobile Performance ≥ 85) if a Chrome is available here.
10. **Docs.** Tick the README pre-deploy checklist. Deploy is done by you (PB-05); I list the steps and what to test on the live site (https redirect, 404 page, Kazakh letters, language kept across pages). [`docs: …`]

I build the dark theme in step 2 although the backlog puts it in iteration 2, because the tokens are cheaper to write together and "Done means" asks for both themes.

---

## 6. Risks

1. **Node is broken on this machine.** `node -v` aborts: `Library not loaded: /opt/homebrew/opt/llhttp/lib/libllhttp.9.3.dylib` (Homebrew has llhttp 9.4.4, node 25.9.0 expects 9.3). Both required checks need Node. Fix: `brew reinstall node` (or `brew upgrade node llhttp`). I did not change your Homebrew. Until then I can only test with Python and a browser.
2. **Launch date.** SPEC says launch on 6 December 2026, which is today. The work above is a day of careful work plus the hosting setup; the SSL on InfinityFree can take hours (R-04). Treat the date as at risk.
3. **No-JS fallback vs default language.** The HTML holds English, but the default for an unknown browser language is Kazakh. A kk/ru visitor can see English for a moment before the script runs. Mitigation: all scripts at the end of `<body>`, synchronous, so they run before the first paint in most cases. I will not hide the page with CSS, because a script error would leave a blank page.
4. **Header width between 641 and about 900 px.** Name + 4 links + 3 language buttons + theme toggle do not fit in 641 px, worst in Russian ("Образование", "Контакты"). Plan: hide the visible name text below about 900 px (the monogram link keeps the name as `sr-only` text) and, if needed, let the nav shrink its gaps. Tested at 641, 700, 800, 900 in all languages.
5. **Duplicated header and footer in 5 files.** They can drift apart. Mitigation: copy once, then compare with `diff` on the extracted blocks before finishing (also see Q10).
6. **Kazakh typography.** If Google Fonts fails or the Cyrillic Extended subset is not requested, the Kazakh letters fall back to another font. The stack ends with `system-ui, sans-serif`, which has them on current systems. Check on a real phone.
7. **Icons.** SPEC asks for Material Symbols as inline SVG (Apache 2.0). I will take the path data from the official repository, not from memory. If the download fails, I draw simple own icons and tell you.
8. **`.htaccess` on InfinityFree.** A wrong HTTPS rule can cause a redirect loop (the host may sit behind a proxy), and `Header` directives fail if `mod_headers` is off. I keep the file minimal, wrap optional parts in `<IfModule>`, and you test it live before relying on it.
9. **Host-side cookies.** InfinityFree is known to show an anti-bot page and set a cookie for some requests. That is outside the site's control, but the privacy text says "does not use cookies". Check on the live site with DevTools; if it happens, the wording needs your decision (Q11).
10. **mailto limits.** Some mail clients cut long `mailto:` links. A 2000-character message in Cyrillic becomes about 12 000 characters after encoding. The visible email address is always shown as a fallback (ADR-3). See Q6.
11. **html-validate defaults** may reject the Google Fonts `<link>` (no SRI possible for it) or other pieces. I will see this only after Node works (Q9).
12. **Text copied wrongly** (R-02). Mitigated by generating `translations.js` from CONTENT.md and by the proposed CONTENT-comparison in `check-i18n.js`.
13. **File-size limits.** `style.css` with two themes, the responsive header and the form is the file most likely to pass 400 lines. I write it compactly and check `wc -l` after each step.

---

## 7. Unclear or contradictory points in the documents

**Contradictions**

- **Q1 [ASK]. AC-01 and NFR-01/AC-09.** AC-01 wants "links to all pages visible without scrolling" on the Home page at 360×800. At 360 px the navigation is collapsed into a menu (≤ 640 px), and the Home buttons link only to Projects and Contact; Education is not visible. Proposed reading: the menu button counts as the link to all pages. Otherwise a new text would be needed, which CONTENT.md forbids.
- **Q2. `?lang=` beats the saved choice (B3).** A visitor opens `?lang=ru`, then clicks ENG, then reloads: step 3 would show Russian again, which breaks AC-03. Plan: after a click, remove `lang` from the address (section 2). Please confirm.
- **Q3. "Every translatable attribute through `data-i18n-attr`" (AGENTS) vs the language buttons.** Their aria-labels (`Қазақша`, `Русский`, `English`) are fixed in HTML, as CONTENT.md says. I treat CONTENT.md as the exception. Same for the "YK" monogram.
- **Q4. Mobile header vs "Home" wireframe.** The mobile wireframe has no name text, the desktop one does. Not a conflict, but it shows the visible name is optional on small screens; used in risk 4.

**Missing information**

- **Q5. Colours.** I computed the contrast of every pair in B4. All text pairs pass (on-surface/surface 16.29 / 14.38, on-primary/primary 6.44 / 7.67, primary/surface 6.14 / 10.88, primary/surface-container 5.57 / 9.58, error/surface 6.16 / 10.94, on-surface-variant 8.06 and above), so the numbers in SPEC are right. Two gaps: (a) there is no `on-primary-container` token, so text on chips (primary-container) uses `on-surface` (13.25 light, 7.21 dark), which passes; (b) `outline` is only 4.28 on surface and 3.89 on surface-container in the light theme, so it is **not** valid for text, only for borders (3:1 is enough). OK?
- **Q6. Mail body and limits.** The body format is not defined (`form.bodyName` only says there is a name). I use: message, blank line, `Name: <name>`. The limit of 2000 characters vs mailto length is in risk 10. Is a shorter limit wanted for the message, or is the current one fine?
- **Q7 [ASK]. h1 on Home.** The wireframe shows "Hi, I'm Yerassyl" and "YERASSYL KADYRZHAN". One h1 is allowed. I propose: h1 = the name (`site.name`, upper-cased with CSS), greeting as a paragraph above it. Or h1 = greeting?
- **Q8. Texts not in CONTENT.md.** The footer needs the link texts "GitHub" and "LinkedIn" (the Contact page defines "github.com/Yogksai" and "LinkedIn" only), and the separators "·". I propose to add "GitHub" and "LinkedIn" as brand names to the "not translated" list in CONTENT.md and use them in the footer. The footer "year" is already inside `footer.copy`.
- **Q9 [ASK]. Files outside the list in AGENTS.md.** I would like two small additions: `.gitignore` (`.DS_Store`, which is untracked now) and, if html-validate complains about the Google Fonts link, a `.htmlvalidate.json`. Allowed?
- **Q10. Stronger `check-i18n.js`.** Beyond the required key check, I propose three more checks in the same script: (a) every value in `translations.js` equals CONTENT.md; (b) the English fallback text in each HTML element equals the `en` value; (c) header and footer markup are identical on all five pages. This makes R-02 and risk 5 testable. It widens the purpose of the script. Allowed?
- **Q11. "No cookies" and the host.** See risk 9; the privacy text is fixed in CONTENT.md, so I will not change it without your word.
- **Q12. Backlog vs "Done means".** PB-06 (theme), PB-07, PB-08 are "iteration 2", but AGENTS "Done means" requires both themes and all AC. I build everything in one pass; PB-08 (code review and user test) stays with you.
- **Q13. Deployment.** PB-05 is in the backlog, but AGENTS.md gives no deploy rules and I have no access to InfinityFree. I stop at a ready `site/` folder and a checklist.
