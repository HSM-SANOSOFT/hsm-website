# Architecture and migration rules

- `domain/`: pure TypeScript entities and validation. No Vue, Nuxt, Nitro, filesystem, network or adapter imports.
- `application/`: use cases and ports (`ContentRepositoryPort`, `ContactSubmissionPort`). Depend only on `domain/`.
- `infrastructure/adapters/`: implement ports for Nuxt Content and the no-op contact stub. Keep framework access here.
- `pages/`, `components/` and `server/` invoke application use cases, never query content or call external services directly.
- Content comes only from `docs/inventory/` and the read-only local snapshots at `/root/import/`; keep raw downloads and private material outside Git.
- Bluehost is strictly read-only. Never send patient/contact data to an external endpoint or log/store it. Keep the three exact `hospitalsm.org` embeds, without inspecting their contents.
- Keep live URL paths, titles, image alternatives and existing visual identity. Document each parity discrepancy in `docs/parity/`.
- Branch work and PR to main only; never push main, force-push, or merge a PR.
