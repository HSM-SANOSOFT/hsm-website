# Angular Visual Polish Implementation Plan

> **For agentic workers:** Execute task-by-task in this worktree; write observable regression tests before each change and verify them red then green.

**Goal:** Match the live Hospital Santamaria visual composition at 375, 768 and 1440px across the ten priority pages, without losing route or portal parity.

**Architecture:** Preserve the existing presentation-only Angular UI and static content. Prefer shared component and token corrections; use measured local captures and computed layout specifications as visual authority. Avoid Elementor DOM/CSS and artificial section height limits.

**Tech Stack:** Angular 22, CSS, Playwright, Vitest, pnpm.

**Spec:** User-approved job prompt and `docs/parity/defects/`.

## Global Constraints

- No contact submission, portal content inspection, Bluehost writes, infrastructure changes or content/SEO/URL changes.
- Record intentional visual departures in `docs/parity/deviations.md`; inspect all ten pages at three widths, and measure all thirteen pages before and after.
- Keep the Paseo `web` service running; push the shared milestone for Raul's review before page-specific work.

## Review Focus

- Header navigation and social controls remain accessible by keyboard on phone and tablet.
- Footer and header changes do not push the three portal screenshots beyond 10%.
- Long headings and card text remain visible without clipping at 375px.
- The doctor directory remains paginated and original doctor images remain paired to their names.
- Contact remains explicitly disabled and never sends patient data.

## Tasks

### Task 1: Shared type, color, controls and site shell

**Files:** `src/styles.css`, `src/app/ui/site-header.ts`, `src/app/ui/site-footer.ts`, `tests/e2e/visual-polish.spec.ts`, `docs/parity/deviations.md`.

- [ ] Capture baseline scores and check the existing service serves this worktree.
- [ ] Write Playwright tests for heading sizes at three widths, hover/focus-visible for primary/outline controls, social icons and shell overflow; run to see expected failure.
- [ ] Introduce semantic type/color/interaction tokens and apply them to existing shared components; use real SVG icons and a responsive header/footer.
- [ ] Re-run targeted and full tests and inspect the shared shell visually; document intentional departures.
- [ ] Commit and push the shared milestone; report `NEEDS_REVIEW` and the tunnel URL before changing page layouts.

### Task 2: Composition of ten priority pages

**Files:** `src/app/ui/*.ts`, `src/styles.css`, `tests/e2e/*defects*.spec.ts`, `docs/parity/defects/*.md`, `docs/parity/deviations.md`.

- [ ] Review each defect row against current rendered page and live image at 375/768/1440; close stale observations with evidence.
- [ ] Write a failing regression for each missing, duplicate, overlapping or wrong-image pattern.
- [ ] Fix reusable presentation at the right shared level, then page-specific spacing and proportions without fixed height/clamping; run the targeted test and inspect the result at three widths.
- [ ] Commit and push cohesive page milestones, updating defect files with evidence and recording deliberate deviations.

### Task 3: Visual measurement, quality gate and PR

**Files:** `docs/parity/priority-measurements.json`, `docs/parity/pages/**/report.md`, `docs/parity/medicos/**/report.md`, `docs/parity/deviations.md`.

- [ ] Re-capture thirteen pages and record baseline and final scores plus explanations for regressions; inspect all ten live-vs-new comparisons by eye.
- [ ] Run lint, typecheck, full unit/e2e, build; verify 82 prerendered paths and three portal scores ≤10%.
- [ ] Remove only temporary files created for this work, commit/push the final milestone and open (not merge) the PR.
