---
type: fix
title: Layout-spec unit test uses tracked priority-page slugs
tags: [layout-spec, parity, vitest, ci]
updated: 2026-12-21
resource:
  - tests/unit/layout-spec.test.ts
  - docs/parity/layout-spec/
  - https://github.com/HSM-SANOSOFT/hsm-website/commit/9687cf8
---

# Layout-spec CI slug source

The numeric layout-spec test previously loaded `/root/import/screens-live/capture-manifest.json` while the test module initialized. That local capture manifest is outside Git, so a GitHub Actions checkout could not load the test or run its assertions.

The test now derives priority slugs from the `.json` filenames in the checked-in `docs/parity/layout-spec/` directory. The directory contains 13 tracked specs; the existing assertion still requires exactly 13 slugs. For each slug the test reads its spec and checks the same three viewport widths (375, 768, 1440), positive header and footer heights, nonempty sections, finite section positions, nonnegative section heights, and no `patientFrameContent` in the capture. Nothing in `/root/import` is needed at test time.

Decision: reuse the existing tracked spec filenames rather than add a separate slug fixture, so the tested pages match the files under test without another list to maintain. The count assertion detects a missing spec, but not a same-count replacement of one filename; this change intentionally preserves the test's existing assertion scope.

Run: `run_1772a5` ([evidence brief](/root/scratch/evidence/run_1772a5/brief.md)). PR: pending creation by the playbook; [repository pull requests](https://github.com/HSM-SANOSOFT/hsm-website/pulls).
