# Subida de informes externos - Hospital Santamaria

- URL: /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/
- Verdict: **major diffs** (provisional; section-by-section visual review pending)
- Capture: /root/import/site/subida-de-informes-de-examenes-e-imagenes-externos.html
- Content checklist: **0/0** extracted headings/text blocks appear in rendered main.
- Images: 0 local referenced images.
- Links extracted: 0. Interactive destinations need manual review.

## Checklist

- [ ] No source text; verify iframe or directory.

## Visual comparison

| Viewport | Source size | Nuxt size | Captures |
| --- | --- | --- | --- |
| 375 | 375×2614 | 375×2291 | [Nuxt](new-375.png) · Source: /root/import/screens/subida-de-informes-de-examenes-e-imagenes-externos-375.png |
| 768 | 768×1655 | 768×1742 | [Nuxt](new-768.png) · Source: /root/import/screens/subida-de-informes-de-examenes-e-imagenes-externos-768.png |
| 1440 | 1440×1843 | 1440×1516 | [Nuxt](new-1440.png) · Source: /root/import/screens/subida-de-informes-de-examenes-e-imagenes-externos-1440.png |

**Open visual review:** compare screenshots section by section with the source captures. The verdict remains major diffs until a reviewer checks section composition at 375, 768 and 1440; matching dimensions or content do not prove visual equivalence.

**Deliberate changes:** contact submissions disabled pending later adapter; documented horizontal overflow corrected; WordPress-dependent scripts/forms and WooCommerce-only “Related products” heading removed.

## Live visual review

- Baseline: read-only GETs of the live public page on 2026-12-04; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.jpg): four top-to-bottom bands, live on the left, Nuxt on the right. Compare the original 375/768 captures as well before downgrading a verdict.

| Width | Live | Nuxt | Captures |
| --- | --- | --- | --- |
| 375 | 375×2614 | 375×2378 | [Live baseline](/root/import/screens-live/subida-de-informes-de-examenes-e-imagenes-externos-375.png) · [Nuxt](new-375.png) |
| 768 | 768×1655 | 768×1923 | [Live baseline](/root/import/screens-live/subida-de-informes-de-examenes-e-imagenes-externos-768.png) · [Nuxt](new-768.png) |
| 1440 | 1440×1843 | 1440×1514 | [Live baseline](/root/import/screens-live/subida-de-informes-de-examenes-e-imagenes-externos-1440.png) · [Nuxt](new-1440.png) |

- **Current verdict: major diffs** — pending section-by-section assessment against the new live baseline. Do not infer a match from matching text or screenshot heights.
