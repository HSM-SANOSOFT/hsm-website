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
- Pages/posts screenshots: `/root/import/screens/<slug>-{375,768,1440}.png` (150 PNGs verified; see `screenshots.md` for five horizontally overflowing layouts). Doctor screenshots: `/root/import/screens/medicos/<slug>-{375,768,1440}.png` (32 profiles, three viewports per profile; see `doctors.md`).

The `product` sitemap uses WooCommerce products as **doctor profiles**, not as a store: its 33 URLs are the already-captured `/encuentra-a-un-medico/` directory page plus 32 doctor profiles under `/encuentra-a-un-medico/medicos/<specialty>/<doctor>/`. See `doctors.md` for their content and captures. Rebuild the directory in Nuxt without migrating prices, orders or customers.

## Layout templates in the other sitemap types

These five URLs represent layout templates, **not additional doctor profiles or commerce pages**. They need no separate screenshot capture; their visual roles are reflected in the captured directory and profile pages. The two ElementsKit URL titles and three ShopEngine template titles were confirmed from public responses; the ShopEngine titles also match the public template REST API.

| Template URL | Rendered role |
| --- | --- |
| [`/?elementskit_template=lopd-2`](https://hospitalsantamaria.com.ec/?elementskit_template=lopd-2) | “Footer”: site-wide footer/navigation layout. |
| [`/?elementskit_template=lopd`](https://hospitalsantamaria.com.ec/?elementskit_template=lopd) | “Header”: site-wide header/navigation layout. |
| [`/shopengine-template/medicos/`](https://hospitalsantamaria.com.ec/shopengine-template/medicos/) | “Perfil Medico Single”: individual doctor profile layout. |
| [`/shopengine-template/medicos-quickview/`](https://hospitalsantamaria.com.ec/shopengine-template/medicos-quickview/) | “Perfil Medico Quick View”: compact doctor preview layout. |
| [`/shopengine-template/directorio-medicos-1/`](https://hospitalsantamaria.com.ec/shopengine-template/directorio-medicos-1/) | “Directorio Medicos Shop”: doctor directory/listing layout. |
