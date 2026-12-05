# Guia al paciente y visitante - Hospital Santamaria

- URL: /guia-al-paciente-y-visitante/
- Verdict: **matches** (pixelmatch 375: 0.36%, 768: 0.46%, 1440: 0.13%; threshold 0.1)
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

- Baseline: read-only GETs of the live public page; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Nuxt on the right. The full live 375/768 captures remain outside Git.

| Width | Live | Nuxt | Captures |
| --- | --- | --- | --- |
| 375 | 375×5202 | 375×5202 | [Live baseline](/root/import/screens-live/guia-al-paciente-y-visitante-375.png) · [Nuxt](new-375.png) |
| 768 | 768×2738 | 768×2738 | [Live baseline](/root/import/screens-live/guia-al-paciente-y-visitante-768.png) · [Nuxt](new-768.png) |
| 1440 | 1440×3210 | 1440×3210 | [Live baseline](/root/import/screens-live/guia-al-paciente-y-visitante-1440.png) · [Nuxt](new-1440.png) |

- **Verdict: matches.** Pixelmatch: 375 **0.36%**, 768 **0.46%**, 1440 **0.13%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.
