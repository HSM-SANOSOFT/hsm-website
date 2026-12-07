# Angular visual phase: measured outcome

The 13 priority paths were compared to the read-only live captures in `/root/import/screens-live` at viewport widths 375, 768 and 1440. The reference layout geometry and computed styles are in [`layout-spec/`](layout-spec/); `scripts/extract-layout-spec.mjs` reads the separate, read-only Nuxt reference on port 3000 and blocks patient iframe navigation. Angular screenshots and side-by-side comparisons are under `pages/` and `medicos/`. `scripts/measure-priority.mjs` compares native-width screenshots with pixelmatch threshold 0.1, pads shorter pages white, and crops source overflow at the viewport edge. Differences in missing content, layout and total page height are counted, not scaled away.

| Path slug | 375 | 768 | 1440 | Average | All widths ≤10%? |
| --- | ---: | ---: | ---: | ---: | --- |
| inicio | 54.93% | 40.29% | 42.55% | 45.92% | No |
| nosotros | 50.25% | 42.59% | 36.75% | 43.20% | No |
| servicios | 28.93% | 29.21% | 30.30% | 29.48% | No |
| cirugia-bariatrica | 29.29% | 19.14% | 23.89% | 24.11% | No |
| convenios-seguros | 43.66% | 30.78% | 30.70% | 35.05% | No |
| encuentra-a-un-medico | 24.28% | 39.22% | 41.90% | 35.13% | No |
| dr-hidalgo-alex | 54.42% | 29.86% | 30.55% | 38.28% | No |
| dr-santamaria-villacis-raul-clemente | 31.42% | 18.81% | 20.13% | 23.45% | No |
| contactanos | 51.83% | 27.79% | 33.80% | 37.81% | No |
| guia-al-paciente-y-visitante | 51.71% | 49.91% | 49.10% | 50.24% | No |
| autoadmision | 8.02% | 4.83% | 3.46% | 5.44% | Yes |
| resultados | 7.29% | 5.15% | 3.80% | 5.41% | Yes |
| subida-de-informes-de-examenes-e-imagenes-externos | 8.02% | 4.83% | 3.46% | 5.44% | Yes |

**Contact form:** the Nuxt reference has a visible form; the Angular form is visible but intentionally disabled because no contact submission adapter exists. The comparison now measures the reference form and Angular form bounding rectangles and masks only those rectangles, without reading or entering field values. Masked differences are **51.01% / 27.39% / 33.76%**; the raw values above remain the primary scores. The form's different vertical placement increases page height, so hiding its pixels does not erase layout mismatch.

**Iteration verdict:** The shared header/footer and patient portal templates reduced portal differences to ≤10%. Doctor profiles improved at tablet/desktop but not enough at mobile. Section-height matching for home, services and the patient guide did not recover the missing composition; home worsened from its pre-phase average of 34.58% to 45.92% and contact worsened after the visible form was added. Following Raul's rule to stop on a pass that does not improve a page's average by ≥3 points, these 10 paths are plateaued and remain **pending visual work**. The broad height clamps are not a substitute for the source's images, carousels, widgets, card composition and responsive behavior. Do not merge or deploy as visually equivalent.

Other verified work: the build prerenders 82 paths; the e2e suite asserts HTTP 200, canonical URL, and exact inventoried title/description (including absent descriptions) for all paths. The patient iframe URLs are unchanged and never inspected. Route and test success does not establish visual fidelity or complete content parity.
