# Inicio versus F · Azul profundo

Visual comparison at the approved 1440 and 390 px artboards. Captures use reduced motion, so counters show their final values; the reference is a fixed HTML design, not the live WordPress page.

| Viewport | Built Inicio | Approved reference |
| --- | --- | --- |
| 1440 px | ![Inicio desktop](inicio-vs-f/inicio-1440.png) | ![F desktop](inicio-vs-f/reference-1440.png) |
| 390 px | ![Inicio phone](inicio-vs-f/inicio-390.png) | ![F phone](inicio-vs-f/reference-390.png) |

| Section | Comparison and reason for remaining difference |
| --- | --- |
| Shared shell | Left untouched from Job 1. The approved HTML uses a fake text logo, shortened navigation and footer; production uses the existing logo, actual navigation and contact links, so the shell is taller (especially on the phone). |
| Hero | Deep blue, hierarchy, buttons and floating fact follow F. The reference uses a blank photo placeholder; the build uses `Staff-Medico.webp`, showing a doctor rather than the artboard's imagined warm group photograph. All media substitutions are centralized in `HOME_MEDIA`. |
| Quick access | Four overlapping cards and 2 × 2 phone grid match. Emergency caption displays the approved real number from `SITE_CONTACT` rather than the artboard's generic direction copy. |
| Specialties | Eight compact tiles retain manifest names; bariatric link corrects an unpublished misspelling to the live path. The specialties link appears above the phone grid rather than beneath it; this keeps content accessible without increasing page length. |
| Centres | Alternate image/text blocks and pale surface match the desktop layout; each descriptive link phrase appears once, as in F. The bariatric photograph comes from local media and includes type embedded in the source image. The minimally invasive photograph remains a labelled image placeholder. Phone media are cropped wider than the artboard to meet the 10%-height cap while preserving both images and copy. |
| Counters | 70+, 90+ and ISO · AIMIS appear with red bars. The F hero's 100K+ and the approved values are from `HOME_FACTS`; there is no source counter value in the manifest. Counting waits for visibility and reduced motion/prerender show the final text. |
| Stories | Deep-blue split band and labelled video placeholder follow F. On the phone the CTA follows the media as in the artboard; on desktop it remains beside the media. There is no video source in the manifest; the source story title is included as a caption, and the existing paragraph remains on desktop. The CTA is rendered as the existing on-dark button rather than the reference's simple text link. |
| News | Three manifest posts, Spanish dates and blue rules follow F. Headlines retain the source data in sentence case. The phone's “Todas las noticias” link is above the list; the F artboard places it below. News thumbnails are omitted in both the design reference and the built page. |

**Outstanding media:** supply an appropriate group hero photo if desired, a minimally invasive centre image, and a testimonial video. Set their paths only in `src/app/ui/home/home-media.ts`; the real bariatric source can also be swapped there to avoid embedded lettering.
