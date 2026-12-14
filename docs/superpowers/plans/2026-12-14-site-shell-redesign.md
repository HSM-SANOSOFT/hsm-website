# Site shell redesign (Job 1 of the Inicio redesign) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the shared header and footer on every page with the approved direction F shell, and centralise all contact data in one typed constant.

**Architecture:** A pure-TypeScript `SITE_CONTACT` constant in `src/app/domain/` is the only source of phones, emails and social URLs. New presentational components in `src/app/ui/` (button, utility bar, mobile menu, rewritten header and footer) own their styles and use only theme tokens from `src/styles/theme.css`. `published-page.ts` keeps mounting `app-site-header` and `app-site-footer`, so every route gets the new shell.

**Tech Stack:** Angular 22 standalone components with signals, `@angular/ssr` prerender, Vitest (unit), Playwright (e2e), `scripts/visual-diff.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-14-inicio-redesign-design.md` (sections "Constraints", "Contact constant", "Shell"). Visual reference: canvas artboards F · Azul profundo and F · Teléfono, https://claude.ai/artifact/GsttWxXbzu4q5y92kDGDH4#artboard-Profundo.

## Global Constraints

- Colours: only theme tokens. Blue `#13448c`, hover `#0d326b`, deep `#082650`, red `#f43347`, surfaces `#f8f9f8` and `#eef3fa`, line `#dde4ea`, white. No other hue.
- Red: borders, bars, arrows and icons only, or a background behind text ≥ 19 px bold.
- Logo: the current file `/media/2024/07/2.-Logo-HSM-2025.webp`, unchanged, on a white header.
- Emergency number = Call Center number: (04) 240 4650, `tel:+59342404650`.
- No `tel:`, `mailto:`, `wa.me` or social URL typed in a hand-written file; read `SITE_CONTACT`.
- Keep every link the current header and footer have (same `href`s), except the header social rail and the «Ingreso» link, which move as Task 3 says.
- Touch targets ≥ 44 px. Font: Poppins (already loaded).
- Copy in Spanish, as today. Do not change routes, page titles or other pages' content.
- `AGENTS.md` architecture rules hold: `ui/` components have no data access or application imports.

## Review Focus

1. A phone at 375 px: the header must not overflow horizontally, and the menu button must open a panel with every main link. (Task 4 e2e)
2. Keyboard user: Tab reaches the menu button; the open menu traps focus and closes with Escape, returning focus to the button. (Task 4 e2e)
3. A contact value changed in `SITE_CONTACT` must change everywhere: no stray literal in hand-written code. (Task 1 guard test)
4. Other pages: the content inside `<main>` must look the same as before at 375, 768 and 1440 px. (Task 6 visual diff)
5. The current page's nav link keeps `aria-current="page"`, including on pages with and without a trailing slash. (Task 3 e2e)

---

### Task 1: `SITE_CONTACT` and the literal guard

**Files:**
- Create: `src/app/domain/site-contact.ts`
- Create: `docs/superpowers/specs/2026-12-14-inicio-redesign-design.md` (copy of `/root/scratch/specs/2026-12-14-inicio-redesign-design.md`, unchanged)
- Test: `tests/unit/site-contact.test.ts`

**Interfaces:**
- Produces: `export const SITE_CONTACT` (`as const`) with exactly these keys and values:
  - `callCenter: { label: '(04) 240 4650', tel: '+59342404650' }`
  - `emergency: { label: '(04) 240 4650', tel: '+59342404650' }`
  - `mobile: { label: '098 334 2724', tel: '+593983342724' }`
  - `whatsapp: { label: '098 089 2296', url: 'https://wa.me/593980892296' }`
  - `email: { info: 'info@hospitalsantamaria.com.ec', dataProtection: 'delegadolopdp@hospitalsantamaria.com.ec' }`
  - `social: { facebook, instagram, tiktok, linkedin, youtube, x }` with the six URLs from the spec
  - `address: 'Lorenzo de Garaycoa 3209, Guayaquil, EC'`, `city: 'Guayaquil, Ecuador'`, `hours: 'Lunes a viernes, 7:30 a 17:00'`
- Produces: `export const telHref = (tel: string) => \`tel:${tel}\`` and `export const mailHref = (email: string) => \`mailto:${email}\`` in the same file.

- [ ] **Step 1: Write the failing tests** in `tests/unit/site-contact.test.ts`:
  - `site contact exposes the shared numbers`: `SITE_CONTACT.emergency.tel === SITE_CONTACT.callCenter.tel === '+59342404650'`; `telHref('+59342404650') === 'tel:+59342404650'`.
  - `site contact is pure domain code`: the file's text imports nothing from `@angular`.
  - `no hand-written file types contact literals`: read every `.ts` file under `src/app/` except `domain/site-contact.ts` and `infrastructure/adapters/content-manifest.ts` (generated); assert none matches `/tel:\+?\d|mailto:|wa\.me\/|facebook\.com|instagram\.com|tiktok\.com|linkedin\.com|youtube\.com|x\.com\//`. The failure message lists the files and matches.
- [ ] **Step 2: Run** `pnpm test -- tests/unit/site-contact.test.ts`. Expected: FAIL (module not found; the guard lists `ui/site-header.ts` and `ui/site-footer.ts`).
- [ ] **Step 3: Create `src/app/domain/site-contact.ts`** with the values above, and copy the spec file into `docs/superpowers/specs/`.
- [ ] **Step 4: Run** the same command. Expected: the first two tests PASS; the guard still FAILS on the header and footer (Tasks 3 and 5 fix it).
- [ ] **Step 5: Commit** `feat: add SITE_CONTACT as the single source of contact data`.

### Task 2: Button and utility bar components

**Files:**
- Create: `src/app/ui/site-button.ts`, `src/app/ui/utility-bar.ts`
- Test: `tests/unit/site-button.test.ts`

**Interfaces:**
- Produces: `SiteButton`, selector `a[appButton]`, input `variant: 'solid' | 'outline' | 'on-dark' | 'emergency'` (default `'solid'`). It styles the host `<a>`: solid = blue fill, white text; outline = blue border and text; on-dark = white fill, deep blue text; emergency = white fill, 2 px `#f43347` border, deep blue text. Min height 44 px, radius from tokens, focus ring visible.
- Produces: `UtilityBar`, selector `app-utility-bar`, no inputs. Left: links Autoadmisión, Resultados, Subida de informes, Paga una factura (use the inventory link if `docs/inventory/` has one; otherwise leave the item out and say so in the PR body). Right: «Ingreso» (`/contactanos/`, as today), the Call Center link `telHref(SITE_CONTACT.callCenter.tel)` with its label, and an `appButton variant="emergency"` «Emergencia» to `telHref(SITE_CONTACT.emergency.tel)`. Below 768 px it shows only the Call Center link and Emergencia.

- [ ] **Step 1: Write the failing test** `site button maps each variant to a class`: render `SiteButton` with each variant through Angular TestBed; assert the host has class `btn--<variant>`.
- [ ] **Step 2: Run** `pnpm test -- tests/unit/site-button.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement both components** with component-scoped styles using `var(--hsm-*)` tokens only (add semantic tokens to `theme.css` if one is missing, mapped to existing primitives).
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** `feat: add site button and utility bar`.

### Task 3: Header

**Files:**
- Modify: `src/app/ui/site-header.ts`
- Remove from `src/styles.css`: the `.site-header`, `.utility`, `.main-navigation`, `.social-rail`, `.mobile-menu-toggle` rules this header no longer uses
- Test: `tests/e2e/site-shell.spec.ts` (new)

**Interfaces:**
- Consumes: `SITE_CONTACT`, `telHref` (Task 1); `SiteButton`, `UtilityBar` (Task 2); `MobileMenu` (Task 4).
- Produces: `<header class="site-header">` containing `app-utility-bar`, then a white bar with the logo link (`/`, same `img` and `alt` as today), `<nav aria-label="Navegación principal">` with today's 8 links and `aria-current` logic unchanged, an `appButton` «Agenda una cita» to `/contactanos/`, and `app-mobile-menu`. The header social rail is removed (the footer keeps the social links). The WhatsApp float stays, with `href` from `SITE_CONTACT.whatsapp.url`.

- [ ] **Step 1: Write the failing e2e tests** in `tests/e2e/site-shell.spec.ts`, run on `/`, `/servicios/` and `/contactanos/` at 1440 px:
  - `header is white with the unchanged logo`: header background is `rgb(255, 255, 255)`; the logo `img` `src` ends with `2.-Logo-HSM-2025.webp`.
  - `emergency uses the call center number`: the «Emergencia» link `href` is `tel:+59342404650` and its border colour is `rgb(244, 51, 71)`.
  - `current page is marked`: on `/servicios/` and on `/servicios` the «Servicios» link has `aria-current="page"`.
  - `every current link survives`: the header holds an `a[href]` for each of today's header `href`s except the social rail ones.
- [ ] **Step 2: Run** `pnpm test:e2e tests/e2e/site-shell.spec.ts`. Expected: FAIL.
- [ ] **Step 3: Rewrite `site-header.ts`** as above, with component-scoped styles.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** `feat: new white site header with utility bar`.

### Task 4: Mobile menu

**Files:**
- Create: `src/app/ui/mobile-menu.ts`
- Test: `tests/e2e/site-shell.spec.ts` (add a 375 px block)

**Interfaces:**
- Produces: `MobileMenu`, selector `app-mobile-menu`, input `links: ReadonlyArray<{ label: string; href: string; current: boolean }>`. Shown below 1024 px: a 44 × 44 px button `aria-label="Abrir menú"` with `aria-expanded`, and a full-screen panel (`role="dialog"`, `aria-modal="true"`, `aria-label="Menú"`) with the main links, the online services, the Call Center and Emergencia links, and the WhatsApp link, all from `SITE_CONTACT`. It traps focus, closes with Escape or its close button, returns focus to the toggle, and stops the page scrolling while open.

- [ ] **Step 1: Write the failing e2e tests** at 375 × 812 on `/`:
  - `no horizontal overflow`: `document.documentElement.scrollWidth <= 375`.
  - `menu opens with every main link`: click the toggle; the dialog is visible and holds the 8 main links.
  - `menu traps focus and closes with Escape`: Tab 20 times; focus stays inside the dialog; press Escape; the dialog is hidden and the toggle has focus.
- [ ] **Step 2: Run** `pnpm test:e2e tests/e2e/site-shell.spec.ts`. Expected: the new tests FAIL.
- [ ] **Step 3: Implement `MobileMenu`** and mount it in the header (Task 3) with the header's link list.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** `feat: accessible mobile menu`.

### Task 5: Footer

**Files:**
- Modify: `src/app/ui/site-footer.ts`
- Remove from `src/styles.css`: the `.site-footer`, `.footer-*` rules this footer no longer uses
- Test: `tests/e2e/site-shell.spec.ts`, `tests/unit/site-contact.test.ts` (guard must now pass)

**Interfaces:**
- Consumes: `SITE_CONTACT`, `telHref`, `mailHref` (Task 1).
- Produces: `<footer class="site-footer">` on `#082650`: name, `SITE_CONTACT.address`, `SITE_CONTACT.hours`, the Call Center and WhatsApp numbers as links; the link columns Sobre Nosotros, Atención al Paciente, Carreras and Políticas with today's `href`s; the six social icons (same `/icons/social.svg#…` sprites) from `SITE_CONTACT.social`; copyright. The old «Siempre estamos aquí…» intro band and the ▣ icon are removed (the spec drops the contact band).

- [ ] **Step 1: Write the failing e2e test** `footer is deep blue with central contact data`: footer background is `rgb(8, 38, 80)`; it holds `a[href="tel:+59342404650"]`, `a[href="https://wa.me/593980892296"]` and the six social URLs; it holds each of today's footer column `href`s.
- [ ] **Step 2: Run** `pnpm test:e2e tests/e2e/site-shell.spec.ts`. Expected: FAIL.
- [ ] **Step 3: Rewrite `site-footer.ts`** as above.
- [ ] **Step 4: Run** `pnpm test:e2e tests/e2e/site-shell.spec.ts` and `pnpm test -- tests/unit/site-contact.test.ts`. Expected: both PASS (the guard now finds no literals).
- [ ] **Step 5: Commit** `feat: new deep blue site footer`.

### Task 6: Parity exception, old tests and the content check

**Files:**
- Modify: `AGENTS.md` (one rule)
- Modify: `scripts/visual-diff.mjs` (add `--element <selector>`)
- Modify or delete: `tests/e2e/social-rail-defects.spec.ts`, `tests/e2e/visual-polish.spec.ts`, and any other spec that asserts the old shell's classes or geometry
- Create: `docs/parity/site-shell-diff.md` (the report)
- Test: `tests/unit/visual-diff.test.ts`

**Interfaces:**
- Produces: `node scripts/visual-diff.mjs <baseRef> --element main` screenshots only the first matching element on each route and viewport, compares it with the same element on the base ref, and keeps the existing threshold (`maxDiffPixelRatio` 0.001) and report format.

- [ ] **Step 1: Write the failing unit test** `visual diff accepts an element selector`: the argument parser returns `{ baseRef: 'abc123', element: 'main' }` for `['abc123', '--element', 'main']` and `element: null` without the flag.
- [ ] **Step 2: Run** `pnpm test -- tests/unit/visual-diff.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement `--element`**; add to `AGENTS.md`: "Exception: the shared shell (utility bar, header, mobile menu, footer) and Inicio follow `docs/superpowers/specs/2026-12-14-inicio-redesign-design.md`, not live parity." Update or delete the old shell specs so they assert the new shell, or remove a spec whose subject no longer exists (say which in the PR body).
- [ ] **Step 4: Run** `pnpm test -- tests/unit/visual-diff.test.ts`, then `node scripts/visual-diff.mjs b9e5527 --element main` and write its report to `docs/parity/site-shell-diff.md`. Expected: PASS for every priority route at 375, 768 and 1440 px.
- [ ] **Step 5: Run** `.paseo/plugins/playbooks/scripts/checks.sh`. Expected: exit 0.
- [ ] **Step 6: Commit** `chore: parity exception for the new shell and content-only visual diff`.
