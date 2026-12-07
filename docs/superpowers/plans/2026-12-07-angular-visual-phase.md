# Angular Visual Phase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild 13 priority layouts using measured reference geometry, target ≤10% pixel difference while improvements remain ≥3 points per pass.

**Architecture:** Read-only Playwright extraction from Nuxt at port 3000 produces numeric JSON per viewport, without copying source markup into Angular. CSS tokens and reusable Angular UI variants implement those numbers, feature components select templates from existing content JSON, and measurements compare against `/root/import/screens-live`.

**Tech Stack:** Angular 22.1.0, CDK 22.1.8, Playwright 1.58.2, sharp/pixelmatch, TypeScript 6.0.3.

**Spec:** `docs/superpowers/specs/2026-12-07-angular-site-design.md` (Visual phase correction).

## Global Constraints

- `/root/hsm-website` and reference `http://127.0.0.1:3000` are read-only; never stop them. Do not enter patient iframes or write to Bluehost.
- Preserve `web` Paseo service on port 4200, original 82 URLs/title/meta and existing content/media. No Elementor selectors/DOM/CSS in `src/`.
- Retain original snapshots outside Git. Contact mask uses actual source and target form coordinates. Commit and push each milestone to `rebuild/angular`.

## Review Focus

1. Extraction must not navigate iframe URLs or access patient information: block subframe navigation and verify only parent layout.
2. Section measurements must preserve viewport geometry (including horizontally overflowing source) without normalizing away differences.
3. Contact comparison must mask real form bounds and leave other content measurable; test mask coordinates with a synthetic image.
4. All-route SEO checks must assert exact inventoried title and description (including absence), not just the existence of `<title>`.
5. Mixed doctor profile fields with empty content should remain empty rather than invent values.

---

### Task 1: Extract measurable reference and establish baseline

**Files:** Create `scripts/extract-layout-spec.mjs`, `docs/parity/layout-spec/<slug>.json`, `tests/unit/layout-spec.test.ts`; update `docs/parity/priority-measurements.json` only after capture.

**Interfaces:** `captureLayout(page): {header, footer, sections, formBounds}` JSON: numeric boxes plus computed backgrounds, flex/grid, padding/gaps, typography, image/card sizes. Each slug has keys `375`, `768`, `1440`.

- [ ] Write a failing test asserting 13×3 specs contain finite section geometry and header/footer element metrics and no patient iframe inspection; run it RED.
- [ ] Capture 13 routes at 375/768/1440 with blocked subframe navigation; save JSON to `docs/parity/layout-spec/`. Run test GREEN; publish extracted report; commit and push.

### Task 2: Shared tokens, header and footer

**Files:** Modify `src/styles.css`, `src/app/ui/{site-header,site-footer}.ts` and metadata-driven layout helpers; add `tests/e2e/visual-structure.spec.ts`.

**Interfaces:** Tokens for measured typography, colors, spacing, radii, shadows, widths, breakpoints; header/footer shared across all routes.

- [ ] Write failing viewport assertions for header/footer geometry at 375/768/1440 and self-hosted fonts; run RED.
- [ ] Implement measured navigation/footer variants and tokens; run tests GREEN and capture/measure 13 routes. Commit and push header/footer and parity remeasure separately.

### Task 3: Doctor profile and patient portal templates

**Files:** Create `src/app/ui/{doctor-profile,patient-portal}.ts`, update `src/app/features/published-page.ts`, related styles and tests.

**Interfaces:** `DoctorProfile` receives `Doctor`; `PatientPortal` receives exact trusted iframe URL and measured frame geometry. No patient iframe navigation.

- [ ] Write failing doctor and portal layout tests plus 32-profile content checks; run RED.
- [ ] Build profile and portal variants using measured geometry, verify tests and remeasure. Commit and push after each template and each parity remeasure.

### Task 4: Home and remaining page section variants

**Files:** Create/edit `src/app/ui/` hero-image/overlay, two-column text+image, icon/card-grid, full-width-band variants; compose in `src/app/features/`, update styles/tests.

**Interfaces:** Page-specific feature composition driven by `content/` data, presentation-only components with data inputs.

- [ ] Write failing home and services/patient-guide section layout tests; run RED.
- [ ] Implement section variants and home composition, then remaining priority pages. Per route, remeasure after each pass, repeat if mean improves ≥3 points, otherwise document plateau. Commit/push each template and remeasure.

### Task 5: Accurate contact mask, 82-route SEO, final verification

**Files:** Modify `scripts/measure-priority.mjs`, `scripts/compare-priority.mjs`, `tests/e2e/angular-routes.spec.ts`, contact UI/tests and `docs/parity/` reports.

**Interfaces:** Mask only source/target form bounding rectangles from local reference DOM/captures; report raw and masked scores. Assert all 82 titles, exact existing descriptions (including absence), canonical, status.

- [ ] Write failing synthetic image mask test and all-route metadata test; run RED.
- [ ] Implement real form-bound masking and SEO corrections, run GREEN. Capture/measure all 39 screenshots and note any plateaus. Run lint/typecheck/unit/e2e/build and Docker smoke; commit/push each parity measurement and final changes.
