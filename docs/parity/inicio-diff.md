# Inicio change: unaffected priority-route visual regression

`node scripts/visual-diff.mjs 02e7633 --element main` compared each priority route at 375, 768 and 1440 px after the hero placeholder surface correction. The full generated per-route report is [`site-shell-diff.md`](site-shell-diff.md). The command exits nonzero solely because the intentionally redesigned Inicio differs from the old baseline.

- **Other 12 priority routes: 36/36 PASS** (pixel difference within 0.001 at all three widths). Their `<main>` content is unchanged.
- **Inicio: 0/3 PASS against the old baseline**. This is expected: Inicio follows approved direction F rather than the old page and displays image placeholders in the hero, centres and news; its hero placeholder is now dark blue. The script reports 36/39 overall. Compare Inicio against F at 390 and 1440 px in [`inicio-vs-f.md`](inicio-vs-f.md), not against the old Inicio baseline.
