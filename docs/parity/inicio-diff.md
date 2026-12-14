# Inicio redesign: content-only base versus current

- Base: `02e763324f1885a65161b761dfed648efcafc05e`
- Current committed baseline: `66810da2a3945d00cdb78c532bf79bb7e0857c38`; the working-tree touch-target fix is included in these captures.
- First matching `main` element captures, viewport height 900; widths 375, 768, 1440; animations disabled; child-frame navigation blocked. Floating shell overlays (social rail and WhatsApp) hidden in both captures.
- Native RGBA pixelmatch threshold 0.1, shorter screenshot padded white; max difference ratio 0.001. No patient iframe contents inspected.
- Result: **36/36 unchanged-route captures PASS** (zero differing pixels at 375, 768 and 1440 px). The three Inicio captures are intentional differences: the old layout is replaced by direction F. The comparison tool returns nonzero because it also counts Inicio, and writes its raw report to `docs/parity/site-shell-diff.md`.

| Slug | Public path | Width | Base dimensions | Current dimensions | Different pixels | Ratio | Verdict |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| inicio | / | 375 | 375×9860 | 375×3120 | 1445273 | 0.390878 | FAIL |
| inicio | / | 768 | 768×5517 | 768×3831 | 2078464 | 0.490544 | FAIL |
| inicio | / | 1440 | 1440×5697 | 1440×3083 | 3748622 | 0.456944 | FAIL |
| nosotros | /nosotros/ | 375 | 375×6110 | 375×6110 | 0 | 0.000000 | PASS |
| nosotros | /nosotros/ | 768 | 768×5073 | 768×5073 | 0 | 0.000000 | PASS |
| nosotros | /nosotros/ | 1440 | 1440×6129 | 1440×6129 | 0 | 0.000000 | PASS |
| servicios | /servicios/ | 375 | 375×6286 | 375×6286 | 0 | 0.000000 | PASS |
| servicios | /servicios/ | 768 | 768×3361 | 768×3361 | 0 | 0.000000 | PASS |
| servicios | /servicios/ | 1440 | 1440×3220 | 1440×3220 | 0 | 0.000000 | PASS |
| cirugia-bariatrica | /servicios/cirugia-bariatrica/ | 375 | 375×8372 | 375×8372 | 0 | 0.000000 | PASS |
| cirugia-bariatrica | /servicios/cirugia-bariatrica/ | 768 | 768×7330 | 768×7330 | 0 | 0.000000 | PASS |
| cirugia-bariatrica | /servicios/cirugia-bariatrica/ | 1440 | 1440×7360 | 1440×7360 | 0 | 0.000000 | PASS |
| convenios-seguros | /servicios/convenios-seguros/ | 375 | 375×5311 | 375×5311 | 0 | 0.000000 | PASS |
| convenios-seguros | /servicios/convenios-seguros/ | 768 | 768×1975 | 768×1975 | 0 | 0.000000 | PASS |
| convenios-seguros | /servicios/convenios-seguros/ | 1440 | 1440×1952 | 1440×1952 | 0 | 0.000000 | PASS |
| encuentra-a-un-medico | /encuentra-a-un-medico/ | 375 | 375×7397 | 375×7397 | 0 | 0.000000 | PASS |
| encuentra-a-un-medico | /encuentra-a-un-medico/ | 768 | 768×4071 | 768×4071 | 0 | 0.000000 | PASS |
| encuentra-a-un-medico | /encuentra-a-un-medico/ | 1440 | 1440×1572 | 1440×1572 | 0 | 0.000000 | PASS |
| dr-hidalgo-alex | /encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/ | 375 | 375×2326 | 375×2326 | 0 | 0.000000 | PASS |
| dr-hidalgo-alex | /encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/ | 768 | 768×1331 | 768×1331 | 0 | 0.000000 | PASS |
| dr-hidalgo-alex | /encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/ | 1440 | 1440×1632 | 1440×1632 | 0 | 0.000000 | PASS |
| dr-santamaria-villacis-raul-clemente | /encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/ | 375 | 375×5320 | 375×5320 | 0 | 0.000000 | PASS |
| dr-santamaria-villacis-raul-clemente | /encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/ | 768 | 768×3225 | 768×3225 | 0 | 0.000000 | PASS |
| dr-santamaria-villacis-raul-clemente | /encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/ | 1440 | 1440×2989 | 1440×2989 | 0 | 0.000000 | PASS |
| contactanos | /contactanos/ | 375 | 375×3889 | 375×3889 | 0 | 0.000000 | PASS |
| contactanos | /contactanos/ | 768 | 768×2498 | 768×2498 | 0 | 0.000000 | PASS |
| contactanos | /contactanos/ | 1440 | 1440×2388 | 1440×2388 | 0 | 0.000000 | PASS |
| guia-al-paciente-y-visitante | /guia-al-paciente-y-visitante/ | 375 | 375×3646 | 375×3646 | 0 | 0.000000 | PASS |
| guia-al-paciente-y-visitante | /guia-al-paciente-y-visitante/ | 768 | 768×2671 | 768×2671 | 0 | 0.000000 | PASS |
| guia-al-paciente-y-visitante | /guia-al-paciente-y-visitante/ | 1440 | 1440×2535 | 1440×2535 | 0 | 0.000000 | PASS |
| autoadmision | /guia-al-paciente-y-visitante/autoadmision/ | 375 | 375×1028 | 375×1028 | 0 | 0.000000 | PASS |
| autoadmision | /guia-al-paciente-y-visitante/autoadmision/ | 768 | 768×1023 | 768×1023 | 0 | 0.000000 | PASS |
| autoadmision | /guia-al-paciente-y-visitante/autoadmision/ | 1440 | 1440×1084 | 1440×1084 | 0 | 0.000000 | PASS |
| resultados | /guia-al-paciente-y-visitante/resultados/ | 375 | 375×930 | 375×930 | 0 | 0.000000 | PASS |
| resultados | /guia-al-paciente-y-visitante/resultados/ | 768 | 768×918 | 768×918 | 0 | 0.000000 | PASS |
| resultados | /guia-al-paciente-y-visitante/resultados/ | 1440 | 1440×921 | 1440×921 | 0 | 0.000000 | PASS |
| subida-de-informes-de-examenes-e-imagenes-externos | /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/ | 375 | 375×1028 | 375×1028 | 0 | 0.000000 | PASS |
| subida-de-informes-de-examenes-e-imagenes-externos | /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/ | 768 | 768×1023 | 768×1023 | 0 | 0.000000 | PASS |
| subida-de-informes-de-examenes-e-imagenes-externos | /guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/ | 1440 | 1440×1084 | 1440×1084 | 0 | 0.000000 | PASS |
