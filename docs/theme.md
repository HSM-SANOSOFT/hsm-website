# Theme tokens

`src/styles/theme.css` is imported first by `src/styles.css`. It contains two layers: **primitive** values (`--hsm-primitive-*`) and **semantic** aliases (`--hsm-*`). A semantic alias points directly to a primitive, never another semantic alias. Site CSS and inline templates consume semantic aliases only. The 29 previously published `--hsm-*` names remain compatible, including `--hsm-content-width`, `--hsm-hero-leading`, and `--hsm-white`.

## Current palette and roles

| Role | Semantic alias | Primitive value |
| --- | --- | --- |
| Accent | `--hsm-blue`, `--hsm-accent` | `#13448c` |
| Accent hover | `--hsm-blue-hover`, `--hsm-accent-hover` | `#0d326b` |
| Accent pressed | `--hsm-blue-pressed`, `--hsm-accent-pressed` | `#082650` |
| Surface | `--hsm-surface` | `#f8f9f8` |
| White surface/text | `--hsm-white` | `#fff` |
| Ink | `--hsm-ink` | `#000` |
| Muted | `--hsm-muted` | `#888a8f` |
| Border / line | `--hsm-border`, `--hsm-line` | `#c9d0db`, `#dde4ea` |
| Focus | `--hsm-focus` | `#13448c` |
| Overlays | `--hsm-overlay-clear`, `--hsm-overlay-about`, `--hsm-overlay-story`, `--hsm-overlay-tile` | `transparent`, `#061c4266`, `#051c4277`, `#061d4099` |

Additional exact-value colors for the WhatsApp link, quick-access divider and pressed state, disabled contact button, video placeholder, and individual card borders live in the same primitive palette with purpose-named semantic aliases. Example overlay: `linear-gradient(var(--hsm-overlay-clear), var(--hsm-overlay-tile))`.

## Type

`--hsm-font` resolves to Poppins with Arial/sans-serif fallbacks. Four `@font-face` descriptors retain literal family names and weights because font-face descriptor substitution is not a consumer token; consumer text uses `--hsm-font`, `--hsm-type-*`, `--hsm-weight-*`, `--hsm-leading-*`, and the named roles below. Size and line-height values retain source decimals, not rounded scales.

| Role | Size / line-height desktop | Tablet (≤800px) | Phone (≤500px) |
| --- | --- | --- | --- |
| Hero `--hsm-hero-title` / `--hsm-hero-leading` | 39.744px / 1.2 | 20.736px / 1.2 | 24px / 1.2 |
| Page `--hsm-page-size` / `--hsm-page-line` | 43.2px / 56.16px | 23.04px / 29.952px | 26.4px / 34.32px |
| Section `--hsm-section-size` / `--hsm-section-line` | 39.744px / 47.6928px | 20.736px / 24.8832px | 24px / 28.8px |
| Subtitle `--hsm-subtitle-size` / `--hsm-subtitle-line` | 28.8px / 34.56px | 17.28px / 20.736px | 21.6px / 25.92px |
| Eyebrow `--hsm-eyebrow-size` / `--hsm-eyebrow-line` | 11.52px / 16.128px | 11px / 15.4px | unchanged from tablet |
| Card `--hsm-card-size` / `--hsm-card-line` | 21.6px / 28.08px | 11.52px / 14.976px | 14.4px / 18.72px |
| Value `--hsm-value-size` / `--hsm-value-line` | 27px / 35.1px | 25px / 32.5px | 23px / 29.9px |

## Spacing, shape, layout

The original spacing scale remains `--hsm-space-1` 10px, `--hsm-space-2` 20px, `--hsm-space-3` 30px and `--hsm-space-4` 50px. Exact spacing and geometry outside that scale use `--hsm-dimension-*` aliases to same-valued primitives; these values are not rounded into a new scale. The existing radius is `--hsm-radius` 3px; the round floating link uses `--hsm-radius-pill` 50%. `--hsm-shadow` remains `0 6px 18px #12396820`. `--hsm-content-width` remains 1336px.

**Breakpoint constants:** tablet `@media (max-width: 800px)` and phone `@media (max-width: 500px)`. CSS variables cannot parameterize media-query bounds; the literal 800px and 500px are documented constants and the only non-hairline pixel values left in site styles. Responsive semantic aliases override only their corresponding primitive values; they do not change the stylesheet selectors or cascade.

When adding styling, add literal colors, type, spacing, radii or shadows to the primitive layer first; define a purpose-based semantic alias directly to that primitive and consume `var(--hsm-...)` in the site. Keep source-driven image dimensions and content spacing data separate. Place reusable UI rules in the owning component stylesheet under `src/app/ui/`, route-specific layout in `src/app/features/`, and only resets and base typography in `src/styles.css`. Do not add a Material theme or dark mode.
