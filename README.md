# Hospital Santamaria website

Nuxt 3 + Vue 3 + TypeScript informational site migrated from the read-only WordPress captures. No database or external content service. Domain and application use cases live in `domain/` and `application/`; Nuxt Content and the unavailable contact adapter live in `infrastructure/adapters/`. See `AGENTS.md`.

## Run locally

```sh
pnpm install
pnpm dev --port 3000 --host 0.0.0.0
```

Open http://localhost:3000/ (also `/encuentra-a-un-medico/`, `/contactanos/` and `/guia-al-paciente-y-visitante/resultados/`). The workspace's managed `web` service in `paseo.json` runs this command for the Server Browser.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
node .output/server/index.mjs
```

## Container

```sh
docker build -t hsm-website .
docker run --rm -p 3000:3000 hsm-website
```

Visit http://localhost:3000/. Nitro serves the build directly; the container has no database and does not call WordPress. Existing `hospitalsm.org` patient application iframes are the only intentional external application embeds.

## Content and parity

`content/` contains structured published page, post and doctor data extracted from the 2026-12-04 captures; `public/media/` holds only referenced uploads and doctor portraits. The source captures and all private archives remain outside Git at `/root/import/`. To regenerate from those files locally, run `python3 scripts/extract-content.py`; this does not contact Bluehost. `node scripts/optimize-media.mjs` optimizes large referenced images. `node scripts/parity.mjs` regenerates reports and three viewport screenshots per URL in `docs/parity/` against a running local dev server. **Review differences before launch:** the current reusable templates preserve text/URLs, not the full Elementor page composition; no pixel-perfect claim is made.

`POST /api/contact` validates the form but deliberately returns HTTP 503 `{"status":"unavailable"}` and does not store, log or forward personal data. Historic WordPress submissions are not imported. An operational submission adapter is a separate project.
