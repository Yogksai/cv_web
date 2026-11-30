# cv_web: Specification (requirements and design)

All texts of the site, in three languages, are in [CONTENT.md](CONTENT.md).

---

# Part A: Requirements

## A1. Overview
- **Purpose:** the personal CV website of Yerassyl Kadyrzhan, a 3rd-year Information Systems student at KBTU, in Kazakh, Russian and English.
- **Audience and goals:**
  - recruiters and mentors: understand quickly who he is, see his project, contact him;
  - teachers: check his education and courses;
  - any visitor: read the site in their language on a phone or a computer.
- **Scope:** four pages (Home, Education, Projects, Contact) plus a 404 page; a language switch; a light/dark theme; a mailto contact form; hosting on an InfinityFree free subdomain over HTTPS.
- **Exclusions:** login, backend, database, blog, analytics, cookies, photos, grades, documents, phone number, address, paid services.
- **Constraints:** static HTML, CSS and vanilla JavaScript; no frameworks; no build step; InfinityFree free plan (no PHP mail()); zero budget; launch on 6 December 2026.

## A2. Risks
| ID | Risk | Mitigation |
|---|---|---|
| R-01 | AI-generated code has bugs or insecure patterns | Check scripts, code review, manual testing |
| R-02 | AI invents or exaggerates facts | All texts fixed in CONTENT.md; the AI copies them exactly |
| R-03 | Kazakh translation is wrong or unnatural | Texts reviewed by the owner; the Kazakh letters are checked on the live site |
| R-04 | InfinityFree problems (SSL delay, anti-bot page, limits) | Set up hosting early; root-relative paths; check in the browser |
| R-05 | Private data published by mistake | Privacy rules below; check before deployment |

## A3. Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The Home page shows the name, a "YK" monogram, a one-line introduction, an "About me" text, and a "Beyond study" section with the hobby, the achievement and the extracurricular activity. | Must |
| FR-02 | The Education page shows KBTU, the school, the programme, the year of study, the high school, and 7 completed courses (code, title, short description). | Must |
| FR-03 | The Projects page shows the GitDB project (summary, key features, link to GitHub) and the future plans. | Must |
| FR-04 | The Contact page shows the email, GitHub and LinkedIn links and a short privacy statement. | Must |
| FR-05 | The Contact page has a form (name, subject, message) that checks the input, shows errors in the current language and, when valid, opens the visitor's mail app with a prefilled message. | Must |
| FR-06 | Every page has a language switcher ҚАЗ / РУС / ENG; switching translates all texts, the page title, the meta description and `<html lang>` without reloading the page. | Must |
| FR-07 | The chosen language is remembered (localStorage) and kept when moving between pages. | Must |
| FR-08 | Every page has a light/dark theme toggle; the choice is remembered. | Should |

## A4. Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scrolling from 320 px to 1920 px; at 640 px and below, the navigation turns into a menu button. |
| NFR-02 | Usability | Every page is reachable from every other page in one click; the language switcher is visible without scrolling. |
| NFR-03 | Accessibility | WCAG 2.1 AA: Lighthouse Accessibility ≥ 90; text contrast ≥ 4.5:1 in both themes; everything works with the keyboard; visible focus; images and icons have text alternatives. |
| NFR-04 | Privacy | No phone number, address, grades, ID numbers or documents; no cookies or analytics; localStorage stores only `lang` and `theme`. |
| NFR-05 | Security | HTTPS only, with a redirect from http; no `innerHTML` with dynamic data; external links use `rel="noopener noreferrer"`; no secrets in the repository. |
| NFR-06 | Performance | Each page < 500 KB in total; Lighthouse Performance (mobile) ≥ 85; no JavaScript libraries. |
| NFR-07 | Maintainability | All texts in one file, `site/js/translations.js`, with identical keys for kk, ru and en; the code follows AGENTS.md; no file is longer than 400 lines. |

## A5. User stories and acceptance criteria
**US-01.** As a recruiter, I want to see at once who the owner is, so that I can decide whether to read further. *(FR-01)*
- **AC-01.** Given the Home page at 360×800 or 1280×800, when it loads, then the name, the introduction and links to all pages are visible without scrolling.

**US-02.** As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I understand everything. *(FR-06, FR-07)*
- **AC-02.** Given any page in English, when I click ҚАЗ, then all texts and the tab title switch to Kazakh, `<html lang>` becomes "kk", and the page does not reload.
- **AC-03.** Given I chose РУС, when I open another page or reload, then the page is still in Russian.

**US-03.** As a teacher, I want to see the owner's education and courses, so that I can check his background. *(FR-02)*
- **AC-04.** Given the Education page, when it loads, then it shows KBTU, Information Systems, 3rd year, School No. 40 in Shu, and exactly 7 courses, with no grades.

**US-04.** As a mentor, I want to see the owner's project, so that I can judge his skills. *(FR-03)*
- **AC-05.** Given the Projects page, when I click "View on GitHub", then the GitDB repository opens in a new tab.

**US-05.** As a recruiter, I want to contact the owner easily, so that I can invite him to an interview. *(FR-04, FR-05)*
- **AC-06.** Given the Contact form, when I submit it with empty or too short fields, then each wrong field shows an error in the current language and the mail app does not open.
- **AC-07.** Given correct name, subject and message, when I submit, then my mail app opens with the owner's address, the subject and the message filled in.
- **AC-08.** Given the Contact page, when it loads, then the email, GitHub and LinkedIn links and the privacy statement are visible.

**US-06.** As a phone user, I want a comfortable mobile layout, so that I can browse with one hand. *(NFR-01, FR-08)*
- **AC-09.** Given a 360 px screen, when I tap the menu button, then a menu with all pages opens and closes again with the button, Escape or a link tap; the page never scrolls sideways.

## A6. Backlog
| ID | Item | Links | Priority | Iteration |
|---|---|---|---|---|
| PB-01 | Four pages + 404 with shared header and footer | FR-01–FR-04 | Must | 1 |
| PB-02 | Texts in kk/ru/en and the language switch | FR-06, FR-07 | Must | 1 |
| PB-03 | Contact form with validation and mailto | FR-05 | Must | 1 |
| PB-04 | Responsive layout and mobile menu | NFR-01 | Must | 1 |
| PB-05 | Deployment to InfinityFree with HTTPS | NFR-05 | Must | 1 |
| PB-06 | Light/dark theme | FR-08 | Should | 2 |
| PB-07 | Accessibility and Lighthouse fixes | NFR-03, NFR-06 | Must | 2 |
| PB-08 | Fixes from code review and the user test | NFR-07 | Must | 2 |

---

# Part B: Design

## B1. Architecture
A static multi-page site. InfinityFree serves plain files over HTTPS. JavaScript in the browser handles the language, the theme and the form. There is no server code.

```
site/                      (uploaded to InfinityFree htdocs)
  index.html  education.html  projects.html  contact.html  404.html
  favicon.svg  .htaccess
  css/style.css
  js/translations.js       all texts: window.TRANSLATIONS = { kk, ru, en }
  js/i18n.js               choose, apply and remember the language
  js/theme.js              applies the saved theme before the page paints (in <head>)
  js/main.js               theme toggle, mobile menu, contact form
scripts/check-i18n.js      checks that kk, ru and en have the same keys
```

### Sitemap
```mermaid
flowchart TD
    H[Home] --> E[Education]
    H --> P[Projects]
    H --> C[Contact]
    E --> P
    P --> GD[(GitDB on GitHub)]
    C --> MAIL[(Visitor mail app)]
    C --> LI[(LinkedIn)]
    C --> GH[(GitHub)]
    NF[404 page] --> H
```
Header on every page: monogram and name, navigation (Home, Education, Projects, Contact), language switcher, theme toggle, menu button (≤ 640 px). Footer: GitHub, LinkedIn, privacy link (`/contact.html#privacy`), year.

### Component diagram
```mermaid
flowchart LR
    PAGES[HTML pages] --> CSS[style.css]
    PAGES --> TR[translations.js]
    PAGES --> I18N[i18n.js]
    PAGES --> MAIN[main.js]
    PAGES --> TH[theme.js]
    TH --> LS
    PAGES --> GF[(Google Fonts)]
    I18N --> TR
    I18N --> LS[(localStorage)]
    MAIN --> LS
    MAIN --> MAIL[(mailto)]
    HT[.htaccess] -. serves .-> PAGES
```

## B2. Wireframes
**Home, desktop**
```
+-------------------------------------------------------------------------+
| [YK] Yerassyl Kadyrzhan   Home Education Projects Contact  ҚАЗ|РУС|ENG ☾ |
+-------------------------------------------------------------------------+
|  Hi, I'm Yerassyl                                     ( YK )            |
|  YERASSYL KADYRZHAN                                                     |
|  3rd-year Information Systems student at KBTU                           |
|  [ View projects ]  ( Contact me )                                      |
|                                                                         |
|  About me ..............................................                |
|  Beyond study:  [Hobby]   [Achievement]   [Extracurricular]             |
+-------------------------------------------------------------------------+
| GitHub · LinkedIn · Privacy                                     © 2026  |
+-------------------------------------------------------------------------+
```
**Home, mobile**
```
+----------------------------+
| [YK]  ҚАЗ|РУС|ENG  ☾  [≡]  |
+----------------------------+
|          ( YK )            |
| Hi, I'm Yerassyl           |
| YERASSYL KADYRZHAN         |
| 3rd-year IS student, KBTU  |
| [   View projects   ]      |
| (    Contact me     )      |
| About me ...               |
| [Hobby]                    |
| [Achievement]              |
| [Extracurricular]          |
+----------------------------+
```
**Contact, mobile**
```
+----------------------------+
| [YK]  ҚАЗ|РУС|ENG  ☾  [≡]  |
+----------------------------+
| Contact                    |
| ✉ email  · GitHub · LinkedIn|
| Your name  [____________]  |
| ! Please enter your name.  |
| Subject    [____________]  |
| Message    [____________]  |
| [  Open in mail app  ]     |
| Privacy: no cookies ...    |
+----------------------------+
```

## B3. Language switching
1. Each text element has `data-i18n="key"`; attributes use `data-i18n-attr="aria-label:key"`. The English text stays in the HTML as a fallback without JavaScript.
2. `translations.js` holds `{ kk, ru, en }` with the same keys (the values come from CONTENT.md).
3. On load, `i18n.js` picks the language: the `?lang=` parameter, then `localStorage.lang`, then the browser language, then `kk`. Only `kk`, `ru` and `en` are accepted.
4. It sets all texts, `<html lang>`, `document.title` and the meta description; marks the active button with `aria-pressed`; saves the choice to localStorage.
5. A click on ҚАЗ / РУС / ENG repeats step 4 without a reload and fires a `languagechange` event, so the form can re-translate its error messages.

```mermaid
sequenceDiagram
    actor V as Visitor
    participant B as Page
    participant I as i18n.js
    participant T as translations.js
    participant S as localStorage
    V->>B: open page
    B->>I: page loaded
    I->>S: read saved language
    S-->>I: ru or nothing
    I->>T: get texts for language
    T-->>I: texts
    I->>B: replace texts, title, html lang
    V->>B: click ҚАЗ
    B->>I: setLanguage kk
    I->>T: get kk texts
    I->>B: replace texts, no reload
    I->>S: save kk
    I->>B: fire languagechange
```

## B4. Theme and storage
- Light and dark themes are built from CSS variables. On the first visit the theme follows the system setting; the toggle switches it and saves `theme` to localStorage. `js/theme.js`, loaded in `<head>` without `defer`, applies it before the page paints, so there is no flash.
- Colours, Material Design 3 style:

| Token | Light | Dark |
|---|---|---|
| primary | #1F5FA8 | #A9C7FF |
| on-primary | #FFFFFF | #003063 |
| primary-container | #D6E3FF | #00468C |
| surface | #F9F9FF | #111318 |
| surface-container | #EDEEF6 | #1D2024 |
| on-surface | #191C21 | #E1E2E9 |
| on-surface-variant | #43474F | #C3C6CF |
| outline | #73777F | #8D9199 |
| error | #BA1A1A | #FFB4AB |

  All text/background pairs meet 4.5:1 (for example on-surface/surface: 16.3 light, 14.4 dark; on-primary/primary: 6.4 light, 7.7 dark).
- **Storage:** localStorage keeps only `lang` and `theme`. There are no cookies, no database and no analytics. If storage is blocked, the site uses the defaults.

## B5. Design decisions
**ADR-1: texts in a JavaScript dictionary instead of three copies of every page.**
One HTML file per page plus `translations.js`. Pro: one set of markup; the switch is instant; all translations sit in one place. Contra: without JavaScript only English is shown. Rejected alternatives: separate `/kk/ /ru/ /en/` copies (three times the HTML, which drifts apart) and PHP i18n (needs server code).

**ADR-2: hand-written Material 3 CSS instead of a framework.**
Pro: no dependency, small size, full control over contrast and the dark theme, every line can be explained. Contra: more CSS to write; not pixel-identical to Google's components. Rejected alternatives: Materialize (old Material version, heavy) and Material Web Components (needs a bundler).

**ADR-3: the contact form builds a `mailto:` link instead of sending mail.**
Pro: no backend; nobody else sees the messages; nothing is stored; it works on InfinityFree, which blocks PHP mail(). Contra: the visitor needs a mail app, so the plain address is always shown too.

## B6. Reused components and licences
| Component | Licence |
|---|---|
| Roboto font (Google Fonts) | SIL Open Font License 1.1 |
| Material Symbols icons (inline SVG) | Apache License 2.0 |

No other third-party code or images.
