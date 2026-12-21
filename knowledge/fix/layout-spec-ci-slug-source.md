---
type: fix
title: Layout-spec test reads priority slugs from tracked specs
tags: [layout-spec, parity, ci, testing]
updated: 2026-12-21
resource:
  - tests/unit/layout-spec.test.ts
  - docs/parity/layout-spec/
  - https://github.com/HSM-SANOSOFT/hsm-website/pull/22
---

# Layout-spec CI slug source

The layout-spec unit test previously loaded `/root/import/screens-live/capture-manifest.json` at module initialization. That local capture is not checked into Git, so a GitHub Actions checkout could not load the test and run its assertions.

The test now derives priority slugs from the `.json` filenames already checked into `docs/parity/layout-spec/`, with no `/root/import` dependency at test time. Its existing assertion still requires 13 slugs; for each spec it reads viewports 375, 768, and 1440, checking positive header and footer heights, nonempty sections, finite section positions, nonnegative section heights, and absence of `patientFrameContent`.

Decision: use the 13 tracked layout-spec filenames instead of adding a second slug list, so the test reads the same files that define its slug set. The count catches missing specs but does not identify a same-count filename replacement; preserving the existing assertion scope was intentional.

Run: `run_1772a5` ([evidence brief](/root/scratch/evidence/run_1772a5/brief.md)). PR: [#22](https://github.com/HSM-SANOSOFT/hsm-website/pull/22).
