# Nuxt site rebuild — design proposal

## Intent and boundaries

Rebuild the public informational Hospital Santamaria website for visitors in Nuxt 3/Vue 3/TypeScript, preserving the existing 50 published page/post URLs and 32 doctor-profile URLs and matching the saved WordPress captures. Serve the site through Nitro in one container. The offline inventory and `/root/import/{site,screens,uploads}` are the source; Bluehost remains read-only. The site has no database. Do not send contact details anywhere or call hsm-be-core-coms. The three patient applications remain the exact external `hospitalsm.org` embeds already present on the live site; no patient-app data is inspected.

## Approaches

1. **Structured offline extraction and reusable renderers (proposed):** extract headings, text, links, images and metadata from the saved page/post and doctor captures, place reviewed content in `content/`, and render with a small set of section, article and doctor templates. Keep visual differences visible in per-page parity reports. This is maintainable, avoids Elementor markup and enables responsive corrections, but needs careful review of complex pages.
2. Copy rendered Elementor HTML/CSS into Nuxt. Faster initial appearance, but brings along WordPress-dependent scripts, broken layouts, stale form endpoints and markup that cannot be safely maintained; rejected.
3. Proxy the live WordPress pages. Not an independent site and violates the local, single-container deployment goal; rejected.

## Implementation shape

- `domain/` contains pure TypeScript models and validation (`Page`, `Doctor`, `Specialty`, `ContactRequest`); `application/` contains use cases and `ContentRepositoryPort`/`ContactSubmissionPort`. `infrastructure/adapters/` holds the Nuxt Content repository and a no-op contact stub. Pages and server routes call use cases; framework imports do not cross into the domain.
- Shared header/footer, navigation, design tokens from `docs/inventory/tokens.json`, and layout components reproduce the existing visual hierarchy without copying Elementor markup. Directory filtering and doctor profiles use the inventory's taxonomy and captured descriptions; empty fields stay empty. Keep canonical paths and metadata from `docs/inventory/seo.md` and publish a sitemap and robots policy.
- Copy only referenced uploads and doctor portraits into `public/`, choosing optimized variants where available. Preserve link targets and image alt text. Correct the five documented horizontal overflows without redesigning other layouts.
- `/contactanos/` reproduces the inventoried form fields and checks inputs on client and server. `POST /api/contact` invokes `SubmitContactRequest` and the stub, which returns an unavailable response without persisting, logging or forwarding personal data. No production form is exercised.
- `paseo.json` declares the requested `web` dev service. Docker starts `node .output/server/index.mjs`; README gives local and container instructions, with no `/srv` references.

## Verification and review

- Pure domain/application unit tests; contact rejection and stub/no-leak tests; lint and typecheck.
- Playwright smoke checks every inventory URL for HTTP 200, plus responsive overflow checks on the five listed pages.
- For each page and doctor: `docs/parity/` checklist of visible content and links, three viewport captures (375/768/1440) compared against `/root/import/screens`, and explicit differences and open items. Screenshot capture and reports remain traceable to their source without publishing the full imported archive.
- Build and run the Docker image, verify HTTP routes, commit/push milestone batches on `rebuild/nuxt-site`, and open a PR to `main`; no merge or push to `main`. Record non-sensitive findings in memory bank `agn-lxc57-website`.

## Calls and open constraints

- The local HTML snapshots replace a fresh WordPress extraction for parity; they already reflect the source on 2026-12-04. If a layout or page content is not recoverable unambiguously, stop and ask rather than inventing it.
- No pixel-perfect promise when source captures contain blocked/delayed media; note each discrepancy in the report. External patient embeds remain intentional exceptions to the no-external-API boundary, exactly as requested.
- This is a large single workstream; batch content and parity checks by page family while preserving one end-to-end definition of done.
