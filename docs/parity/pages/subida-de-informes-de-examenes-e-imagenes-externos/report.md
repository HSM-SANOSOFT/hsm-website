# Subida de informes externos - Hospital Santamaria

- URL: /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/
- Verdict: **matches** (pixelmatch 375: 0.64%, 768: 0.47%, 1440: 0.26%; threshold 0.1)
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

- Baseline: read-only GETs of the live public page; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in `/root/import/screens-live/`.
- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Nuxt on the right. The full live 375/768 captures remain outside Git.

| Width | Live | Nuxt | Captures |
| --- | --- | --- | --- |
| 375 | 375×2614 | 375×2614 | [Live baseline](/root/import/screens-live/subida-de-informes-de-examenes-e-imagenes-externos-375.png) · [Nuxt](new-375.png) |
| 768 | 768×1655 | 768×1655 | [Live baseline](/root/import/screens-live/subida-de-informes-de-examenes-e-imagenes-externos-768.png) · [Nuxt](new-768.png) |
| 1440 | 1440×1843 | 1440×1843 | [Live baseline](/root/import/screens-live/subida-de-informes-de-examenes-e-imagenes-externos-1440.png) · [Nuxt](new-1440.png) |

- **Verdict: matches.** Pixelmatch: 375 **0.64%**, 768 **0.47%**, 1440 **0.26%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.
