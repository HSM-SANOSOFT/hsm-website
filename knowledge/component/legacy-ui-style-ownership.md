---
type: component
title: Component-owned styles for legacy UI
tags: [angular, css, ui, parity]
updated: 2026-12-28
resource: [src/styles.css, src/styles/theme.css, src/app/ui/, src/app/features/published-page.css, docs/parity/styles-into-components-diff.md]
---

# Component-owned styles for legacy UI

The published-site UI components under `src/app/ui/` own their presentation through component-scoped styles. This includes `bmi-calculator`, `contact-form`, `content-block`, `doctor-card`, `doctor-profile`, `doctor-search`, `home-sections` (the Excellence section on `/servicios/`), `patient-portal`, `service-card`, `site-accordion`, `site-card`, `site-cta`, `site-hero`, and `site-section`. `site-card` and `site-accordion` declare empty local styles because no applicable visual rule needed moving. `patient-frame-url.ts` is a service, not a visual component. The redesigned shell and `src/app/ui/home/` are outside this migration.

`src/styles.css` now contains the theme import, resets, and base typography only. Component selectors moved to the relevant `src/app/ui/*.css` files; `content-block` splits its general and variant rules between `content-block.css` and `content-block-variants.css`. Page-level layout and route-specific positioning live in `src/app/features/published-page.css`. Styles consume existing semantic `--hsm-*` aliases from `src/styles/theme.css`, without changing theme values, markup, published routes, or the generated content manifest.

The migration keeps page-dependent rules at the owning boundary rather than restoring global component selectors: the services/guide direct-child layout belongs to `published-page.css`, while nested content-block and Excellence styles remain with their components. Host-context selectors express parent-page constraints on the content-block template without making its internals global. Rules without matching templates were dropped. This preserves the shared UI boundary while keeping global styles limited to the base layer; visual parity is checked separately rather than assumed from stylesheet structure. The shell, Inicio, iframe URLs and theme token values were not part of this change.

See [the migration comparison](../../docs/parity/styles-into-components-diff.md) and [the verification entry](../test-result/component-style-visual-parity.md). Playbook run: `run_94be80` (research brief: `/root/scratch/evidence/run_94be80/brief.md`). PR: pending; [Forgejo PRs](https://forgejo.hospitalsm.org/hsm/hsm-website/pulls) will contain the review once opened. Do not use the GitHub mirror for this run.
