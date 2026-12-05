# Contáctanos - Hospital Santamaria

- URL: /contactanos/
- Verdict: **major diffs** (pixelmatch 375: 30.98%, 768: 3.81%, 1440: 7.18%; threshold 0.1)
- Capture: /root/import/site/contactanos.html
- Content checklist: **22/22** extracted headings/text blocks appear in rendered main.
- Images: 1 local referenced images.
- Links extracted: 10. Interactive destinations need manual review.

## Checklist

- [x] Inicio
- [x] Contáctanos
- [x] ¿Cómo podemos ayudarte?
- [x] Obtener atención
- [x] Explora las opciones de atención del Hospital Santamaria, encuentra un doctor y programa una cita.
- [x] Directorio telefónico
- [x] Busca en el directorio telefónico los contactos de programas y servicios.
- [x] Facturación y seguros
- [x] Contáctanos para asistencia con facturación, seguros y preguntas frecuentes.
- [x] Contáctenos
- [x] Información
- [x] Horario de oficina:
- [x] 7:30am - 5:00pm
- [x] 042404650
- [x] Horario de atención:
- [x] 24 horas
- [x] 0983342724
- [x] Ubicación:
- [x] Lorenzo de Garaycoa 3209 y Argentina, Guayaquil, Ecuador.
- [x] Email:
- [x] info@hospitalsantamaria.com.ec
- [x] Redes Sociales

## Visual comparison

| Viewport | Source size | Nuxt size | Captures |
| --- | --- | --- | --- |
| 375 | 375×4432 | 375×6275 | [Nuxt](new-375.png) · Source: /root/import/screens/contactanos-375.png |
| 768 | 768×3096 | 768×3643 | [Nuxt](new-768.png) · Source: /root/import/screens/contactanos-768.png |
| 1440 | 1440×3414 | 1440×3577 | [Nuxt](new-1440.png) · Source: /root/import/screens/contactanos-1440.png |

**Open visual review:** compare screenshots section by section with the source captures. The verdict remains major diffs until a reviewer checks section composition at 375, 768 and 1440; matching dimensions or content do not prove visual equivalence.

**Deliberate changes:** contact submissions disabled pending later adapter; documented horizontal overflow corrected; WordPress-dependent scripts/forms and WooCommerce-only “Related products” heading removed.

## Live visual review

- Baseline: read-only GETs of the live public page; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Nuxt on the right. The full live 375/768 captures remain outside Git.

| Width | Live | Nuxt | Captures |
| --- | --- | --- | --- |
| 375 | 375×4432 | 375×5178 | [Live baseline](/root/import/screens-live/contactanos-375.png) · [Nuxt](new-375.png) |
| 768 | 768×3096 | 768×3072 | [Live baseline](/root/import/screens-live/contactanos-768.png) · [Nuxt](new-768.png) |
| 1440 | 1440×3414 | 1440×3304 | [Live baseline](/root/import/screens-live/contactanos-1440.png) · [Nuxt](new-1440.png) |

- **Verdict: major diffs.** Pixelmatch: 375 **30.98%**, 768 **3.81%**, 1440 **7.18%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.

The live MetForm wrapper is empty in these captures. Nuxt deliberately presents the local form to visitors instead of hiding it for a better screenshot; submissions return an unavailable message and never forward or store patient/contact data. This visible form causes the largest mobile height difference.

- **Intentional diff (visible safe contact form):** source MetForm mounts into an empty JS wrapper; Nuxt keeps the local non-forwarding form visible. Excluding the entire form section from both pages and re-aligning the following content yields 375 **21.83%**, 768 **21.69%**, 1440 **30.24%**. Unmasked scores above remain the page-level verdict.
