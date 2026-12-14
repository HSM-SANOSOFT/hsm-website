# Inicio and shared shell redesign (direction F, "Azul profundo")

Date: 2026-12-14 · Owner: Raul Santamaría · Status: approved design, pending implementation

## Intent

Inicio is Hospital Santamaría's front door. Today it copies the old WordPress layout one to one: it has no modern design and no patterns made for a hospital site. The goal is a modern, hospital-specific landing page, built around what visitors come to do:

1. **Act now:** book an appointment, find a doctor, see results, emergency.
2. **Trust:** certifications, counters, patient stories.
3. **Explore:** specialties, centres of excellence, news.

The redesign also replaces the shared header and footer, so every page gets the new shell at once. The other pages' content sections keep their current look and are redesigned later, in jobs of their own.

Visual reference (approved): the canvas "Inicio redesign directions", artboards **F · Azul profundo** (desktop, 1440 px) and **F · Teléfono** (390 px): https://claude.ai/artifact/GsttWxXbzu4q5y92kDGDH4#artboard-Profundo. The other artboards (A–E, G) were rejected.

## Goals

- New shared shell on every page: utility bar, header, footer and mobile menu, as in F.
- New Inicio, section by section as in F, on desktop and phone.
- All contact data (phones, WhatsApp, emails, social links) lives in one typed constant and is read from there by every hand-written component.
- New reusable components with their own styles, built on the theme tokens from `src/styles/theme.css` (2A).

## Non-goals

- Redesigning the content of pages other than Inicio.
- Changing the logo, the brand colours or the font (Poppins).
- Changing copy, routes, titles, image alternatives or SEO metadata, except where this document says so.
- Moving the remaining old components' styles into components (Job 2B covers what this work leaves).
- Dark mode, animations beyond the counters, or any CMS.

## Anti-goals (a failure even if it works)

- Any colour outside the brand palette, or a recoloured or redrawn logo.
- A phone number, email or social URL typed anywhere in a hand-written component instead of read from the contact constant.
- Inicio scrolls longer on a phone than the F · Teléfono artboard: the specialties section must stay a compact 2-column grid, not a long list.
- Breaking any other page: their content must look the same as before, apart from the new shell.
- Sending patient or contact data anywhere, or touching Bluehost (rules in `AGENTS.md`).

## Constraints (decided by Raul)

- **Colours:** white, blue `#13448c` (`--hsm-blue`), with the token shades `#0d326b` (hover) and `#082650` (pressed, used as the deep blue), and red `#f43347`. Light surfaces: `#f8f9f8` and `#eef3fa`. Lines: `#dde4ea`. All come from theme tokens; add semantic tokens if needed, never new hues.
- **Red and contrast:** white text on `#f43347` fails 4.5:1. Use red for borders, bars, arrows and icons, and as a background only behind large bold text (≥ 19 px bold).
- **Logo:** the current colour logo, unchanged. Because of that, the header is white; the deep blue starts at the Inicio hero.
- **Emergency number:** the same as the Call Center, (04) 240 4650.
- **Contact data:** one typed constant object, not environment variables.

## Approaches considered

1. **Two jobs: shell first, then Inicio** (chosen by Raul). Smaller PRs that are easier to review; the shell PR changes every page's header and footer at once.
2. One job for shell and Inicio together: fewer steps, but a large PR that is harder to review and fix.
3. Job 2B first (styles into components, no visual change), then the redesign: tidier, but header, footer and Inicio would be refactored and then rewritten.

## Design

### Contact constant (Job 1)

`src/app/domain/site-contact.ts` (pure TypeScript, no Angular import, per `AGENTS.md`) exports one `as const` object, for example:

```ts
export const SITE_CONTACT = {
  callCenter: { label: '(04) 240 4650', tel: '+59342404650' },
  emergency: { label: '(04) 240 4650', tel: '+59342404650' }, // same line as the Call Center (Raul, 2026-12-14)
  mobile: { label: '098 334 2724', tel: '+593983342724' },
  whatsapp: { label: 'WhatsApp', url: 'https://wa.me/593980892296' },
  email: { info: 'info@hospitalsantamaria.com.ec', dataProtection: 'delegadolopdp@hospitalsantamaria.com.ec' },
  social: {
    facebook: 'https://www.facebook.com/hospitalsantamariaec',
    instagram: 'https://www.instagram.com/hospitalsantamariaec/',
    tiktok: 'https://www.tiktok.com/@hospitalsantamariaec',
    linkedin: 'https://www.linkedin.com/company/hospital-santamaria',
    youtube: 'https://www.youtube.com/@hospitalsantamariaec',
    x: 'https://x.com/HospiSantamaria',
  },
  hours: 'Lunes a viernes, 7:30 a 17:00',
  city: 'Guayaquil, Ecuador',
} as const
```

The values are the ones in the repo today. Every hand-written component (`src/app/ui/`, `src/app/features/`, `src/app/*.ts`) reads from it. The generated content manifest keeps its inventory text as it is. A unit test fails if a `tel:`, `mailto:`, `wa.me` or social URL is typed in a hand-written component.

### Shell (Job 1)

- **Utility bar** (white, thin line below): online services on the left (Autoadmisión, Resultados, Subida de informes, Paga una factura); on the right, the Call Center number and an «Emergencia» link with a red border.
- **Header** (white): the current logo, the main navigation with today's links and submenus restyled, and an «Agenda una cita» button in blue. On a phone: logo, a 44 px menu button and a full-screen menu panel that holds the same links, the services and the contact data.
- **Footer** (deep blue): name, city, hours and phone; link columns (Sobre nosotros, Atención al paciente, Carreras) with today's links; social icons; copyright and legal links (cookies, LOPDP).

### Inicio (Job 2)

In this order, desktop and phone as in F:

1. **Hero** (deep blue): eyebrow «Centro de excelencia en cirugía bariátrica» with a red bar; h1 «Liderando la atención médica con tecnología de punta en Guayaquil»; «Pedir una cita» (white) and «Encuentra un médico» (outline); a rounded photo with a floating white card «100K+ Pacientes atendidos».
2. **Quick access**: 4 white cards that overlap the hero: Resultados, Autoadmisión, Subida de informes, and Emergencia with a red top border. 2 × 2 on a phone.
3. **Specialties**: eyebrow and heading on the left; the 8 specialties as compact tiles with red arrows (4 per row on desktop, 2 per row on a phone); «Todas las especialidades».
4. **Centres of excellence**: Cirugía Bariátrica and Cirugía Mínimamente Invasiva in alternating photo and text blocks on `#eef3fa`.
5. **Counters**: 70+ camas, 90+ profesionales, ISO · AIMIS, each with a red left bar. The values come from the `data-value` attributes in the inventory; they count up once when they come into view (respecting `prefers-reduced-motion`).
6. **Patient stories** (deep blue band): heading and the existing testimonial video.
7. **News**: the 3 latest posts from the content manifest, each with a blue top line.

Sections dropped from Inicio (still reachable from their own pages): «¿Por qué elegirnos?», insurer logos, the bottom contact band.

### Components

New components in `src/app/ui/`, each with its own styles and only theme tokens: button (solid, outline, on-dark), eyebrow, section heading, quick-access card, specialty tile, feature block, stat, story band, news item, utility bar, mobile menu. Job 1 builds the ones the shell needs; Job 2 builds the rest.

## Parity rule

`AGENTS.md` asks to keep the live site's look. Add an exception: the shell and Inicio follow this document, not live parity. `scripts/visual-diff.mjs` must still show no change in the content area of the other priority pages; the header and footer areas are expected to change.

## Left to the builder

- Which real photos to use from `public/media/` for the hero, centres and stories (for example `Staff-Medico.webp`, `PORTADA-DE-CIRUGIA-BARIATRICA.jpg`, `Foto-del-hospital-en-pacientes-actualizar.webp`). Raul reviews them in the preview.
- Exact spacing, breakpoints and type sizes, within the theme tokens.
- How to mask the visual diff for the header and footer areas.
- The mobile menu's open and close behaviour (it must trap focus and close with Escape).
- «Paga una factura»: use the link the inventory gives; if it has none, leave the item out and say so in the PR.
- Which testimonial video and which news items: the ones the content manifest already holds for Inicio.
