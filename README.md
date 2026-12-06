# cv_web

The personal CV website of **Yerassyl Kadyrzhan**, a 3rd-year Information Systems student at KBTU, in Kazakh, Russian and English.

Live URL: https://cvfortsis.site.je

## Features
- Pages: Home, Education, Projects, Contact, 404
- Language switcher ҚАЗ / РУС / ENG on every page, with the choice remembered
- Light / dark theme in Material Design 3 style
- Contact form that opens your mail app (no backend)
- Responsive layout with a mobile menu; WCAG 2.1 AA accessibility

## Tech
Plain HTML, CSS and vanilla JavaScript: no frameworks, no build step. Specification: [docs_ai/SPEC.md](docs_ai/SPEC.md). Texts: [docs_ai/CONTENT.md](docs_ai/CONTENT.md).

## Run locally
```sh
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

## Check
```sh
node scripts/check-i18n.js
npx --yes html-validate site/*.html
```

## Deploy (InfinityFree)
Upload the **contents** of `site/`, including `.htaccess`, into `htdocs` with the File Manager. Free subdomains are covered by InfinityFree's own certificate, so there is nothing to enable: open the https address to check.

## Privacy
No cookies, no analytics. localStorage keeps only the language and theme choice.

## Known limitations
- The contact form builds a `mailto:` link. A very long message (a 2000-character Cyrillic text becomes about 12,000 characters after encoding) can be cut or rejected by some mail clients. The page then shows the plain email address, so the visitor can still write by hand.

## AI usage
Built with Claude Code. Every AI output was reviewed and tested by the author.

## Licences
Site code: MIT ([LICENSE](LICENSE)). Roboto font: SIL OFL 1.1. Material Symbols icons: Apache 2.0.
