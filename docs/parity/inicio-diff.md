# Inicio change: unaffected priority-route visual regression

`node scripts/visual-diff.mjs 02e7633 --element main` compared each priority route at 375, 768 and 1440 px. The full generated per-route report is [`site-shell-diff.md`](site-shell-diff.md). The prior detailed report remains in Git history; this summary supersedes its outdated Inicio dimensions after Raul's placeholder changes.

- **Other 12 priority routes: 36/36 PASS** (pixel difference within 0.001 at all three widths). Their `<main>` content is unchanged.
- **Inicio: 0/3 PASS against the old baseline**. This is expected: Inicio follows approved direction F rather than the old page and now displays image placeholders in the hero, centres and news. The script reports 36/39 overall and exits nonzero because it includes Inicio. Compare Inicio against F at 390 and 1440 px in [`inicio-vs-f.md`](inicio-vs-f.md), not against the old Inicio baseline.
