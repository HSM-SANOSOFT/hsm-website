# Offline WordPress → Nuxt parity

50 pages/posts and 32 doctor profiles. 81/82 routes returned 200 and displayed every extracted text item; these are **not** claims of visual parity. Each route has a report and three Nuxt screenshots against the saved source captures. The WordPress screenshots live only in /root/import/screens; do not publish the source archive.

Important unresolved differences: shared templates do not preserve Elementor's per-widget composition; image association is page-level rather than section-level; individual links, alt text and SEO should be manually audited before launch. Five horizontal overflow cases are fixed and separately covered in Playwright.
