# Guia al paciente y visitante - Hospital Santamaria

- URL: /guia-al-paciente-y-visitante/
- Verdict: **above 10% threshold** (pixelmatch 375: 61.14%, 768: 49.42%, 1440: 51.44%; threshold 0.1)
- Capture: /root/import/site/guia-al-paciente-y-visitante.html
- Content checklist: **14/14** extracted headings/text blocks appear in rendered main.
- Images: 7 local referenced images.
- Links extracted: 1. Interactive destinations need manual review.

## Checklist

- [x] inicio
- [x] Paciente y visitante
- [x] Guía para Pacientes y Visitantes
- [x] Bienvenido alHospital Santamaria
- [x] El ingreso de pacientes para consulta externa es por Lorenzo de Garaycoa 3208 y San Martín. El ingreso de emergencia es por Rumichaca y San Martín. Si usted cuenta con algún seguro privado, favor mencionarlo a la asesora para brindarle la información
- [x] Horarios de visita
- [x] En Piso
- [x] De 8h00 a 19h00
- [x] En UCI
- [x] De 13h00 a 13h30
- [x] Recursos para pacientes
- [x] Preguntas frecuentes
- [x] Departamentos de emergencia
- [x] Quejas y comentarios

## Visual comparison

| Viewport | Source size | Nuxt size | Captures |
| --- | --- | --- | --- |
| 375 | 375×5202 | 375×5687 | [Nuxt](new-375.png) · Source: /root/import/screens/guia-al-paciente-y-visitante-375.png |
| 768 | 768×2738 | 768×3595 | [Nuxt](new-768.png) · Source: /root/import/screens/guia-al-paciente-y-visitante-768.png |
| 1440 | 1440×3210 | 1440×3437 | [Nuxt](new-1440.png) · Source: /root/import/screens/guia-al-paciente-y-visitante-1440.png |

**Open visual review:** compare screenshots section by section with the source captures. The verdict remains major diffs until a reviewer checks section composition at 375, 768 and 1440; matching dimensions or content do not prove visual equivalence.

**Deliberate changes:** contact submissions disabled pending later adapter; documented horizontal overflow corrected; WordPress-dependent scripts/forms and WooCommerce-only “Related products” heading removed.

## Live visual review

- Baseline: read-only GETs of the live public page; capture-only CSS reveals entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Angular on the right.

| Width | Live | Angular | Captures |
| --- | --- | --- | --- |
| 375 | 375×5202 | 375×6064 | Live baseline outside Git · [Angular](new-375.png) |
| 768 | 768×2738 | 768×3407 | Live baseline outside Git · [Angular](new-768.png) |
| 1440 | 1440×3210 | 1440×3739 | Live baseline outside Git · [Angular](new-1440.png) |

- **Verdict: above 10% threshold.** Pixelmatch: 375 **61.14%**, 768 **49.42%**, 1440 **51.44%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.
