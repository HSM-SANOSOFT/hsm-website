# Theme Tokens Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. **Do not implement until Raul approves this plan gate.**

**Goal:** Define the site's existing visual identity once as primitive and semantic CSS tokens without changing its rendered appearance.

**Architecture:** Extract the literal values currently used by the global stylesheet and three inline image gradients into `src/styles/theme.css`; import it first from `src/styles.css`. Keep the existing Angular presentation and content structure, use aliases for semantic roles, and compare production builds of the base commit and this branch in isolated local processes before accepting any visual change.

**Tech Stack:** Angular 22 CSS/TS, pnpm, Node ESM, existing Playwright/Sharp/pixelmatch dependencies, Vitest.

**Spec:** Raul's theme-tokens request (2026-12-11); existing brand inventory `docs/inventory/tokens.json` and route list `docs/parity/priority-measurements.json`. No separate approved design document was supplied; the request fixes the approach and the plan itself is the approval gate.

## Global Constraints

- Work only in this isolated run worktree; never touch Bluehost, contact/patient data, or external embedded app contents; never push or merge.
- Preserve the actual pre-migration rendering, including mobile/tablet typography and every existing `--hsm-*` name (or update *every* use if renamed). The request says 26, but `src/styles.css` currently defines 29 distinct names including `--hsm-content-width`, `--hsm-hero-leading` and `--hsm-white`; retain all 29. Do not invent a new palette, rounded corners, layout, content, dark mode, primitive components, Tailwind or Material theme.
- Primitives contain literal colors, font families, font sizes/line heights/weights, spacing, radii, shadows, and layout dimensions; semantic aliases reference **only** primitives. Responsive semantic overrides also alias responsive primitives. Breakpoint values must be recorded as documented constants because CSS variables cannot parameterize `@media` queries.
- No hard-coded color literals anywhere under `src/` except `src/styles/theme.css`; no raw font-size `px`/`rem` under `src/` except `theme.css`; replace raw spacing, radius, shadow and other style dimensions with exact-valued tokens, except zero and 1px hairlines and the documented media-query breakpoints. Leave URLs and content-driven image dimensions/spacing data untouched unless needed for compliance; never silently round values.
- `src/styles.css` is still the global styling file; theme import is its first statement. No unrelated Inicio or Contáctanos polish.
- Visual acceptance: `node scripts/visual-diff.mjs 784e01f` compares 13 priority routes × 375/768/1440 full-page screenshots with animations disabled; each difference ratio must be ≤ 0.001. Commit the Markdown report at `docs/parity/theme-tokens-diff.md`, never screenshot files.
- Final quality gate: `.paseo/plugins/playbooks/scripts/checks.sh` succeeds, including every existing e2e spec.

## File Map

- Create `src/styles/theme.css`: ordered primitive declarations, then semantic aliases, then breakpoint-specific primitive/semantic overrides; the only source of style literals.
- Modify `src/styles.css`: first-line import, remove previous root definitions, replace literal style values without changing selectors, cascade order or computed values.
- Modify `src/app/ui/content-block.ts` and `src/app/ui/home-sections.ts`: move the three gradient colors into overlay semantic CSS variables, keep image URL bindings and content unchanged.
- Create `tests/unit/theme-tokens.test.ts`: static layer/alias, import, coverage and negative-literal checks (including inline templates).
- Create `scripts/visual-diff.mjs`: resolve route paths, create/remove a temporary detached base worktree, build and serve two production copies, capture/compare, and write a text-only report.
- Create `tests/unit/visual-diff.test.ts`: exercise the script's testable route-selection, dimension and threshold logic without starting browsers/builds; integration is the actual CLI invocation.
- Create `docs/theme.md`: token map, roles, breakpoint constants, rules and usage examples; update root `AGENTS.md` with one token-use rule.
- Create `docs/parity/theme-tokens-diff.md` via successful visual-diff run; no other parity artifacts changed.

## Review Focus

1. `inicio` is `/`, not `/inicio/`; a test must assert exact route resolution rather than interpolating the slug.
2. Doctor slugs have deep public paths; route lookup must include doctor content and reject missing/ambiguous slugs before capture.
3. Full-page heights can differ; comparison must count extra/missing vertical pixels rather than rescaling away the error.
4. Fonts, loading, animation and patient iframe navigation can make captures nondeterministic or unsafe; the capture must wait for local assets/fonts, disable animation, and abort child-frame navigation without inspecting contents.
5. A failing build/capture or missing base ref must still produce a useful failure, close processes and remove only the temporary worktree/files created by this script; never discard user work.

---

### Task 1: Lock token layering and preserve current values

**Files:** Create `src/styles/theme.css`, `tests/unit/theme-tokens.test.ts`; modify `src/styles.css`.

**Interfaces:** Produces `--hsm-primitive-*` literal variables and `--hsm-*` semantic aliases; `@import './styles/theme.css';` must be the first statement of `src/styles.css`. Preserve all 26 existing `--hsm-*` names initially to limit consumer churn. No consumers in later tasks may depend directly on primitives.

- [ ] **Step 1: Write the failing static tests** in `tests/unit/theme-tokens.test.ts`: assert first-statement import; all 29 existing semantic names have definitions; declarations in the semantic layer and each responsive override are `var(--hsm-primitive-…)` with no literal values or semantic-to-semantic chains; primitive values preserve current palette (`#13448c`, `#0d326b`, `#082650`, `#f8f9f8`, `#888a8f`), typography (including decimal pixel values), spacing `10/20/30/50px`, `3px` radius and `0 6px 18px #12396820` shadow; responsive roles keep 800px/500px values. Include a test for aliases of each required role: surface, ink, muted, accent/hover/pressed, border/line, focus, overlay, hero, page, section, subtitle, eyebrow, card, value. Check that `src/styles.css` has no `:root` raw token definitions after extraction.
- [ ] **Step 2: Run `pnpm test -- tests/unit/theme-tokens.test.ts`**; expect failure due to missing `theme.css` and import.
- [ ] **Step 3: Create `theme.css` and import it first**; move current variables as exact primitive values (including 800px and 500px overrides) and alias semantic names to those primitives. Add missing primitive variants for colors in the stylesheet (WhatsApp, borders, disabled button, video, gradients), all font sizes, leading/weight, spacing and geometry. Keep typography responsive overrides at the same specificity and breakpoint, and preserve shorthand shadows using one primitive. Keep `@font-face` declarations for the existing four Poppins assets in `theme.css` (or in `styles.css` if necessary), explicitly documenting descriptor-only exceptions if their family/weight descriptors cannot use custom properties; all *consumer* typography must use tokens. Verify computed font loading rather than assuming descriptor variable substitution.
- [ ] **Step 4: Run `pnpm test -- tests/unit/theme-tokens.test.ts`** and `pnpm build`; expect passing static tests and production build.
- [ ] **Step 5: Commit only these files** with `git add src/styles/theme.css src/styles.css tests/unit/theme-tokens.test.ts`, inspect `git diff --cached --stat` and `git diff --cached --summary`, then commit `feat: define layered theme tokens`.

### Task 2: Replace all style literals without changing styling

**Files:** Modify `src/styles.css`, `src/app/ui/content-block.ts`, `src/app/ui/home-sections.ts`, `tests/unit/theme-tokens.test.ts`; extend `src/styles/theme.css`.

**Interfaces:** Consumes Task 1 aliases. Inline background image bindings keep only the `url(...)` dynamic expression; use semantic overlay aliases (`--hsm-overlay-about`, `--hsm-overlay-story`, `--hsm-overlay-tile`, plus transparent start) to recreate the existing `linear-gradient` declarations exactly. No changes to text, links, image sources or block data.

- [ ] **Step 1: Extend failing token tests**: traverse `src/styles.css` and `src/app/**` source files and reject `#[0-9a-f]{3,8}`, `rgb(`/`rgba(`/`hsl(`/`hsla(` and named literal colors in CSS declarations; reject raw `px`/`rem` values for `font-size` and `line-height`, and reject raw spacing/radius/shadow or other CSS dimensions except `0`, 1px hairlines, and `@media` bounds. Assert the three TS templates contain no color literals and preserve the three image-bound gradient overlays. Do not treat route hash fragments, strings, image filenames, `url(...)`, `@font-face` file paths, or content JSON as colors.
- [ ] **Step 2: Run `pnpm test -- tests/unit/theme-tokens.test.ts`**; expect failures on existing white/transparent/named colors, hexes, clamp font values, decimal sizes, spacing and gradients.
- [ ] **Step 3: Replace literals with exact-valued aliases** in stylesheet and templates; move any newly discovered raw value to the primitive layer first, then reference it via a purposeful semantic role for colors/type/spacing/radius/shadow. Preserve existing selectors, computed color/spacing values, and responsive order. Use dedicated dimension primitives for widths, heights and non-spacing geometry rather than rounding or redesigning the spacing scale. For template gradients, use `linear-gradient(var(--hsm-overlay-clear), var(--hsm-overlay-*)), url(...)` in the existing binding, with all color values in `theme.css`; do not change image URL binding or move style structure into components.
- [ ] **Step 4: Run `pnpm test -- tests/unit/theme-tokens.test.ts`, `pnpm lint`, `pnpm typecheck`, `pnpm build`**; expect no violations and all checks green. Run `rg -n '#[[:xdigit:]]{3,8}\b|rgba?\(|hsla?\(' src --glob '!styles/theme.css'` and a font-size `px`/`rem` search; expect no style literals (document/resolve any false-positive rather than ignoring it).
- [ ] **Step 5: Commit explicitly named modified paths**, inspect staged stat/summary and commit `refactor: consume theme tokens in site styles`.

### Task 3: Build a reusable, safe base-vs-current visual diff

**Files:** Create `scripts/visual-diff.mjs`, `tests/unit/visual-diff.test.ts`; create `docs/parity/theme-tokens-diff.md` only by executing the script.

**Interfaces:** CLI `node scripts/visual-diff.mjs <baseRef>` exits 0 iff every one of 39 comparisons has ratio ≤ 0.001; writes `docs/parity/theme-tokens-diff.md` with base and current commit identifiers, route, viewport, dimensions, differing pixels, ratio and verdict. Export pure `resolvePriorityPaths(priority, pages, doctors)` and `diffPixelRatio(before, after, width, height)` (or equivalently named functions) for unit tests, with CLI running only on direct invocation.

- [ ] **Step 1: Write failing tests** in `tests/unit/visual-diff.test.ts`: `inicio` maps to `/`; `dr-hidalgo-alex` maps to `/encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/`; all 13 slugs resolve to unique published paths, unknown/duplicate slugs throw; equal RGBA images yield zero, 1 changed pixel in a 1000-pixel image is exactly 0.001 (pass), 2 changed pixels exceed 0.001 (fail), and unequal screenshot heights count padded area instead of resizing. Verify report rows exclude patient values, screenshots and absolute scratch paths.
- [ ] **Step 2: Run `pnpm test -- tests/unit/visual-diff.test.ts`**; expect missing-module or failed assertions.
- [ ] **Step 3: Implement `scripts/visual-diff.mjs`**: require one base ref; resolve/verify it using git before side effects; use a unique temp directory beneath approved scratch (`TMPDIR` or `/root/scratch/tmp/opencode`); `git worktree add --detach` the base into that directory; reuse locked dependencies with `pnpm install --frozen-lockfile` in the base worktree if needed; build base there and current at this run's root via `pnpm build`; start *two* built local SSR servers on reserved independent loopback ports; resolve public paths from local page/doctor JSON rather than guessing slugs; capture 13 paths at widths `[375, 768, 1440]`, fixed height 900, reduced motion, animations disabled, fonts/assets loaded and stable, without entering iframes (abort child-frame navigation). Compare native pixel arrays with Sharp + pixelmatch at documented threshold `0.1`, equalize differing heights by padding with the same opaque background, then divide differing pixels by width × padded height. Write Markdown summary even on comparison failures, throw/nonzero on > 0.001 or missing captures; never write images under Git. In `finally`, close browser, terminate/await owned servers and remove only the temporary Git worktree and image files created by the script; don't touch other worktrees or screenshots already tracked in `docs/parity/`.
- [ ] **Step 4: Run `pnpm test -- tests/unit/visual-diff.test.ts`**, then `node scripts/visual-diff.mjs 784e01f`; expect all 39 `PASS` rows with ratio ≤ 0.001 and report only. If the comparison fails, correct only token-value/cascade differences and rerun; document any genuine discrepancy in `docs/parity/` rather than hiding it via masks or changed pixelmatch tolerance.
- [ ] **Step 5: Commit `scripts/visual-diff.mjs`, `tests/unit/visual-diff.test.ts`, `docs/parity/theme-tokens-diff.md`** explicitly after inspecting staged stat/summary; commit `test: compare theme against base build`.

### Task 4: Document and run complete regression gate

**Files:** Create `docs/theme.md`; modify `AGENTS.md`, `docs/parity/theme-tokens-diff.md` only if regenerated by final CLI run; adjust earlier test/code files only to repair failures arising from this task.

**Interfaces:** `docs/theme.md` is the consumer reference for primitive/semantic naming and exact current values; `AGENTS.md` gains one rule requiring tokens for colors, type, spacing, radii, shadows. No new UI system or styling behavior.

- [ ] **Step 1: Write a failing doc assertion** in `tests/unit/theme-tokens.test.ts`: `docs/theme.md` describes both layers, all eight type roles, the documented 800px/500px breakpoint constants, transparent/overlay use, font/spacing/radius/shadow conventions, current values, and existing `--hsm-*` compatibility; `AGENTS.md` contains the token-only rule.
- [ ] **Step 2: Run `pnpm test -- tests/unit/theme-tokens.test.ts`**; expect documentation assertions to fail.
- [ ] **Step 3: Write `docs/theme.md` and the single root `AGENTS.md` rule**; use literal values only in the reference documentation, not in source styling. Explain that breakpoint numbers remain in `@media`, and future styling consumes semantic aliases rather than primitives.
- [ ] **Step 4: Run `pnpm test -- tests/unit/theme-tokens.test.ts`**, `node scripts/visual-diff.mjs 784e01f`, and `.paseo/plugins/playbooks/scripts/checks.sh`; expect passing docs tests, 39/39 screenshots within ratio 0.001 and lint/typecheck/unit/build/**all** Playwright specs passing. Confirm the final report is committed and `git status --short` contains no generated screenshots or unrelated changes.
- [ ] **Step 5: Stage `docs/theme.md`, `AGENTS.md`, relevant test and final report paths explicitly**, inspect staged stat/summary (no submodule deletion), commit `docs: document theme token contract`. Report outcomes and any limits to Raul; stop at approval/review gate without push or merge.

## Self-Review Notes

- Coverage: primitive/semantic layers, 29 existing names (26 in request), responsive roles, no source literals, template overlays, documentation, one AGENTS rule, reusable two-build diff, 13×3 acceptance and complete checks are each mapped to a task.
- Scope: compare this Angular site to its base commit, not WordPress; current WordPress parity discrepancies are not styling targets. No contact form redesign or data access.
- Context7 lookup for Angular/Playwright docs returned a quota error; executors should verify any unfamiliar API against the installed project dependencies before implementation. This plan uses only APIs already present in project scripts for capture/comparison where possible.
