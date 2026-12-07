# Servicios - Hospital Santamaria

- URL: /servicios/
- Verdict: **above 10% threshold** (pixelmatch 375: 35.72%, 768: 25.89%, 1440: 29.39%; threshold 0.1)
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

- Baseline: read-only GETs of the live public page; capture-only CSS reveals entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Angular on the right.

| Width | Live | Angular | Captures |
| --- | --- | --- | --- |
| 375 | 375×7857 | 375×9610 | Live baseline outside Git · [Angular](new-375.png) |
| 768 | 768×3786 | 768×5995 | Live baseline outside Git · [Angular](new-768.png) |
| 1440 | 1440×3979 | 1440×5067 | Live baseline outside Git · [Angular](new-1440.png) |

- **Verdict: above 10% threshold.** Pixelmatch: 375 **35.72%**, 768 **25.89%**, 1440 **29.39%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.
