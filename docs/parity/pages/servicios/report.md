# Servicios - Hospital Santamaria

- URL: /servicios/
- Verdict: **major diffs** (provisional; section-by-section visual review pending)
- Capture: /root/import/site/servicios.html
- Content checklist: **57/57** extracted headings/text blocks appear in rendered main.
- Images: 3 local referenced images.
- Links extracted: 40. Interactive destinations need manual review.

## Checklist

- [x] Especilidades & servicios
- [x] Especialidades Médicas Servicios de Emergencia y Diagnósticos
- [x] Especialidades & servicios
- [x] Centros de Excelencia en Cirugía Mínimamente Invasiva
- [x] Cirugía
- [x] Cirugía Bariatrica
- [x] Maternidad
- [x] Radiología
- [x] Neurocirugía
- [x] Gastroenterología
- [x] Urología
- [x] Traumatología
- [x] Explorar todas las especialidades y servicios
- [x] Explorar de la A a la Z
- [x] A
- [x] Anestesiología
- [x] Ambulancia
- [x] Apéndice
- [x] C
- [x] Cirugía Bariátrica
- [x] Cirugía General
- [x] Cirugía Vascular
- [x] E
- [x] Endocrinología
- [x] Endoscopia
- [x] Emergencias
- [x] F
- [x] Farmacia
- [x] G
- [x] Ginecología
- [x] H
- [x] Hospitalización
- [x] Hospital del Dia
- [x] L
- [x] Laboratorio Clínico
- [x] Laboratorio Patología
- [x] M
- [x] Medicina General
- [x] Medicina Interna
- [x] N
- [x] Nefrología
- [x] Neumología
- [x] Neurología
- [x] Nutrición
- [x] Neonatología
- [x] O
- [x] Odontología
- [x] Otorrinolaringología
- [x] Oncológicas
- [x] P
- [x] Pediatría
- [x] R
- [x] Rayos X
- [x] T
- [x] Tomografía
- [x] U
- [x] Unidad de Cuidado Intensivos [UCI]

## Visual comparison

| Viewport | Source size | Nuxt size | Captures |
| --- | --- | --- | --- |
| 375 | 375×7857 | 375×7490 | [Nuxt](new-375.png) · Source: /root/import/screens/servicios-375.png |
| 768 | 768×3786 | 768×4365 | [Nuxt](new-768.png) · Source: /root/import/screens/servicios-768.png |
| 1440 | 1440×3979 | 1440×3760 | [Nuxt](new-1440.png) · Source: /root/import/screens/servicios-1440.png |

**Open visual review:** compare screenshots section by section with the source captures. The verdict remains major diffs until a reviewer checks section composition at 375, 768 and 1440; matching dimensions or content do not prove visual equivalence.

**Deliberate changes:** contact submissions disabled pending later adapter; documented horizontal overflow corrected; WordPress-dependent scripts/forms and WooCommerce-only “Related products” heading removed.

## Live visual review

- Baseline: read-only GETs of the live public page on 2026-12-04; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.jpg): four fixed-distance bands from the top, live on the left, Nuxt on the right. Compare the original 375/768 captures as well before downgrading a verdict.

| Width | Live | Nuxt | Captures |
| --- | --- | --- | --- |
| 375 | 375×7857 | 375×7736 | [Live baseline](/root/import/screens-live/servicios-375.png) · [Nuxt](new-375.png) |
| 768 | 768×3786 | 768×4565 | [Live baseline](/root/import/screens-live/servicios-768.png) · [Nuxt](new-768.png) |
| 1440 | 1440×3979 | 1440×3875 | [Live baseline](/root/import/screens-live/servicios-1440.png) · [Nuxt](new-1440.png) |

- **Current verdict: major diffs** — pending section-by-section assessment against the new live baseline. Do not infer a match from matching text or screenshot heights.
