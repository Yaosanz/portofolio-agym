# Personal SEO & Personal Brand — Implementation Tracker

Last updated: 2026-08-14

Primary entity: **Sandy Budi Wirawan — Software Developer**
Canonical domain: **https://sandybudiwirawan.tech**

## Phase 1 — Identity

- [x] Use the full name `Sandy Budi Wirawan` in the homepage title and H1.
- [x] Use `Software Developer` as the primary professional title.
- [x] Position backend, fullstack, cloud, enterprise systems, and DevOps as supporting areas.
- [x] Rewrite the homepage introduction with Pakuan University and supported experience.
- [x] Rewrite About with professional summary, education, skills, certifications, and leadership.
- [x] Use `GPA 3.61 / 4.00` consistently.
- [x] Correct GitHub URL to `https://github.com/Yaosanz`.
- [x] Keep LinkedIn identity link consistent.

## Phase 2 — Technical SEO

- [x] Set the non-www canonical domain.
- [x] Add permanent redirects for `www` and the primary Vercel app hostname.
- [x] Add route-specific titles and descriptions.
- [x] Add canonical metadata to all indexable routes.
- [x] Add Open Graph and Twitter metadata.
- [x] Add `Person` and `WebSite` JSON-LD to the homepage.
- [x] Add `ProfilePage` with a `Person` main entity to About.
- [x] Add `CollectionPage`/`ItemList` structured data to Experience and Work.
- [x] Add `CreativeWork` structured data to project pages.
- [x] Add a web manifest.
- [x] Generate sitemap entries only for active, meaningful routes.
- [x] Generate production robots directives and sitemap reference.
- [x] Automatically apply `noindex` to Vercel preview deployments.
- [x] Keep inactive generic blog pages out of the sitemap and mark them `noindex`.
- [x] Support Google verification through `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.

## Phase 3 — Portfolio content

- [x] Create `/experience`.
- [x] Add Telkom Corporate University Center experience.
- [x] Add Solvera/Odoo experience.
- [x] Add PT Surya Cipta Estetika Mandiri experience.
- [x] Add Bangkit Academy experience.
- [x] Add Digital Talent Scholarship/Kominfo experience.
- [x] Add leadership experience below technical experience.
- [x] Create category-based technical skills.
- [x] Add education and certification sections.
- [x] Publish supplied certificates with safe filenames and direct credential links.

## Phase 4 — Project case studies

- [x] `/work/mydigilearn-scheduler`
- [x] `/work/mydigilearn-lrs`
- [x] `/work/telkom-ga-reporting-tools`
- [x] `/work/sewain`
- [x] `/work/erp-system`
- [x] `/work/morningstar-library`
- [x] `/work/student-data-collection`
- [x] State LRS scope/status without unsupported completion claims.
- [x] Connect experience pages to related project pages.
- [x] Use descriptive WebP filenames and meaningful alt text.

## Phase 5 — UI, UX, and imagery

- [x] Replace the old avatar with the supplied professional portrait.
- [x] Create an identity-preserving, web-ready profile variant.
- [x] Compress the profile portrait to WebP (13 KB).
- [x] Add and crop the supplied Telkom Corporate University photo for Experience.
- [x] Compress the Telkom image to a 960×720 WebP.
- [x] Build a minimal, modern hero with clear calls to action.
- [x] Add responsive statistic, capability, skill, certificate, and experience cards.
- [x] Keep animations limited to lightweight micro-interactions.
- [x] Respect `prefers-reduced-motion`.
- [x] Validate desktop and mobile screenshots for Home, About, and Experience.

## Phase 6 — Performance and quality

- [x] Preserve static generation for all content routes except the edge OG route.
- [x] Keep homepage initial JavaScript near 102 KB.
- [x] Use static optimized WebP assets for above-the-fold profile photography.
- [x] Avoid carousel JavaScript for single-image project cards.
- [x] Pass ESLint with zero warnings/errors.
- [x] Pass TypeScript `--noEmit`.
- [x] Pass production build (23 static/generated pages).
- [x] Pass `git diff --check`.
- [x] Validate all 12 indexable URLs return HTTP 200.
- [x] Validate one H1, canonical URL, and parseable JSON-LD per indexable content page.
- [x] Validate `/robots.txt` and all sitemap URLs.
- [x] Lighthouse mobile homepage: Performance 98, Accessibility 100, Best Practices 100, SEO 100.
- [x] Homepage FCP 0.93 s, LCP 2.46 s, CLS 0, TBT 13.5 ms.

## Phase 7 — External identity and indexing

- [x] Validate the connected GitHub account name as `Sandy Budi Wirawan`.
- [x] Replace the generic repository README with portfolio identity, domain, and featured work.
- [ ] Update GitHub bio, website field, and pinned repositories (connector does not expose profile mutation).
- [ ] Update LinkedIn headline, Contact Info, and Featured section (no LinkedIn connector is available).
- [ ] Add the Search Console Domain Property and DNS verification record (requires domain/Search Console ownership access).
- [ ] Submit the sitemap and request indexing after production deployment.
- [ ] Monitor impressions and ranking for the personal-name query over time.

## Definition of done

Website implementation is complete when code checks, production build, HTML/SEO validation, and mobile performance targets pass. External account changes, DNS verification, indexing, and search-ranking outcomes remain operational follow-up because they require account ownership or time after deployment.
