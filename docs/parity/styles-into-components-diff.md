# Component-owned styles: base vs current

- Base: `280bff22a8a8695d6d0445062d30e652a20c7448` (independent checkout; build SHA-256: `107995d86407e1c045fc26dedc1968c933866f741d37fe1f3a51845b86c53357`)
- Current: `b23b60c0eeaf1b60679b5afb637214dca867852e` (current worktree; build SHA-256: `ec74d25174c1a9cbb8344eb31164b5b16473612789a83fe42bf334cb0840b94f`)
- Full-page captures, viewport height 900; widths 375, 768, 1440; animations disabled; child-frame navigation blocked.
- Native RGBA pixelmatch threshold 0.1, shorter screenshot padded white; any changed pixel or dimension fails. No patient iframe contents inspected.
- Result: **39/39 PASS**.

## Comparator negative control

Temporarily changed only `.page-services > app-content-block:nth-child(1)` in `src/app/features/published-page.css` from `height: var(--hsm-dimension-488)` to `height: calc(var(--hsm-dimension-488) + 1px)`. With that 1 px change in the rendered `/servicios/` page, `node scripts/visual-diff.mjs 280bff2` exited **1** (`Visual difference detected`), with **36/39 PASS**. The independent base remained `280bff22a8a8695d6d0445062d30e652a20c7448` (build `107995d86407e1c045fc26dedc1968c933866f741d37fe1f3a51845b86c53357`); current was `e64821e94e03a951d373ece29f5fa18edc639e83` (perturbed build `5646fb64280baa56d34d42166058ea6f3ff8fb26ae1c58c8e636cd0e5cc02971`). The actual report marked `/servicios/` **FAIL** at all three widths: 375×6954 → 375×6955 (65,967 pixels), 768×4431 → 768×4432 (72,374 pixels), and 1440×3824 → 1440×3825 (89,238 pixels). No other route failed. Restored the original CSS line, verified no diff remains in that file, and reran the same command: exit **0**, **39/39 PASS**, as tabulated below. No iframe content was accessed.

| Slug | Public path | Width | Base dimensions | Current dimensions | Different pixels | Ratio | Verdict |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| inicio | / | 375 | 375×4157 | 375×4157 | 0 | 0.000000 | PASS |
| inicio | / | 768 | 768×5037 | 768×5037 | 0 | 0.000000 | PASS |
| inicio | / | 1440 | 1440×3766 | 1440×3766 | 0 | 0.000000 | PASS |
| nosotros | /nosotros/ | 375 | 375×6777 | 375×6777 | 0 | 0.000000 | PASS |
| nosotros | /nosotros/ | 768 | 768×6142 | 768×6142 | 0 | 0.000000 | PASS |
| nosotros | /nosotros/ | 1440 | 1440×6733 | 1440×6733 | 0 | 0.000000 | PASS |
| servicios | /servicios/ | 375 | 375×6954 | 375×6954 | 0 | 0.000000 | PASS |
| servicios | /servicios/ | 768 | 768×4431 | 768×4431 | 0 | 0.000000 | PASS |
| servicios | /servicios/ | 1440 | 1440×3824 | 1440×3824 | 0 | 0.000000 | PASS |
| cirugia-bariatrica | /servicios/cirugia-bariatrica/ | 375 | 375×9063 | 375×9063 | 0 | 0.000000 | PASS |
| cirugia-bariatrica | /servicios/cirugia-bariatrica/ | 768 | 768×8423 | 768×8423 | 0 | 0.000000 | PASS |
| cirugia-bariatrica | /servicios/cirugia-bariatrica/ | 1440 | 1440×7964 | 1440×7964 | 0 | 0.000000 | PASS |
| convenios-seguros | /servicios/convenios-seguros/ | 375 | 375×5978 | 375×5978 | 0 | 0.000000 | PASS |
| convenios-seguros | /servicios/convenios-seguros/ | 768 | 768×3045 | 768×3045 | 0 | 0.000000 | PASS |
| convenios-seguros | /servicios/convenios-seguros/ | 1440 | 1440×2556 | 1440×2556 | 0 | 0.000000 | PASS |
| encuentra-a-un-medico | /encuentra-a-un-medico/ | 375 | 375×8064 | 375×8064 | 0 | 0.000000 | PASS |
| encuentra-a-un-medico | /encuentra-a-un-medico/ | 768 | 768×5141 | 768×5141 | 0 | 0.000000 | PASS |
| encuentra-a-un-medico | /encuentra-a-un-medico/ | 1440 | 1440×2176 | 1440×2176 | 0 | 0.000000 | PASS |
| dr-hidalgo-alex | /encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/ | 375 | 375×2993 | 375×2993 | 0 | 0.000000 | PASS |
| dr-hidalgo-alex | /encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/ | 768 | 768×2401 | 768×2401 | 0 | 0.000000 | PASS |
| dr-hidalgo-alex | /encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/ | 1440 | 1440×2236 | 1440×2236 | 0 | 0.000000 | PASS |
| dr-santamaria-villacis-raul-clemente | /encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/ | 375 | 375×5988 | 375×5988 | 0 | 0.000000 | PASS |
| dr-santamaria-villacis-raul-clemente | /encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/ | 768 | 768×4295 | 768×4295 | 0 | 0.000000 | PASS |
| dr-santamaria-villacis-raul-clemente | /encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/ | 1440 | 1440×3593 | 1440×3593 | 0 | 0.000000 | PASS |
| contactanos | /contactanos/ | 375 | 375×4556 | 375×4556 | 0 | 0.000000 | PASS |
| contactanos | /contactanos/ | 768 | 768×3567 | 768×3567 | 0 | 0.000000 | PASS |
| contactanos | /contactanos/ | 1440 | 1440×2992 | 1440×2992 | 0 | 0.000000 | PASS |
| guia-al-paciente-y-visitante | /guia-al-paciente-y-visitante/ | 375 | 375×4313 | 375×4313 | 0 | 0.000000 | PASS |
| guia-al-paciente-y-visitante | /guia-al-paciente-y-visitante/ | 768 | 768×3740 | 768×3740 | 0 | 0.000000 | PASS |
| guia-al-paciente-y-visitante | /guia-al-paciente-y-visitante/ | 1440 | 1440×3138 | 1440×3138 | 0 | 0.000000 | PASS |
| autoadmision | /guia-al-paciente-y-visitante/autoadmision/ | 375 | 375×1696 | 375×1696 | 0 | 0.000000 | PASS |
| autoadmision | /guia-al-paciente-y-visitante/autoadmision/ | 768 | 768×2093 | 768×2093 | 0 | 0.000000 | PASS |
| autoadmision | /guia-al-paciente-y-visitante/autoadmision/ | 1440 | 1440×1688 | 1440×1688 | 0 | 0.000000 | PASS |
| resultados | /guia-al-paciente-y-visitante/resultados/ | 375 | 375×1598 | 375×1598 | 0 | 0.000000 | PASS |
| resultados | /guia-al-paciente-y-visitante/resultados/ | 768 | 768×1988 | 768×1988 | 0 | 0.000000 | PASS |
| resultados | /guia-al-paciente-y-visitante/resultados/ | 1440 | 1440×1525 | 1440×1525 | 0 | 0.000000 | PASS |
| subida-de-informes-de-examenes-e-imagenes-externos | /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/ | 375 | 375×1696 | 375×1696 | 0 | 0.000000 | PASS |
| subida-de-informes-de-examenes-e-imagenes-externos | /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/ | 768 | 768×2093 | 768×2093 | 0 | 0.000000 | PASS |
| subida-de-informes-de-examenes-e-imagenes-externos | /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/ | 1440 | 1440×1688 | 1440×1688 | 0 | 0.000000 | PASS |
