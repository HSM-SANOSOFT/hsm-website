import { DOCUMENT } from '@angular/common'
import { Component, inject } from '@angular/core'
import { SITE_CONTACT } from '../domain/site-contact'
import { SiteButton } from './site-button'
import { UtilityBar } from './utility-bar'
import { MobileMenu } from './mobile-menu'

export const MAIN_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Hospital', href: '/nosotros/' },
  { label: 'Servicios', href: '/servicios/' },
  { label: 'Nuestros Médicos', href: '/encuentra-a-un-medico/' },
  { label: 'Pacientes', href: '/guia-al-paciente-y-visitante/' },
  { label: 'Contactos', href: '/contactanos/' },
  { label: 'Noticias', href: '/noticia/' },
  { label: 'Promociones', href: '/promociones/' },
] as const

@Component({
  selector: 'app-site-header',
  imports: [SiteButton, UtilityBar, MobileMenu],
  template: `<header class="site-header">
    <app-utility-bar />
    <div class="header-main">
      <a class="header-logo" href="/" aria-label="Hospital Santamaria, inicio"><img src="/media/2024/07/2.-Logo-HSM-2025.webp" alt="Hospital Santamaria" /></a>
      <nav class="main-navigation" aria-label="Navegación principal">
        @for (link of links; track link.href) { <a [href]="link.href" [attr.aria-current]="current(link.href)">{{ link.label }}</a> }
      </nav>
      <a appButton href="/contactanos/" class="header-appointment">Agenda una cita</a>
      <app-mobile-menu [links]="mobileLinks" />
    </div>
    <a class="whatsapp-float" [href]="contact.whatsapp.url" aria-label="WhatsApp"><svg aria-hidden="true"><use href="/icons/social.svg#whatsapp" /></svg></a>
  </header>`,
  styles: `
     .site-header { background: var(--hsm-white); }
     .header-main { max-width: var(--hsm-dimension-1280); min-height: var(--hsm-dimension-90); margin: auto; padding: var(--hsm-dimension-16) var(--hsm-dimension-32); display: flex; align-items: center; gap: var(--hsm-dimension-24); }
    .header-logo { display: flex; flex: 0 0 auto; align-items: center; min-height: var(--hsm-dimension-44); }
     .header-logo img { display: block; width: var(--hsm-dimension-200); max-height: var(--hsm-dimension-56); object-fit: contain; }
     .main-navigation { display: flex; flex: 1; align-items: center; justify-content: flex-end; gap: var(--hsm-dimension-16); }
     .main-navigation a { display: inline-flex; align-items: center; min-height: var(--hsm-dimension-44); color: var(--hsm-blue-pressed); text-decoration: none; font-size: var(--hsm-type-14); font-weight: var(--hsm-weight-medium); white-space: nowrap; }
     .header-appointment { border-radius: var(--hsm-dimension-12); }
    .main-navigation a:hover, .main-navigation a[aria-current='page'] { color: var(--hsm-blue); text-decoration: underline; text-decoration-color: var(--hsm-shell-red); text-decoration-thickness: var(--hsm-dimension-2); }
    .whatsapp-float { position: fixed; right: var(--hsm-dimension-18); bottom: var(--hsm-space-2); z-index: 8; display: grid; place-items: center; width: var(--hsm-dimension-48); height: var(--hsm-dimension-48); border-radius: var(--hsm-radius-pill); background: var(--hsm-blue); color: var(--hsm-white); box-shadow: var(--hsm-shadow); }
    .whatsapp-float svg { width: var(--hsm-dimension-28); height: var(--hsm-dimension-28); fill: currentColor; }
    .whatsapp-float:hover { background: var(--hsm-blue-hover); color: var(--hsm-white); }
     @media (max-width: 1200px) { .header-logo img { width: var(--hsm-dimension-188); } .header-main { gap: var(--hsm-dimension-12); } .main-navigation { gap: var(--hsm-dimension-8); } .main-navigation a { font-size: var(--hsm-type-11); } }
     @media (max-width: 1023px) { .main-navigation, .header-appointment { display: none; } .header-main { justify-content: space-between; } }
     @media (max-width: 767px) { .header-main { min-height: var(--hsm-dimension-69); padding: var(--hsm-dimension-12) var(--hsm-dimension-16); } .header-logo img { width: var(--hsm-dimension-150); max-height: var(--hsm-dimension-44); } }
  `,
})
export class SiteHeader {
  readonly contact = SITE_CONTACT
  readonly links = MAIN_LINKS
  private readonly document = inject(DOCUMENT)
  get mobileLinks() {
    return this.links.map(link => ({ ...link, current: this.current(link.href) === 'page' }))
  }

  current(path: string) {
    const pathname = this.document.location?.pathname ?? ''
    return (pathname.endsWith('/') ? pathname : pathname + '/') === path ? 'page' : null
  }
}
