# Angular Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Nuxt with an independently containerized Angular SSR/prerender website preserving 82 live URLs, content and identity.

**Architecture:** Keep `content/` JSON and `public/` assets; pure domain and application ports/use cases, Angular adapter providers, feature route orchestrators and input-only UI components. Enumerate the 82 paths at build time and prerender them with Angular SSR; retain Node SSR for serving and 404s.

**Tech Stack:** Angular CLI/core/router/ssr 22.1.0, CDK/Material 22.1.8, TypeScript 6.0.3, Vitest 4.0.8, Playwright 1.58.2, Zod 4.6.7, pnpm.

**Spec:** `docs/superpowers/specs/2026-12-07-angular-site-design.md`

## Global Constraints

- Bluehost read-only; no patient data persistence or transmission; keep exact three `hospitalsm.org` iframe URLs opaque.
- No Elementor markup/classes/styles, no Material theme, no Nuxt in new source. Preserve URLs, titles, metadata, alt text and existing media.
- Do not alter `hsm-app-v1`, DNS, deployment or shared libraries. Work only in `rebuild/angular`; push each milestone, never main.
- Two focused attempts maximum on a priority page before reporting a missed ≤10% visual threshold.

## Review Focus

1. Nested doctor URLs and root slash normalize without losing routes: test unknown and known routes.
2. Doctor profile data missing details does not invent text: test empty fields.
3. Non-empty contact input is never logged or transmitted: test stub status and no backend integration.
4. Three external iframe URLs match captures exactly: test rendered iframe `src` values without entering frames.
5. Titles without published description remain unmodified: test head tags on routes with and without descriptions.

---

### Task 1: Rules, design and execution plan

**Files:** Modify `AGENTS.md`; create spec and this plan. The rules-only commit must be the first commit.

**Interfaces:** Rules bind all subsequent tasks; design and plan specify content and boundaries.

- [x] **Step 1:** Replace Nuxt paths/rules in `AGENTS.md` and commit it alone (`bfb03dc`).
- [ ] **Step 2:** Commit the approved design and this plan, then push branch `rebuild/angular`.

### Task 2: Testable Angular skeleton and Paseo preview

**Files:** Create `angular.json`, `package.json`, `tsconfig*.json`, `src/main.ts`, `src/main.server.ts`, `src/server.ts`, `src/index.html`, `src/app/app*.ts`, `src/styles.css`; modify `paseo.json` and lockfile. Remove Nuxt config/runtime after Angular starts.

**Interfaces:** `App` bootstraps with `appConfig`; server config uses `provideServerRendering(withRoutes(serverRoutes))`. `serverRoutes` prerenders `/` first, then all content paths in Task 4. Serve on port 4200 with dev-only `allowedHosts` for `.agents-paseo.internal.rsantamaria.xyz`.

- [ ] **Step 1:** Write an e2e smoke assertion that `/` returns 200 and contains a title.
- [ ] **Step 2:** Run e2e against a dev server; expect a failing smoke test before skeleton exists.
- [ ] **Step 3:** Scaffold pinned Angular CLI SSR app, root component and Zod startup validation; wire minimal home page.
- [ ] **Step 4:** Run `pnpm install`, `pnpm ng build`, `pnpm ng serve --host 0.0.0.0 --port 4200`, and `curl -I http://localhost:4200/`; expect 200.
- [ ] **Step 5:** Immediately set `paseo.json` web service to Angular on port 4200, start it from Paseo, record localhost and PROXY URL, commit skeleton and push.

### Task 3: Pure core and local adapters

**Files:** Create `src/app/domain/{page,doctor,contact-request}.ts`, `src/app/application/{ports,get-public-content,submit-contact-request}.ts`, `src/app/infrastructure/{tokens,providers}.ts`, `src/app/infrastructure/adapters/{json-content-repository,stub-contact-submission}.ts`; test alongside each module.

**Interfaces:** `ContentRepositoryPort.getPage(path): Promise<Page|null>`, `getDoctor(path): Promise<Doctor|null>`, `listDoctors(): Promise<Doctor[]>`, `listSpecialties(): Promise<Specialty[]>`; `ContactSubmissionPort.submit(request): Promise<{status:'unavailable'}>`. Feature components inject tokens and call use cases only.

- [ ] **Step 1:** Add failing Vitest tests for root/nested paths, doctor with missing details and unavailable submission.
- [ ] **Step 2:** Run focused tests, confirm they fail.
- [ ] **Step 3:** Implement pure types/use cases and JSON adapters, ignoring `legacy`/`styles`; inject ports via Angular tokens.
- [ ] **Step 4:** Run focused unit tests, lint and typecheck, fix until green; commit/push with component milestone.

### Task 4: Reusable UI and every route

**Files:** Create `src/app/ui/` components for header/footer/hero/section/card/service-card/doctor-card/accordion/CTA/doctor-search/BMI, `src/app/features/` route orchestrators, `src/app/app.routes.ts`, `src/app/app.routes.server.ts`, `src/styles.css` (tokens derived from `docs/inventory/tokens.json`), `tests/routes.spec.ts`.

**Interfaces:** UI takes `input()` values of pure data and emits events only; features depend on use cases and Angular `Title`/`Meta`; build route manifest from JSON content paths; server prerenders all 82.

- [ ] **Step 1:** Write failing tests for all 82 responses, titles/descriptions, doctor images/links, and iframe URLs.
- [ ] **Step 2:** Run tests to confirm failure.
- [ ] **Step 3:** Implement shared UI and feature templates; keep unknown URL 404. Commit/push components then all-routes milestones separately.
- [ ] **Step 4:** Run `pnpm build`, `pnpm test`, `pnpm test:e2e`, lint/typecheck; inspect rendered HTML and 200/404 outcomes.

### Task 5: Priority visual parity

**Files:** Update `scripts/compare-priority.mjs` and `scripts/measure-priority.mjs` only as needed for Angular port/masking; update `docs/parity/` reports and 39 captures, keeping history; CSS and UI components.

**Interfaces:** Compare live captures `/root/import/screens-live` to local port 4200 using normalized pixels, contact field masks and heading/text/image/link checks. Avoid iframe navigation.

- [ ] **Step 1:** Run measurement for 13 routes × 3 viewports; record initial percentages and missing content.
- [ ] **Step 2:** Correct shared layout and page-specific visual discrepancies, no more than two focused passes per page.
- [ ] **Step 3:** Rerun measurement, record each result and unachieved target in `docs/parity/`; publish report deliverables, commit/push parity milestone.

### Task 6: Container and final verification

**Files:** Create `Dockerfile`, `.dockerignore`; update `README.md`, `paseo.json` if necessary. Remove only known Nuxt-owned config/runtime/source files after replacement; leave inventory, media and parity evidence intact.

**Interfaces:** Node SSR binary serves prerendered pages, GET `/` and `/contactanos/` return 200; contact submission cannot store or log personal data.

- [ ] **Step 1:** Write failing smoke assertions for container endpoints and unavailable contact behavior.
- [ ] **Step 2:** Implement multi-stage pnpm Docker image, document Angular commands and architecture.
- [ ] **Step 3:** Run lint, typecheck, Vitest, Playwright, production build and Docker build/run/curl. Check no Elementor classes or legacy CSS in `src/`.
- [ ] **Step 4:** Commit/push Docker milestone, clean only own generated test artifacts/worktrees, and report measured outcomes honestly.
