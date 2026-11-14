# Homepage upgrade — 2026-11-14

## Scope

Homepage composition in `index.html`, homepage-only styling in `css/home.css`, and whitespace normalization for the existing hero typing animation in `js/main.js`. No deployment. Existing unrelated workspace changes, including deleted SEO reports and temporary QA artifacts, were left intact.

## Content audit

Reviewed the public homepage, local About, Skills, Experience and Projects pages, all 12 project detail pages, project metadata (`data/projects.json`), technical article titles and content, and all pages of `assets/cv.pdf`.

- Employment dates and responsibilities use the CV and Experience page. Selected five engineering roles; omitted the product management role to prioritize backend delivery. Avoided conflicting aggregate experience counts (CV: 4+ years; existing page: 3+ years).
- Contact email remains the established website address, `hello@abubakkar.dev`. The CV uses a different personal email; neither is presented as the only contact address. Phone and professional profile URLs agree.
- Madadgaar uses the Node.js/Express/MongoDB stack documented in the CV and detail page. An inconsistent PostgreSQL tag in the broader project listing was not copied.
- Procumaterial's role and stack come from project metadata and its case study. Publicly described RFQ, supplier matching and quotation workflows are distinguished from independently tested authenticated features. Bulk Excel imports, duplicate processing, PostgreSQL search implementation and Redis caching behavior lack sufficient implementation evidence and are not claimed as shipped.
- API Test Lab's CV confirms solo product/design/engineering, concurrent testing, analytics, historical comparisons, Stripe and usage tracking. Public product documentation additionally describes uptime monitoring and shared team workspaces: https://www.apitestlab.org/features and https://www.apitestlab.org/how-it-works . These are product documentation claims, not an authenticated feature audit.
- NestJS, OpenAPI, GitHub Actions and RAG were not added as demonstrated stack experience: articles or requested examples alone do not establish personal implementation experience.
- All six featured article routes and reading times match existing files. No new article or case study routes were created.

## Homepage result

One semantic H1 inside the full-width animated terminal; two original main CTAs. Four engineering overview cards, six technology categories, six larger featured projects (API Test Lab and Procumaterial emphasized), three engineering previews, five Git-log career entries, six technical articles, and two opportunity cards. Improved contact introduction and concise terminal footer. Existing form markup and submission logic preserved. No image dependencies or animation libraries added.

## Validation

- `python .homepage-qa.py`: passed local link/asset existence, one H1, JSON-LD parsing, canonical, six projects, six articles, five roles, and exact contact-form equality with HEAD.
- `node --check` for `js/main.js`, `js/terminal.js` and `js/projects.js`: passed.
- `git diff --check`: passed.
- `python .homepage-verify.py`: headless Chromium at 1440, 768, 390 and 320 pixels; no horizontal overflow or page JavaScript errors. Normal-motion hero completion, reduced-motion rendering, form validation and mocked successful submission passed. Mobile menu expansion checked at 390 pixels. Screenshots inspected at desktop and mobile widths.
- Public link checks: ForiSay, GitHub profile, envscan-cli repository and Instagram returned 200. API Test Lab, Procumaterial, Pinstack and Madadgaar returned 403 to automated requests; LinkedIn returned 999. These responses prevent an automated reachability verdict; links were retained from verified source metadata. Search-indexed API Test Lab documentation was available.
- No package manifest, production build script, lint configuration or existing test runner exists in this static repository. HTML, CSS and JS are served directly; no compilation step applies.

## Limits

Live contact delivery was not exercised: successful responses were intercepted locally to avoid sending test messages. Authenticated product workflows and confidential infrastructure were not inspected. External analytics and fonts were blocked in deterministic browser checks, so those services and field Core Web Vitals are not verified. No deployment performed.
