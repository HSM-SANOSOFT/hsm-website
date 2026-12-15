# Inicio versus F · Azul profundo

Visual comparison at the approved 1440 and 390 px artboards. Captures use reduced motion, so counters show their final values; the reference is a fixed HTML design, not the live WordPress page.

| Viewport | Built Inicio | Approved reference |
| --- | --- | --- |
| 1440 px | ![Inicio desktop](inicio-vs-f/inicio-1440.png) | ![F desktop](inicio-vs-f/reference-1440.png) |
| 390 px | ![Inicio phone](inicio-vs-f/inicio-390.png) | ![F phone](inicio-vs-f/reference-390.png) |

| Section | Comparison and reason for remaining difference |
| --- | --- |
| Shared shell | Job 1's logo, navigation and footer remain; Raul later explicitly authorized red-filled Emergencia links in the utility bar and mobile menu as a narrow shell exception. The approved HTML uses a fake text logo, shortened navigation and footer; production uses the existing logo, actual navigation and contact links, so the shell is taller (especially on the phone). |
| Hero | Deep blue, hierarchy, buttons and floating fact follow F. The missing staff photo now uses the approved darker blue placeholder surface and white label at both widths, rather than the shared pale placeholder surface. Its icon and label sit at the top of the desktop square because the page's media sizing rules override the placeholder's flex layout; F centres its photo caption. All media substitutions are centralized in `HOME_MEDIA`. |
| Quick access | Four overlapping cards and 2 × 2 phone grid match. Raul requested a red-filled Emergencia card with white bold text of at least 19 px, instead of the artboard's white card with a red border. Its visible caption retains the real number from `SITE_CONTACT` rather than the artboard's generic direction copy. |
| Specialties | Eight compact tiles retain manifest names; bariatric link corrects an unpublished misspelling to the live path. The specialties link appears above the phone grid rather than beneath it; this keeps content accessible without increasing page length. |
| Centres | Alternate image/text blocks and pale surface match the desktop layout; each descriptive link phrase appears once, as in F. Both centre photographs are labelled image placeholders, including bariatric, pending replacement. Phone media are cropped wider than the artboard while preserving both placeholders and copy. |
| Counters | 70+, 90+ and ISO · AIMIS appear with red bars. The F hero's 100K+ and the approved values are from `HOME_FACTS`; there is no source counter value in the manifest. Counting waits for visibility and reduced motion/prerender show the final text. |
| Stories | Deep-blue split band and labelled video placeholder follow F. On the phone the CTA follows the media as in the artboard; on desktop it remains beside the media. There is no video source in the manifest; the source story title is included as a caption, and the existing paragraph remains on desktop. The CTA is rendered as the existing on-dark button rather than the reference's simple text link. |
| News | Three manifest posts, Spanish dates and blue rules follow F. Headlines retain the source data in sentence case. The phone's “Todas las noticias” link is above the list; the F artboard places it below. Raul requested three labelled image placeholders for thumbnails; unlike the reference, these are now visible and increase the page height on a phone. |

**Outstanding media:** supply suitable hero and bariatric photographs, a minimally invasive centre image, three news thumbnails, and a testimonial video. All seven `src` values are `null` and may be replaced only in `src/app/ui/home/home-media.ts`; placeholder labels remain as image alternatives.
