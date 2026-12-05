# Convenios - Hospital Santamaria

- URL: /servicios/convenios-seguros/
- Verdict: **minor diffs** (pixelmatch 375: 2.16%, 768: 4.05%, 1440: 2.59%; threshold 0.1)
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

- Baseline: read-only GETs of the live public page; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Nuxt on the right. The full live 375/768 captures remain outside Git.

| Width | Live | Nuxt | Captures |
| --- | --- | --- | --- |
| 375 | 375×6961 | 375×6961 | [Live baseline](/root/import/screens-live/convenios-seguros-375.png) · [Nuxt](new-375.png) |
| 768 | 768×3629 | 768×3629 | [Live baseline](/root/import/screens-live/convenios-seguros-768.png) · [Nuxt](new-768.png) |
| 1440 | 1440×3020 | 1440×3020 | [Live baseline](/root/import/screens-live/convenios-seguros-1440.png) · [Nuxt](new-1440.png) |

- **Verdict: minor diffs.** Pixelmatch: 375 **2.16%**, 768 **4.05%**, 1440 **2.59%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.
