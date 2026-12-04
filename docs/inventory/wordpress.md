# WordPress source inventory

Captured 2026-12-04 from the target installation at `bluehost:public_html`, using read-only WP-CLI. Nothing was changed on Bluehost. This inventory is **not** the Nuxt implementation.

## Theme

| Theme | Status | Version |
| --- | --- | --- |
| hello-elementor | Active | 3.5.2 |
| twentytwentyfive | Inactive | 1.5 |

## Active plugins

| Plugin | Version |
| --- | --- |
| catfolders-document-gallery | 2.0.8 |
| catfolders | 2.5.7 |
| elementor | 4.4.2 |
| elementor-pro | 4.4.2 |
| bdthemes-element-pack | 9.0.12 |
| elementskit-lite | 4.3.0 |
| envato-elements | 2.0.16 |
| jeg-elementor-kit | 3.3.2 |
| jetpack | 16.4 |
| metform | 4.3.6 |
| metform-pro | 4.1.4 |
| metricool | 2.2.1 |
| seo-by-rank-math | 1.0.283 |
| shopengine | 4.9.11 |
| shopengine-pro | 2.7.1 |
| google-site-kit | 1.193.0 |
| bluehost-wordpress-plugin | 5.1.2 |
| woocommerce | 11.3.1 |
| wp-whatsapp | 3.8.2 |
| insert-headers-and-footers | 2.4.3 |

## Offline preservation

- Published page/post REST responses, sitemap, robots, and rendered HTML: `/root/import/site/`.
- Full uploads mirror: `/root/import/uploads/` (4,459 regular files; 1,296,138,579 bytes; rsync dry-run found zero missing transfers). Do not add this folder to Git.
- Opaque database disaster-recovery archive: `/root/import/db/hsm-wp-2026-12-04.sql.gz` (mode 600; `gzip -t` passed; 24 table names counted separately). Archive may contain private form entries: **do not read, extract, list or publish them**. No database is planned for the new site.
- Screenshots: `/root/import/screens/<slug>-{375,768,1440}.png` (150 PNGs verified; see `screenshots.md` for five horizontally overflowing layouts).

The sitemap index also advertises product and template URL types. Products and WooCommerce/ShopEngine behavior are outside the page/post capture; decide their fate before switching off Bluehost.
