# Inicio direction F (Job 2 of the Inicio redesign) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Inicio's copied WordPress layout with the approved direction F page (hero, quick access, specialties, centres of excellence, counters, patient stories, news) on desktop and phone, built from new reusable components that use only theme tokens.

**Architecture:** A pure mapping function turns Inicio's content-manifest layout into a typed `HomeModel` (no Angular). New presentational components in `src/app/ui/home/` render it; `published-page.ts` mounts `<app-home-page>` for `/` instead of the `app-content-block` loop with home variants. Contact data comes only from `SITE_CONTACT`; the counter values come from a new pure constant `HOME_FACTS`. The shell from Job 1 is unchanged.

**Tech Stack:** Angular 22 standalone components with signals, `@angular/ssr` prerender, Vitest (unit), Playwright (e2e), `scripts/visual-diff.mjs --element main`.

**Spec:** `docs/superpowers/specs/2026-12-14-inicio-redesign-design.md` (sections "Constraints", "Inicio", "Components"). Visual reference (builders): `/root/scratch/specs/design-f/f-desktop.html` (1440 px) and `/root/scratch/specs/design-f/f-phone.html` (390 px); copy both into `docs/design/direction-f/` in Task 1 so they live in Git. Canvas for humans: https://claude.ai/artifact/GsttWxXbzu4q5y92kDGDH4#artboard-Profundo.

## Facts checked on 2026-12-14 (origin/main 02e7633)

- Inicio layout in `content-manifest.ts` (`pages` entry with `path: '/'`): `[0]` hero, `[1]` insurer logos, `[2]` quick access, `[3]` service tiles, `[4]` specialties (8 `jkit_icon_box` in `children[2]`), `[5]` doctors + counters, `[6]` stories, `[7]` reasons, `[8]` news (`jkit_post_block`, 4 posts), `[9]` empty.
- The counters in `[5]` hold `0` (a JavaScript counter on the old site); the spec's `data-value` attributes do not exist anywhere in the repo. Values therefore come from `HOME_FACTS` (Task 1), as shown in F.
- The hero and story `video` blocks have no video source in the manifest. Raul (2026-12-14): use placeholders for missing images and videos. The story band shows a video placeholder; missing photos show an image placeholder. All Inicio media paths live in one constant, `HOME_MEDIA`, so a real file replaces a placeholder with a one-line change.
- Counter values: Raul approved the F numbers (100K+, 70+, 90+) on 2026-12-14.
- `Excellence` and `homeExcellence` in `src/app/ui/home-sections.ts` are also used by `/servicios/` (`service-excellence` variant): keep them.
- No published page exists for Cirugía Mínimamente Invasiva; its centre block links to `/servicios/`.

## Global Constraints

- Colours: only theme tokens. Blue `#13448c`, hover `#0d326b`, deep `#082650`, red `#f43347`, surfaces `#f8f9f8` and `#eef3fa`, line `#dde4ea`, white. No other hue. Add semantic aliases to `src/styles/theme.css` when needed, mapped to existing primitives.
- Red: borders, bars, arrows and icons only, or a background behind text ≥ 19 px bold.
- Logo and shell: unchanged (Job 1).
- No `tel:`, `mailto:`, `wa.me` or social URL typed in a hand-written file; read `SITE_CONTACT` (the guard in `tests/unit/site-contact.test.ts` must stay green).
- Touch targets ≥ 44 px. Font: Poppins. Copy in Spanish, as in F and the manifest.
- Keep Inicio's `<title>` (`Inicio - Hospital Santamaria`), meta description, canonical and image `alt`s from the manifest. Exactly one `<h1>` on Inicio (the hero heading).
- Do not change other pages, routes, the generated content manifest, `content/` or `docs/inventory/`.
- `AGENTS.md` architecture rules hold: `domain/` has no Angular imports; `ui/` components have no data access or application imports.
- The counters animate once when they enter the view and show the final value at once under `prefers-reduced-motion: reduce` and in the prerendered HTML.

## Review Focus

1. Phone at 390 × 844: no horizontal overflow; specialties are a 2-column grid; the whole page is not taller than `f-phone.html` rendered at the same width plus 10 %. (Task 5 e2e)
2. Every Inicio link points where the table in Task 4 says; no link to a path outside `publishedPaths` except `tel:` from `SITE_CONTACT`. (Task 5 e2e)
3. Prerendered `/` HTML holds the final counter values (100K+, 70+, 90+), not `0`. (Task 5 e2e)
4. `/servicios/` and every other priority page: content inside `<main>` unchanged at 375, 768 and 1440 px. (Task 6 visual diff)
5. Colour audit: every computed `color`, `background-color` and `border-color` inside `main` on `/` is one of the palette values above. (Task 5 e2e)

---

### Task 1: `HOME_FACTS`, `homeModel` and the design references

**Files:**
- Create: `src/app/domain/home-facts.ts`
- Create: `src/app/ui/home/home-model.ts`, `src/app/ui/home/home-media.ts`, `src/app/ui/media-placeholder.ts`
- Create: `docs/design/direction-f/f-desktop.html`, `docs/design/direction-f/f-phone.html` (copies of `/root/scratch/specs/design-f/*.html`, unchanged)
- Create: `docs/superpowers/plans/2026-12-14-inicio-direction-f.md` (this plan, if the branch does not hold it yet)
- Test: `tests/unit/home-model.test.ts`

**Interfaces:**
- Produces: `export const HOME_FACTS` (`as const`), pure TypeScript:
  - `patients: { value: 100, suffix: 'K+', label: 'Pacientes atendidos' }`
  - `beds: { value: 70, suffix: '+', label: 'Camas hospitalarias' }`
  - `professionals: { value: 90, suffix: '+', label: 'Profesionales de la salud' }`
  - `certification: { label: 'ISO · AIMIS Latin America', caption: 'Calidad certificada' }`
- Produces: `export const HOME_MEDIA` (`as const`) in `src/app/ui/home/home-media.ts`, each entry `{ src: string | null; alt: string }`; `src: null` means placeholder:
  - `hero: { src: '/media/2024/08/Staff-Medico.webp', alt: 'Equipo médico del Hospital Santamaria' }`
  - `bariatric: { src: '/media/2024/11/PORTADA-DE-CIRUGIA-BARIATRICA.jpg', alt: 'Cirugía bariátrica en Hospital Santamaria' }`
  - `minimallyInvasive: { src: null, alt: 'Cirugía mínimamente invasiva' }`
  - `storyVideo: { src: null, alt: 'Video · testimonio de paciente' }`
- Produces: `MediaPlaceholder`, selector `app-media-placeholder`, inputs `kind: 'image' | 'video'`, `label: string`. A rounded `#eef3fa` panel (on dark bands: `#0d326b`) with a line-art icon (image or play) and the label; `role="img"` and `aria-label` = label. Used wherever a `HOME_MEDIA` entry has `src: null`.
- Produces: `export interface HomeModel { specialties: { name: string; href: string }[]; stories: { heading: string; text: string; moreHref: string; cards: { title: string; image: string }[] }; news: { title: string; date: string; href: string; image: string }[] }` and `export function homeModel(layout: ContentBlock[]): HomeModel`.
  - `specialties`: the 8 cards of `layout[4].children[2]`, name = first line of `text`, `href` = the card's first link (unchanged, even `/contactanos/`).
  - `stories`: heading = `layout[6].children[0].children[0].children[1].text`, text = the `text-editor` after it, `moreHref` = the «Más historias de pacientes» button link if present, else `/noticia/`; cards from `layout[6].children[1]` rows (background + heading text).
  - `news`: the first 3 posts of `layout[8].children[1]`: title from the post text in sentence case (first letter upper, rest lower, proper nouns not required), date with the English month translated to Spanish lower case (`27 de octubre de 2025`), `href` and `image` at the same index.

- [ ] **Step 1: Write the failing tests** in `tests/unit/home-model.test.ts`, using the real manifest's `/` layout:
  - `maps the eight specialties in order`: names are Cirugía, Cirugía Bariatrica, Maternidad, Radiología, Neurocirugía, Gastroenterología, Urología, Ortopedia; hrefs equal the manifest links.
  - `takes the three latest news with Spanish dates`: 3 items; first date `27 de octubre de 2025`; hrefs start with `/` and are in `publishedPaths`.
  - `story cards come from the stories block`: 2 cards, first title `Desafiando lo Imposible`.
  - `home facts are pure domain code`: `home-facts.ts` imports nothing from `@angular`.
  - `media placeholder`: `MediaPlaceholder` with `kind="video"` renders `role="img"` with the given `aria-label`; every non-null `HOME_MEDIA.src` exists under `public/`.
- [ ] **Step 2: Run** `pnpm test -- tests/unit/home-model.test.ts`. Expected: FAIL (modules not found).
- [ ] **Step 3: Implement** `home-facts.ts` and `home-model.ts`; copy the two F reference files and this plan.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** `feat: home model and facts for the direction F Inicio`.

### Task 2: Small building blocks

**Files:**
- Create: `src/app/ui/eyebrow.ts`, `src/app/ui/section-heading.ts`, `src/app/ui/home/quick-access-card.ts`, `src/app/ui/home/specialty-tile.ts`
- Test: `tests/unit/home-blocks.test.ts`

**Interfaces:**
- `Eyebrow`, selector `app-eyebrow`, input `tone: 'light' | 'dark'` (default `'light'`), content projection. Uppercase, letter-spaced, small; a 3 px red bar before the text.
- `SectionHeading`, selector `app-section-heading`, inputs `eyebrow?: string`, `heading: string` (required), `level: 2 | 3` (default 2), `tone: 'light' | 'dark'`.
- `QuickAccessCard`, selector `a[appQuickAccess]`, inputs `title`, `caption`, `emergency: boolean` (default false). White card, line border, shadow token; `emergency` adds a 4 px red top border. Whole card is the link; min height 44 px.
- `SpecialtyTile`, selector `a[appSpecialtyTile]`, input `name`. Compact tile with the name and a red `→` (decorative, `aria-hidden`).

- [ ] **Step 1: Write the failing tests** (TestBed): each component renders its inputs; `QuickAccessCard` with `emergency` has class `qa-card--emergency`; `SectionHeading` renders an `h2` by default and an `h3` with `level=3`.
- [ ] **Step 2: Run** `pnpm test -- tests/unit/home-blocks.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** with component-scoped styles using `var(--hsm-*)` tokens only.
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** `feat: eyebrow, section heading, quick-access card and specialty tile`.

### Task 3: Feature block, stat, story band, news item

**Files:**
- Create: `src/app/ui/home/feature-block.ts`, `src/app/ui/home/stat.ts`, `src/app/ui/home/story-band.ts`, `src/app/ui/home/news-item.ts`
- Test: `tests/unit/home-blocks.test.ts` (extend)

**Interfaces:**
- `FeatureBlock`, selector `app-feature-block`, inputs `eyebrow`, `heading`, `text`, `href`, `linkLabel`, `media: { src: string | null; alt: string }`, `reverse: boolean` (null `src` renders `app-media-placeholder kind="image"`). Photo and text side by side on `#eef3fa`; `reverse` swaps sides on desktop; stacked on a phone.
- `Stat`, selector `app-stat`, inputs `value?: number`, `suffix?: string`, `label: string`, `caption?: string`. Red 4 px left bar. With `value`, it renders the final text (`70+`) on the server and before hydration; in the browser it counts up from 0 once, when ≥ 50 % visible (`IntersectionObserver`), over ≤ 1.2 s, and not at all under `prefers-reduced-motion: reduce`. The final number is always in the accessible text (`aria-label`), so screen readers never hear intermediate values.
- `StoryBand`, selector `app-story-band`, input `stories: HomeModel['stories']`. Deep-blue band: eyebrow «Historias de pacientes», heading, text, `appButton variant="on-dark"` «Más historias de pacientes» to `moreHref`, and a media panel: `HOME_MEDIA.storyVideo` (a `video` placeholder while `src` is null; a `<video controls preload="none">` once it has a file), with the first story card's title as caption.
- `NewsItem`, selector `a[appNewsItem]`, inputs `title`, `date`, `image`. 3 px blue top line, image, date, title.

- [ ] **Step 1: Write the failing tests**: `Stat` renders `70+` without animation when `matchMedia('(prefers-reduced-motion: reduce)')` matches; `Stat` has `aria-label="70+ Camas hospitalarias"`; `FeatureBlock` with `reverse` has class `feature--reverse`; `NewsItem` renders date and title.
- [ ] **Step 2: Run** `pnpm test -- tests/unit/home-blocks.test.ts`. Expected: the new tests FAIL.
- [ ] **Step 3: Implement** the four components (tokens only; no animation library).
- [ ] **Step 4: Run** the same command. Expected: PASS.
- [ ] **Step 5: Commit** `feat: feature block, animated stat, story band and news item`.

### Task 4: Inicio page and wiring

**Files:**
- Create: `src/app/ui/home/home-page.ts`
- Modify: `src/app/features/published-page.ts` (mount `app-home-page` for `/`; remove `homeVariant` and the `page-home` class)
- Modify: `src/app/ui/content-block.ts` (remove the `hero`, `quick`, `services`, `excellence` (home only), `doctors`, `stories`, `reasons`, `news` branches; keep `service-excellence`, `service-letters`, `about-hero`, `visiting`, `resources`)
- Modify: `src/app/ui/home-sections.ts` (delete `HomeHero`, `QuickAccess`, `ServiceTiles`, `homeTiles` if nothing else imports them; keep `Excellence`, `homeExcellence`)
- Modify: `src/styles.css` (remove rules used only by the old Inicio sections: `.home-*`, `.quick-access`, `.service-tile*`, `.story-*`, `.reason-*`, `.news-*`, `.page-home …`; grep each selector first and keep anything another page uses)

**Interfaces:**
- `HomePage`, selector `app-home-page`, input `layout: ContentBlock[]` (required); computes `homeModel(layout)`. Sections in this order, each a `<section>` with an `aria-labelledby` heading:

| # | Section | Content and links |
|---|---|---|
| 1 | Hero (`#082650`) | `app-eyebrow tone=dark` «Centro de excelencia en cirugía bariátrica»; `h1` «Liderando la atención médica con tecnología de punta en Guayaquil»; `appButton on-dark` «Pedir una cita» → `/contactanos/`; `appButton outline` (on dark: white border and text) «Encuentra un médico» → `/encuentra-a-un-medico/`; rounded photo `HOME_MEDIA.hero` with a floating white `app-stat` from `HOME_FACTS.patients` |
| 2 | Quick access (overlaps the hero bottom by ~48 px on desktop) | Resultados «Laboratorio e imágenes» → `/guia-al-paciente-y-visitante/resultados/`; Autoadmisión «Llega con tu ingreso listo» → `/guia-al-paciente-y-visitante/autoadmision/`; Subida de informes «Exámenes e imágenes externos» → `/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/`; Emergencia (`emergency`) caption = `SITE_CONTACT.emergency.label` → `telHref(SITE_CONTACT.emergency.tel)`. 4 columns desktop, 2 × 2 phone |
| 3 | Specialties | `app-section-heading` eyebrow «Especialidades», heading «Nuestros doctores se especializan en ti», link «Todas las especialidades →» → `/servicios/`; 8 `appSpecialtyTile` from `homeModel.specialties`, 4 per row desktop, 2 per row phone |
| 4 | Centres of excellence (`#eef3fa`) | `FeatureBlock` «Cirugía Bariátrica» «Un nuevo comienzo para una vida saludable» → `/servicios/cirugia-bariatrica/`, media `HOME_MEDIA.bariatric`; `FeatureBlock reverse` «Cirugía Mínimamente Invasiva» «Conoce el centro» → `/servicios/`, media `HOME_MEDIA.minimallyInvasive` (placeholder) |
| 5 | Counters | `app-stat` × 3: `HOME_FACTS.beds`, `HOME_FACTS.professionals`, `HOME_FACTS.certification` (no number) |
| 6 | Patient stories | `app-story-band [stories]` |
| 7 | News | heading «Avances y noticias», link «Todas las noticias →» → `/noticia/`; 3 `appNewsItem` from `homeModel.news` |

Dropped from Inicio: insurer logos (`[1]`), service tiles (`[3]`), doctors block text (`[5]`, its counters move to sections 1 and 5), «¿Por qué elegirnos?» (`[7]`).

- [ ] **Step 1: Implement** `HomePage` and the wiring above.
- [ ] **Step 2: Run** `pnpm build` (prerender). Expected: exit 0; `dist/**/browser/index.html` holds «Liderando la atención médica» and `70+`.
- [ ] **Step 3: Run** `pnpm test`. Expected: PASS (architecture and contact guards included).
- [ ] **Step 4: Commit** `feat: direction F Inicio page`.

### Task 5: Inicio e2e tests; retire old Inicio specs

**Files:**
- Create: `tests/e2e/inicio-f.spec.ts`
- Modify or delete: `tests/e2e/home-defects.spec.ts`, and the Inicio-only assertions in `section-variants.spec.ts`, `visual-polish.spec.ts`, `visual-structure.spec.ts`, `accessible-image-defects.spec.ts`, `skeleton.spec.ts` (keep each assertion that still applies; say in the PR body which ones were removed and why)

- [ ] **Step 1: Write the e2e tests** (they fail on main and pass after Task 4):
  - At 1440 px: `sections in order` (hero, quick access, specialties, centres, counters, stories, news by their headings); `one h1`; `hero is deep blue` (`rgb(8, 38, 80)`); `emergency card` has `href="tel:+59342404650"` and a red top border `rgb(244, 51, 71)`; `links match the table` (Task 4, exact `href`s); `quick access overlaps the hero` (card top < hero bottom).
  - `prerendered counters`: fetch `/` HTML (no JS) and find `100K+`, `70+`, `90+`.
  - `reduced motion`: with `reducedMotion: 'reduce'`, `70+` is visible at once after scrolling to the counters.
  - `palette only`: every computed `color`, `background-color`, `border-top-color` of elements inside `main` is white, transparent, or one of the palette values (allow the token text greys already in `theme.css`; list them in the test).
  - At 390 × 844: `no horizontal overflow`; `specialties are 2 columns` (two distinct tile `x` positions); `quick access is 2 × 2`; `page height ≤ 1.1 ×` the height of `docs/design/direction-f/f-phone.html` rendered at 390 px.
- [ ] **Step 2: Run** `pnpm test:e2e tests/e2e/inicio-f.spec.ts`. Expected: PASS.
- [ ] **Step 3: Update or delete** the old Inicio specs listed above; run `pnpm test:e2e`. Expected: PASS.
- [ ] **Step 4: Commit** `test: direction F Inicio e2e; retire old Inicio assertions`.

### Task 6: Parity against F and the content check for other pages

**Files:**
- Create: `docs/parity/inicio-vs-f.md` (+ screenshots under `docs/parity/inicio-vs-f/`)
- Create: `docs/parity/inicio-diff.md`

- [ ] **Step 1: Screenshot** with Playwright `/` on the branch and the two F references at 1440 and 390 px (full page); commit them side by side in `docs/parity/inicio-vs-f.md` with one note per section: matches, or the difference and its reason (photo choice, real copy, no video).
- [ ] **Step 2: Run** `node scripts/visual-diff.mjs 02e7633 --element main` and write its report to `docs/parity/inicio-diff.md`. Expected: every priority route except `/` passes at 375, 768 and 1440 px; `/` is listed as an expected change.
- [ ] **Step 3: Run** `.paseo/plugins/playbooks/scripts/checks.sh`. Expected: exit 0.
- [ ] **Step 4: Commit** `docs: Inicio parity against direction F`.
