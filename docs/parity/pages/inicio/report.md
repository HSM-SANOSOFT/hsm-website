# Inicio - Hospital Santamaria

- URL: /
- Verdict: **above 10% threshold** (pixelmatch 375: 41.51%, 768: 32%, 1440: 30%; threshold 0.1)
- Capture: /root/import/site/inicio.html
- Content checklist: **39/39** extracted headings/text blocks appear in rendered main.
- Images: 42 local referenced images.
- Links extracted: 21. Interactive destinations need manual review.

## Checklist

- [x] Liderando la Atención Médica con Tecnología de Punta en Guayaquil
- [x] Centro de Excelencia en Cirugía Bariátrica
- [x] Citas
- [x] Encuentra un doctor
- [x] Pacientes y visitantes
- [x] Consulta Externa
- [x] Hospitalización
- [x] Emergencia
- [x] Especialidades
- [x] Especialidades & servicios
- [x] Centros de Excelencia en Cirugía Mínimamente Invasiva
- [x] Cirugía
- [x] Cirugía Bariatrica
- [x] Maternidad
- [x] Radiología
- [x] Neurocirugía
- [x] Gastroenterología
- [x] Urología
- [x] Ortopedia
- [x] Nuestros doctores se especializan en ti.
- [x] En el Hospital Santamaria de Guayaquil, nuestro equipo de médicos expertos está comprometido con tu salud, utilizando las más recientes innovaciones médicas para ofrecer tratamientos personalizados. Nuestra dedicación se refleja en cada consulta, ase
- [x] Testimonio de nuestro paciente
- [x] Especialistas en resolver los casos médicos más desafiantes
- [x] En el Hospital Santamaria, nuestros especialistas se enfrentan a los retos médicos más complejos con la ayuda de tecnología avanzada y un enfoque centrado en el ser humano. Nos dedicamos a ofrecer atención de calidad y a comprometernos con tu recuper
- [x] ¿Por qué elegirnos?
- [x] ¿Por qué elegir Hospital Santamaria?
- [x] Atención centrada en el paciente:
- [x] En el Hospital Santamaria, cada paciente es único. Nuestro enfoque personalizado asegura que recibas la atención y el cuidado que mereces, con un equipo dedicado a tu bienestar y recuperación.
- [x] Líderes en atención médica:
- [x] Nos destacamos en Guayaquil por nuestra excelencia médica, brindando tratamientos de alta calidad respaldados por especialistas experimentados y las últimas tecnologías en salud.
- [x] Alianzas para tu salud:
- [x] Te ofrecemos acceso a una red extensa de seguros médicos en Guayaquil, facilitando un servicio integral y asequible que cuida de ti en cada etapa de tu tratamiento.
- [x] Pioneros en nuevas tecnologías médicas:
- [x] Adoptamos las más recientes innovaciones tecnológicas para ofrecer tratamientos efectivos y vanguardistas, posicionándonos a la cabeza del cuidado médico en Guayaquil.
- [x] Avances y noticias de última hora
- [x] UNA FRACTURA VERTEBRAL QUE PUDO DEJARLO INMÓVIL: LA CIRUGÍA QUE LE DEVOLVIÓ LA ESTABILIDAD.
- [x] CUANDO LA RODILLA FALLA, CADA MINUTO CUENTA: ASÍ FUE LA INTERVENCIÓN QUE EVITÓ COMPLICACIONES
- [x] PEQUEÑO EN TAMAÑO, INMENSO EN AMOR: ASÍ LLEGÓ A SUS VIDAS
- [x] CADA INHALACIÓN ERA DOLOR: EL CAMBIO QUE LE DEVOLVIÓ EL AIRE Y LA PAZ

## Visual comparison

| Viewport | Source size | Nuxt size | Captures |
| --- | --- | --- | --- |
| 375 | 375×10532 | 375×14100 | [Nuxt](new-375.png) · Source: /root/import/screens/inicio-375.png |
| 768 | 862×4959 | 768×8416 | [Nuxt](new-768.png) · Source: /root/import/screens/inicio-768.png |
| 1440 | 1440×6542 | 1440×6988 | [Nuxt](new-1440.png) · Source: /root/import/screens/inicio-1440.png |

**Open visual review:** compare screenshots section by section with the source captures. The verdict remains major diffs until a reviewer checks section composition at 375, 768 and 1440; matching dimensions or content do not prove visual equivalence.

**Deliberate changes:** contact submissions disabled pending later adapter; documented horizontal overflow corrected; WordPress-dependent scripts/forms and WooCommerce-only “Related products” heading removed.

## Live visual review

- Baseline: read-only GETs of the live public page; capture-only CSS reveals entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Angular on the right.

| Width | Live | Angular | Captures |
| --- | --- | --- | --- |
| 375 | 375×10710 | 375×15217 | Live baseline outside Git · [Angular](new-375.png) |
| 768 | 862×4914 | 768×12641 | Live baseline outside Git · [Angular](new-768.png) |
| 1440 | 1440×6431 | 1440×12263 | Live baseline outside Git · [Angular](new-1440.png) |

- **Verdict: above 10% threshold.** Pixelmatch: 375 **41.51%**, 768 **32%**, 1440 **30%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.

- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.
