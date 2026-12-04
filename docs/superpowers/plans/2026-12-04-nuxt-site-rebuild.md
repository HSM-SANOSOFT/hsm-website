# Nuxt Site Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Preserve the 50 public pages/posts and 32 doctor profiles as a faithful Nuxt site with safe contact stub and one-container Nitro runtime.

**Architecture:** Pure TypeScript domain and application use cases depend on content and submission ports. Nuxt Content adapter loads offline structured content, and Nuxt route components and server handler call use cases. Shared templates render captured content without Elementor markup.

**Tech Stack:** Nuxt 3, Vue 3, TypeScript, Nuxt Content, Vitest, Playwright, Docker, pnpm.

**Spec:** `docs/superpowers/specs/2026-12-04-nuxt-site-rebuild-design.md`

## Global Constraints

- Bluehost is read-only; local import data stays outside git except selected public page assets.
- No database, external API calls, patient form submissions, or personal-data logging/storage.
- Keep original 50+32 URLs, exact existing patient iframe destinations, and no redesign.
- Push milestones to `rebuild/nuxt-site`; open PR to main, never merge or force push.

## Review Focus

- Unknown routes return 404 rather than a content fallback (route smoke test).
- Rich HTML from captured WordPress does not reintroduce unsafe scripts or form destinations (content extraction test).
- Missing portrait/asset path does not break profile or add external image request (media reference test).
- Contact input with invalid/missing consent is rejected without forwarding (unit and handler test).
- At mobile/tablet widths, five documented source overflow cases fit viewport (responsive e2e test).

---

### Task 1: Scaffold and ports

**Files:** Create `package.json`, `nuxt.config.ts`, `paseo.json`, `AGENTS.md`, `domain/*.ts`, `application/*.ts`, `infrastructure/adapters/*.ts`, `tests/unit/*.test.ts`.

**Interfaces:** `ContentRepositoryPort.getPage(path:string):Promise<Page|null>`, `getDoctor(path:string):Promise<Doctor|null>`, `listDoctors():Promise<Doctor[]>`, `listSpecialties():Promise<Specialty[]>`; `ContactSubmissionPort.submit(request:ContactRequest):Promise<{status:'unavailable'}>`; `SubmitContactRequest.execute(input:unknown)` validates and invokes port.

- [ ] Write domain/application failing tests for route normalization, valid/invalid contact data, and no-persistence stub.
- [ ] Run unit tests; confirm failures before implementation.
- [ ] Scaffold Nuxt and implement pure models, ports, use cases and stub with minimum code.
- [ ] Run unit tests, typecheck; commit design + scaffold and push branch.

### Task 2: Offline content and assets

**Files:** Create `scripts/extract-content.*`, `content/pages/*`, `content/doctors/*`, `content/specialties.*`, `public/media/*`, `tests/content.test.*`.

**Interfaces:** JSON content has `path`, `title`, `description`, `sections`, `images`, `links`, and doctor-specific `specialties`, `portrait`, `details`; repository maps JSON to domain models.

- [ ] Test that all inventory paths and referenced local images map to extracted records; block script/form/external WordPress endpoints.
- [ ] Extract structured text/link/image content from the local capture; copy only used uploads plus portraits, optimize where possible.
- [ ] Verify tests and 50+32 count; commit and push after each page-family batch.

### Task 3: Shared page templates and SEO

**Files:** Create `app.vue`, `pages/[[...slug]].vue`, `components/*`, `assets/css/*`, `server/routes/{sitemap.xml,robots.txt}.*`, `tests/e2e/routes.spec.*`.

**Interfaces:** Route component calls page/doctor use case; canonical and title/description from content; doctor directory lists 32 and all specialty filters.

- [ ] Write failing route tests for 50+32 paths, SEO, directory behavior and five overflow cases.
- [ ] Build shared layout, content widgets, directory and article/profile templates; retain three patient iframe URLs.
- [ ] Run dev-server smoke and responsive checks; fix discrepancies; commit/push page-family batches.

### Task 4: Safe contact form

**Files:** Create `components/ContactForm.vue`, `server/api/contact.post.ts`, `tests/contact*.test.*`.

**Interfaces:** Handler invokes `SubmitContactRequest.execute` through `StubContactSubmission`; valid returns unavailable, invalid returns validation error with no input echo.

- [ ] Write failing client/server tests for required fields, consent and no logging/storage of personal data.
- [ ] Implement form from `docs/inventory/forms.md`, both validation layers and stub endpoint.
- [ ] Verify with tests and local curl (synthetic data only); commit and push.

### Task 5: Parity, container and delivery

**Files:** Create `docs/parity/*.md`, screenshots where appropriate, `Dockerfile`, `.dockerignore`; update `README.md`.

- [ ] Generate per-route content checklists and capture 375/768/1440 Nuxt screenshots; compare with offline screenshots and record differences and open items.
- [ ] Run unit, lint, typecheck, Playwright route/overflow tests; fix all actionable failures.
- [ ] Build and run container and curl representative routes; record actual evidence.
- [ ] Commit/push final batch, open PR, save non-sensitive findings in memory, and close progress tickets with accurate outcome.
