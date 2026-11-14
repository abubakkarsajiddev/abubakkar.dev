# Confirmed SEO inventory — 2026-11-14

Inspected all root HTML, all 23 article files, shared CSS/JS, existing validation scripts, robots, sitemap, manifest, project cards and live homepage before editing. Git was clean. No AGENTS.md, package.json, framework, routing middleware, CI or hosting configuration exists in this checkout. This is a directly served static site, not Next.js.

## P0

- Homepage terminal starts empty in HTML; primary introduction and CV/social actions depend on a long JavaScript typing sequence. The existing single H1 is visually hidden and describes a full-stack developer rather than the requested backend positioning.
- Homepage LinkedIn label differs from the actual destination. Person/WebSite JSON-LD repeats search phrases as alternate names and unverified aggregate project counts across multiple pages.
- Non-home page content starts at opacity zero until JavaScript runs. Content should remain readable without JavaScript.
- MCP article presents legacy HTTP+SSE as the remote transport and its POST example does not authenticate ownership of a session. Current protocol specifies Streamable HTTP and Origin validation.

## P1

- Referenced /assets/apple-touch-icon.png is absent, including in the manifest. Duplicate rel attributes appear in project links.
- Sitemap is hand-maintained with dates unsupported by a documented change source. No repeatable site-wide completeness/link/metadata check exists; existing checks target six pages or only JSON parsing.
- Blog listing has all 23 articles, but no topic filter or visible publication dates. Several reading times are hard-coded. Article layouts vary; long articles lack consistent contents navigation and code-copy controls.
- FastAPI comparison has no runnable equivalent route examples. NestJS and tenancy guides need concrete tests/SQL boundaries. Several older articles are short introductions and omit practical failure handling.
- Missing distinct load-testing and FastAPI VPS tutorials. Three-way comparison overlaps the existing FastAPI comparison; subscription billing fits the existing credit-billing guide and should be expanded there.
- Projects describe functionality but provide little role/architecture context. Detailed private architecture and measured outcomes cannot be independently established from this checkout.

## Verification boundaries

- Existing article URLs, unique local hiring content, analytics, contact form and interactive terminal will be preserved.
- Canonical host is consistently https://www.abubakkar.dev. Host/protocol redirect enforcement belongs to hosting; no hosting provider configuration exists locally. Do not invent one.
- Live homepage retrieval succeeded. Live robots/sitemap retrieval initially failed in the web tool; this does not establish an HTTP error at the origin. Direct HTTP inspection is pending.
- No field Core Web Vitals or current Search Console access is available. Historical export totals are not a 28-day baseline. No rankings, performance scores or business outcomes will be inferred.
