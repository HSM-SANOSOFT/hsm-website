# Architecture and migration rules

- `src/app/domain/`: pure TypeScript entities and validation. No Angular, filesystem, network or adapter imports.
- `src/app/application/`: use cases and ports (`ContentRepositoryPort`, `ContactSubmissionPort`). Depend only on `domain/`.
- `src/app/infrastructure/adapters/`: implement ports for local content JSON and the no-op contact stub. Wire them with Angular `InjectionToken`s at this boundary.
- `src/app/features/`: route components invoke application use cases, never query content or call external services directly.
- `src/app/ui/`: presentational components only; no data access or application imports, so they can move to a shared library later. Use CDK primitives without a Material theme that changes the look.
- Use Angular CLI with `@angular/ssr` and prerender all published paths. The production Node server runs in its own container without a proxy or database.
- Content comes only from `docs/inventory/` and the read-only local snapshots at `/root/import/`; keep raw downloads and private material outside Git.
- Bluehost is strictly read-only. Never send patient/contact data to an external endpoint or log/store it. Keep the three exact `hospitalsm.org` embeds, without inspecting their contents.
- Keep live URL paths, titles, image alternatives and existing visual identity. Document each parity discrepancy in `docs/parity/`.
- Exception: the shared shell (utility bar, header, mobile menu, footer) and Inicio follow `docs/superpowers/specs/2026-12-14-inicio-redesign-design.md`, not live parity.
- Do not render Elementor DOM or import its CSS; reusable Angular components reproduce the published content and appearance from the inventory and local captures.
- Colours, type, spacing, radii and shadows come only from tokens in `src/styles/theme.css`; site consumers use semantic aliases, not primitive values.
- Use Conventional Branch names: `feature/`, `bugfix/` or `chore/` followed by a lowercase-hyphen description. Agents never push to main, force-push or merge a PR; only the playbook's `merge-pr.sh` merges, after the Forgejo CI (`.forgejo/workflows/ci.yml`) passes on the PR; UI changes first pass Raul's `ui_gate`. Run only the tests for what you changed; CI runs the full suite. PRs target main.

## Repository

- The repository lives in Forgejo: `https://forgejo.hospitalsm.org/hsm/hsm-website`. Issues, PRs and CI are there. GitHub only holds a copy that Forgejo updates: never push, open PRs or create issues in GitHub, because the copy overwrites them.
- `gh` does not work with Forgejo. Use `bash .paseo/plugins/playbooks/scripts/forge.sh api <METHOD> <path> [json]`, for example `api GET /pulls?state=open`. The path starts after `/repos/hsm/hsm-website`. The token is in `/root/.config/forgejo/token`; never print it.
