# Hospital Santamaria website

Angular 22 standalone SSR site, built with pnpm and served by a standalone Node server. It prerenders all 50 captured pages/posts and 32 doctor profiles. No database, WordPress runtime or dependency on SanoSoft v1.

## Architecture

- `src/app/domain/` contains pure TypeScript page, doctor and contact models and validation.
- `src/app/application/` contains lookup and submission use cases plus content/contact ports. It imports only domain types.
- `src/app/infrastructure/` wires those ports to local `content/` JSON and the non-forwarding contact stub using Angular `InjectionToken`s. `pnpm content:generate` generates the checked-in data manifest from local JSON; no Elementor markup is rendered.
- `src/app/features/` orchestrates pages and metadata. `src/app/ui/` holds reusable presentation components, with CDK for the FAQ accordion. Original media and brand fonts remain under `public/`.
- `src/styles.css` contains only the theme import, resets and base typography. Reusable UI styles live with their components under `src/app/ui/`; page-specific layout rules live under `src/app/features/`. Use semantic aliases from `src/styles/theme.css` for visual values. The before/after style-migration comparison is recorded in [`docs/parity/styles-into-components-diff.md`](docs/parity/styles-into-components-diff.md).

## Develop and verify

```sh
pnpm install --allow-build @parcel/watcher --allow-build lmdb --allow-build msgpackr-extract
pnpm content:generate
pnpm ng serve --host 0.0.0.0 --port 4200
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
pnpm serve:ssr
```

Paseo manages the hot-reloading `web` service in `paseo.json`; open http://localhost:4200/ or the proxy URL from `paseo script ls --workspace <workspace-id>`. Visit `/encuentra-a-un-medico/`, `/contactanos/` or `/guia-al-paciente-y-visitante/resultados/`. The Node build listens on port 4000 by default; set `PORT` to another valid port if needed. Invalid `PORT` fails at startup through Zod validation.

## Container

```sh
docker build -t hsm-website-angular .
docker run --rm -p 4000:4000 hsm-website-angular
curl -I http://localhost:4000/
curl -I http://localhost:4000/contactanos/
```

The public content is sourced from `docs/inventory/` and read-only snapshots at `/root/import/`; snapshots and private material never enter Git. The three patient applications remain exact opaque `hospitalsm.org` embeds and must be reviewed separately before launch. `POST /api/contact` returns 503 `{"status":"unavailable"}` without forwarding, logging or storing contact data. **Do not deploy based on route checks alone:** [`docs/parity/angular-visual-phase.md`](docs/parity/angular-visual-phase.md) reports the measured result: three portal paths meet the ≤10% target, ten priority paths still do not. The contact form is measured using its actual reference and Angular bounds; it remains deliberately non-submitting.
