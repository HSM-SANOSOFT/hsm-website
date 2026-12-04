# Screenshot capture notes

Playwright/Chromium full-page captures of each of the 50 published page/post URLs at browser viewports 375×900, 768×900 and 1440×900; files in `/root/import/screens/<slug>-<width>.png` (outside Git). Captured 2026-12-04. All 150 files were checked for PNG signature and a nonzero image size.

Five pages overflow the viewport horizontally: full-page PNG width is greater than the requested viewport width. This is a property of the live page layout; the file name records the **viewport**, not a promise of cropped output.

| Slug | Viewport (px) | Captured PNG width (px) |
| --- | ---: | ---: |
| lopd-2 | 375 | 400 |
| encuentra-a-un-medico | 768 | 1623 |
| noticia | 1440 | 1599 |
| investigacion-y-docencia | 375 | 703 |
| inicio | 768 | 862 |

Screenshots record the live site at capture time; some JavaScript-loaded media may be delayed or blocked by the live server. Do not infer pixel-perfect completeness from the file count alone.
