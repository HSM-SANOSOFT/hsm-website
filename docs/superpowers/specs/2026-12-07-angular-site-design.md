# Angular site rebuild — proposed design

## Intent

Replace the Nuxt presentation of hospitalsantamaria.com.ec with a separately deployed Angular 22.1 application so the public can use the same informational paths and content without depending on WordPress, a database or SanoSoft v1. Retain the established appearance, not the Elementor implementation. The 13 live priority captures at 375/768/1440 are the visual reference; the Nuxt version is a content and URL reference, not a visual success baseline.

## Goals and acceptance

- Serve and prerender the existing 50 page/post routes and 32 doctor profiles from `content/`, including the three exact opaque `hospitalsm.org` iframe URLs. Preserve each published title, available meta description, canonical path, images and alt text. A missing published description is not fabricated.
- Keep a pure TypeScript domain and application layer; inject ports at the Angular infrastructure boundary. Angular feature routes orchestrate use cases and pass view models to presentation-only UI components.
- Implement a shared header/footer, hero, sections, cards, service and doctor cards, CDK accordion, CTA, doctor search and client-only BMI calculator. Keep original brand colors, type and media using CSS variables derived from `docs/inventory/tokens.json`, without Elementor class names, DOM or CSS.
- Validate environment at startup with Zod 4.6.7; use the requested pinned Angular/CDK/Material, TS, Vitest and Playwright versions and pnpm. Produce a Node SSR server with all known routes prerendered and unknown routes returning 404.
- Verify 200 responses, titles and metadata for all routes; run domain/use-case/adapter unit tests, lint, typecheck, and all-route e2e; build and smoke-test the image at `/` and `/contactanos/`. Measure all 39 priority captures against live PNGs with the contact fields masked, report content and visual discrepancies, and do not claim ≤10% until actually measured.

## Constraints and anti-goals

No production Bluehost writes; no patient/contact data logged, stored or forwarded. Contact submission remains an unavailable stub with an explicit non-submitting UX. No deployment, DNS changes, shared library extraction, hsm-app-v1 changes, Material theme, Elementor reproduction, or inspection of patient iframe contents. Preserve existing inventory, raw snapshots outside Git, media, parity history and the requested comparison scripts. Limit work on each page to two focused visual correction attempts before recording a discrepancy and moving on.

## Approaches

1. **Port the legacy DOM/CSS into Angular**: fastest apparent visual carryover, but explicitly disallowed and perpetuates fragile markup; rejected.
2. **Build one custom component per URL**: allows individual matching but duplicates 82 routes and blocks reusable composition; rejected.
3. **Recommended: typed content adapter and compositional Angular components**: maintain route-specific data in JSON, model reusable page structures and targeted page variants, then compare to the live captures. More initial implementation work; best fit for the clean-core and visual goals. This is the approach proposed for approval.

## Implementation boundaries

- First commit changes only `AGENTS.md` to Angular-specific rules. Later commits at the requested skeleton, components, all-routes, parity, and Docker milestones are pushed to `rebuild/angular`, never to main. The design and plan are committed after the first commit.
- `src/app/domain`: page, doctor and contact data plus path and input validation, with no Angular imports. `src/app/application`: lookup/list/submit use cases and content/contact ports, depending on domain alone. `src/app/infrastructure`: static JSON adapter, contact stub and Angular `InjectionToken` providers. `src/app/features`: routing, metadata and composition. `src/app/ui`: input/output-only presentational components, with no application or data access imports; CDK accordion is the only interaction primitive.
- Angular CLI `@angular/ssr` provides the server entry. Known paths are enumerated from local content at build time for prerendering (including nested doctor URLs); the Node server handles prerendered pages and 404s. Static assets remain under `public/`. No proxy in the container.
- Dev server is Paseo's `web` service on port 4200 with a restricted development-only allowed host suffix. README gives the commands and both local/proxy URLs. E2e and screenshot verification use project test scripts/curl, not a separate browser opened for Raul.
- Each parity report names the baseline, normalized pixel-difference method, masks, viewport, heading/text/link/image checks, measured result, attempts and remaining discrepancy. Existing reports are updated rather than discarded. Unmet thresholds remain visible as pending work, not presented as passed.

## Builder decisions left open

Implementation details of Angular route mapping, exact CSS spacing and locally generated prerender manifests can be resolved against current framework docs and the captures. If any page remains above the ≤10% threshold after two focused attempts, stop tuning that page, document the measurement, and report it for review as requested.
