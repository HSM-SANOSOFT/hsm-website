# Convenios - Hospital Santamaria

- URL: /servicios/convenios-seguros/
- Verdict: **above 10% threshold** (pixelmatch 375: 43.66%, 768: 30.78%, 1440: 30.7%; threshold 0.1)
- Capture: /root/import/site/convenios-seguros.html
- Content checklist: **3/3** extracted headings/text blocks appear in rendered main.
- Images: 22 local referenced images.
- Links extracted: 0. Interactive destinations need manual review.

## Checklist

- [x] Convenios
- [x] Cobertura Médica a través de Aseguradoras
- [x] Los seguros con los que trabajamos

## Visual comparison

| Viewport | Source size | Nuxt size | Captures |
| --- | --- | --- | --- |
| 375 | 375×6961 | 375×2190 | [Nuxt](new-375.png) · Source: /root/import/screens/convenios-seguros-375.png |
| 768 | 768×3629 | 768×1468 | [Nuxt](new-768.png) · Source: /root/import/screens/convenios-seguros-768.png |
| 1440 | 1440×3020 | 1440×1405 | [Nuxt](new-1440.png) · Source: /root/import/screens/convenios-seguros-1440.png |

**Open visual review:** compare screenshots section by section with the source captures. The verdict remains major diffs until a reviewer checks section composition at 375, 768 and 1440; matching dimensions or content do not prove visual equivalence.

**Deliberate changes:** contact submissions disabled pending later adapter; documented horizontal overflow corrected; WordPress-dependent scripts/forms and WooCommerce-only “Related products” heading removed.

## Live visual review

- Baseline: read-only GETs of the live public page; capture-only CSS reveals entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Angular on the right.

| Width | Live | Angular | Captures |
| --- | --- | --- | --- |
| 375 | 375×6961 | 375×5126 | Live baseline outside Git · [Angular](new-375.png) |
| 768 | 768×3629 | 768×5275 | Live baseline outside Git · [Angular](new-768.png) |
| 1440 | 1440×3020 | 1440×5716 | Live baseline outside Git · [Angular](new-1440.png) |

- **Verdict: above 10% threshold.** Pixelmatch: 375 **43.66%**, 768 **30.78%**, 1440 **30.7%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.
