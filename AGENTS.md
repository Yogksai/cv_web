# AGENTS.md

Instructions for AI coding agents working on cv_web, the personal CV website of Yerassyl Kadyrzhan in Kazakh, Russian and English.

## Read first
- `docs_ai/SPEC.md`: requirements (FR, NFR, AC) and design (pages, language switching, theme, colours, decisions).
- `docs_ai/CONTENT.md`: **every text of the site** in EN / RU / KK. Copy the texts exactly. Never write your own.

## Scope
Static site only: HTML5, CSS and vanilla JavaScript. No frameworks, no libraries, no build step, no backend, no login, no analytics, no cookies.

## Files
```
site/index.html education.html projects.html contact.html 404.html favicon.svg .htaccess
site/css/style.css
site/js/theme.js  translations.js  i18n.js  main.js
scripts/check-i18n.js
```

## Commands
```sh
cd site && python3 -m http.server 8000     # preview at http://localhost:8000 (not file://)
node scripts/check-i18n.js                 # kk, ru, en have the same keys; every used key exists
npx --yes html-validate site/*.html        # HTML has no errors
```

## Rules
- Every visible text and every translatable attribute comes from `translations.js` through `data-i18n` / `data-i18n-attr`. Keys are identical in kk, ru and en.
- Kazakh uses the letters ә ғ қ ң ө ұ ү һ і.
- Semantic HTML: skip link, header, nav, main, footer; one h1 per page; labels for form fields; alt texts or aria-labels.
- Colours only through CSS variables; contrast ≥ 4.5:1; visible focus; works with the keyboard.
- No `innerHTML` with dynamic data, no inline event handlers, no `eval`. localStorage access inside try/catch.
- External links: `target="_blank" rel="noopener noreferrer"`.
- All paths root-relative (`/css/style.css`).
- Never add a phone number, address, grades, documents, photos or any fact that is not in CONTENT.md. Never commit passwords.
- Keep files under 400 lines.

## Done means
All pages work in kk, ru and en and in both themes at 360 px and 1280 px; `check-i18n.js` and html-validate pass; no console errors; the acceptance criteria AC-01..AC-09 in SPEC.md hold.

## Commits
`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`, one change per commit.
