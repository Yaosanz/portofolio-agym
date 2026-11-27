# Portfolio performance audit

Audit date: 2026-08-14 (Asia/Jakarta)

## Baseline

The field baseline supplied in `todo.md` was RES 26, FCP 4.09 s, LCP 10.76 s,
INP 344 ms, CLS 1.0, and TTFB 1.1 s. The first local production build also
failed because `next/font/google` required network access for Inter and Source
Code Pro.

## Final Lighthouse results

Tests used a clean Microsoft Edge headless profile against `next start`, with
Lighthouse's default mobile throttling and the desktop preset.

| Route | Mobile score | FCP | LCP | CLS | TBT | Local TTFB | Desktop score |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 99 | 0.92 s | 1.98 s | 0 | 13 ms | 150 ms | 100 |
| `/work` | 98 | 0.92 s | 2.38 s | 0 | 23 ms | 6 ms | 100 |
| `/about` | 98 | 1.06 s | 2.36 s | 0 | 12 ms | 10 ms | 100 |
| `/gallery` | 99 | 0.92 s | 2.00 s | 0 | 12 ms | 204 ms | 100 |

LCP elements:

- `/`: introductory subline on mobile; first project image on desktop.
- `/work`: first project image.
- `/about`: introduction copy.
- `/gallery`: first gallery thumbnail.

No failed requests or measurable layout shifts were reported in the final
mobile or desktop runs. INP is a field metric and is not produced by this lab
run; TBT remained 12–23 ms on mobile as the available responsiveness proxy.

## Personal-brand and SEO redesign revalidation

The 2026-08-14 personal-brand update added a responsive portrait, Experience
route, seven project case studies, route-specific structured data, and richer
homepage content. The final production bundle remained smaller than the first
performance pass:

| Route | First Load JS | Mobile performance | Mobile SEO | FCP | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 102 KB | 98 (best isolated run) | 100 | 0.93 s | 2.46 s | 0 | 14 ms |
| `/experience` | 99.7 KB | 98 | 100 | 1.06 s | 2.34 s | 0 | 22 ms |
| `/work` | 101 KB | 97 | 100 | 0.91 s | 2.64 s | 0 | 10 ms |

Repeated local Lighthouse runs varied because Edge cleanup on Windows returned
`EPERM`; the homepage score ranged from 93–98. All recorded runs retained zero
layout shift, low blocking time, SEO 100, and performance above 90 except one
transient Work run at 89 while several headless audits ran consecutively.

The Telkom Experience image was cropped to 960×720 and compressed from 4.65 MB
to 64 KB. Featured project covers were normalized to 1200×675 and 19–48 KB.
The generated profile portrait is 13 KB. All are static WebP assets, avoiding
runtime image-optimizer latency for the above-the-fold portraits.

## Network and bundle evidence

Mobile transfer totals were 205 KB (`/`), 254 KB (`/work`), 251 KB (`/about`),
and 315 KB (`/gallery`) before navigation-prefetch was disabled. A final `/`
run after that change transferred 170 KB. Runtime font transfer fell from
64 KB to 0 KB. The gallery's initial image transfer was 138 KB and only eight
thumbnails are rendered initially.

Production First Load JS after the final build:

| Route | First Load JS |
| --- | ---: |
| `/` | 106 KB |
| `/work` | 105 KB |
| `/about` | 105 KB |
| `/gallery` | 97.2 KB |
| Shared App Router runtime | 87.2 KB |

Before direct client imports replaced the component barrel, the main routes
were approximately 143–148 KB. The reproducible analyzer command is
`npm run analyze`; reports are generated under `.next/analyze/`.

## Verification commands

```text
npm run lint
npx tsc --noEmit
npm run build
npm run analyze
npm audit --omit=dev
```

Lint, typecheck, build, and bundle analysis pass. `npm audit --omit=dev` still
reports advisories in the legacy Next.js 14 dependency tree; resolving the
critical Next.js advisory requires a separate breaking framework upgrade to
Next.js 16. Deployment and Vercel Speed Insights field validation remain
external follow-up steps.
