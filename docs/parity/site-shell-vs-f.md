# Direction F versus the shared shell

The comparisons below place the approved F reference **left** and this branch **right**, at the reference viewport sizes. Only the utility bar, header, mobile menu and footer are in scope; the page content remains unchanged for Job 2.

| View | Side-by-side capture |
| --- | --- |
| Desktop utility bar and header, 1440 px | ![F and branch desktop header](site-shell/desktop-header.png) |
| Phone utility bar and header, 390 px | ![F and branch phone header](site-shell/phone-header.png) |
| Desktop footer, 1440 px | ![F and branch desktop footer](site-shell/desktop-footer.png) |
| Phone footer, 390 px | ![F and branch phone footer](site-shell/phone-footer.png) |
| Phone menu open, 390 px | ![Branch phone menu](site-shell/phone-menu.png) |

## Intentional differences and reasons

- **Logo:** F has a grey text placeholder; the actual unchanged Hospital Santamaria WebP is rendered on the white header instead. Its file, proportions and image alternative are preserved.
- **Desktop navigation:** F shows five example links; this shell keeps all eight published main links (Inicio, Hospital, Servicios, Nuestros Médicos, Pacientes, Contactos, Noticias, Promociones). `aria-current` and the appointment button remain in place. The denser line is intentional rather than deleting published destinations.
- **Utility bar:** the inventory lists “Paga una factura” without a destination, so no dead link was invented. F omits the legacy Call Center shortcut and «Ingreso»; these are kept to comply with the approved plan's preserve-links constraint. The emergency call uses the number from `SITE_CONTACT`. Raul requested that its former red outline become a red-filled button with bold white text of at least 19 px; on phones, only the call and emergency controls remain visible. The earlier capture above predates that colour change.
- **Footer:** F uses a simplified sample sitemap without contact links or social icons. The implementation retains the full published footer destinations, central address/phone/email/WhatsApp data and six social sprites. On phones, the street address is visible above the city and hours; four common links are visible and the remaining destinations stay available under an accessible native «Más enlaces» disclosure. This makes the footer taller than F while retaining its blue surface and type hierarchy. Secondary text and links use approved white instead of the previously unapproved pale-blue hue; the phone footer capture above was refreshed after restoring the address. The fixed WhatsApp shortcut overlays the screenshots because it belongs to the shell, not the footer.
- **Mobile menu:** F depicts only a closed 44 px toggle, not an open-state design. The panel contains all eight routes, online services and contact options; Raul requested its Emergencia link be red-filled with bold white text of at least 19 px, rather than a red underline. Escape and the close button return focus to the toggle. The earlier menu capture predates that colour change.

The comparison artifacts are regenerated with `node scripts/capture-shell-parity.mjs` against the two local F HTML files and the local Angular server. Neither the F mockup's page body nor Inicio's current content was edited.
