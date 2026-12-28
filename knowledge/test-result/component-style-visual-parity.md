---
type: test-result
title: Independent visual parity for component-owned styles
tags: [visual-regression, css, parity, tests]
updated: 2026-12-28
resource: [scripts/visual-diff.mjs, tests/unit/visual-diff.test.ts, tests/unit/component-styles.test.ts, docs/parity/styles-into-components-diff.md]
---

# Independent visual parity for component-owned styles

The original WIP comparison reported 39/39 passes but compared the same baseline and current build; that result could not establish parity. `scripts/visual-diff.mjs` now builds the requested base ref (`280bff2`) in a separate detached checkout and builds the current worktree independently. It records both commit SHAs and SHA-256 fingerprints of browser build artifacts and rejects identical commits or artifacts before comparing screenshots. Its existing `--element` shell-report destination remains available. The latest recorded report compares base `280bff22a8a8695d6d0445062d30e652a20c7448` (build `107995d86407e1c045fc26dedc1968c933866f741d37fe1f3a51845b86c53357`) with merged worktree commit `b23b60c0eeaf1b60679b5afb637214dca867852e` (build `ec74d25174c1a9cbb8344eb31164b5b16473612789a83fe42bf334cb0840b94f`). These are report-time identities, not the later documentation commits.

For full-page checks, the comparator captures the 13 priority published paths at 375, 768, and 1440 pixels wide (39 cases). It blocks child-frame navigation, including patient embeds, and compares screenshot dimensions and RGBA pixels. Any changed pixel or dimension fails the run; a pass count alone no longer masks failed rows. The recorded unperturbed comparison against `280bff2` reports **39/39 PASS** with zero differing pixels, and the base/current build hashes differ.

Negative control: a temporary 1 px height increase on the services page made `node scripts/visual-diff.mjs 280bff2` exit 1 and fail `/servicios/` at all three widths (**36/39 PASS**); the other 36 captures passed. After restoring that test-only CSS change, the recorded rerun returned **39/39 PASS**. This is evidence for the measured priority paths and viewports, not a claim about unmeasured states or pages. See [the comparison and negative control](../../docs/parity/styles-into-components-diff.md); ownership and token checks live in `tests/unit/component-styles.test.ts`, while the comparator's failure path is exercised in `tests/unit/visual-diff.test.ts`.

Playbook run: `run_94be80` (research brief: `/root/scratch/evidence/run_94be80/brief.md`). PR: pending; [Forgejo PRs](https://forgejo.hospitalsm.org/hsm/hsm-website/pulls) will contain the review once opened. Do not use the GitHub mirror for this run.
