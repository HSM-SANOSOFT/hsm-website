import { Component, inject, signal } from '@angular/core'
import { DOCUMENT } from '@angular/common'

@Component({
  selector: 'app-site-header',
  template: `<header class="site-header">
    <div class="utility">
       <div class="online"><button type="button" (click)="onlineOpen.set(!onlineOpen())" [attr.aria-expanded]="onlineOpen()">SERVICIOS ONLINE</button>
        @if (onlineOpen()) { <nav aria-label="Servicios en línea"><a href="/guia-al-paciente-y-visitante/autoadmision/">Autoadmision</a><a href="/call-center/">Call Center</a><a href="/guia-al-paciente-y-visitante/resultados/">Resultados</a><a href="/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/">Subida de informes externos</a></nav> }
      </div>
      <nav aria-label="Accesos rápidos"><a href="/contactanos/">Emergencia</a><a href="/encuentra-a-un-medico/">Encuentra un médico</a><a href="/contactanos/">Contáctanos</a><span>Paga una factura</span></nav>
    </div>
    <div class="header-main"><a href="/" aria-label="Hospital Santamaria, inicio"><img src="/media/2024/07/2.-Logo-HSM-2025.webp" alt="Hospital Santamaria" /></a><a class="entry" href="/contactanos/"><span aria-hidden="true">➜</span> Ingreso</a><button type="button" class="mobile-menu-toggle" aria-label="Abrir menú" [attr.aria-expanded]="menuOpen()" (click)="menuOpen.set(!menuOpen())"><span></span><span></span><span></span></button></div>
    <nav class="main-navigation" [class.is-open]="menuOpen()" aria-label="Navegación principal"><a href="/" [attr.aria-current]="current('/')">Inicio</a><a href="/nosotros/" [attr.aria-current]="current('/nosotros/')">Hospital</a><a href="/servicios/" [attr.aria-current]="current('/servicios/')">Servicios</a><a href="/encuentra-a-un-medico/" [attr.aria-current]="current('/encuentra-a-un-medico/')">Nuestros Médicos</a><a href="/guia-al-paciente-y-visitante/" [attr.aria-current]="current('/guia-al-paciente-y-visitante/')">Pacientes</a><a href="/contactanos/" [attr.aria-current]="current('/contactanos/')">Contactos</a><a href="/noticia/" [attr.aria-current]="current('/noticia/')">Noticias</a><a href="/promociones/" [attr.aria-current]="current('/promociones/')">Promociones</a></nav>
    <nav class="social-rail" aria-label="Redes sociales"><a href="https://www.facebook.com/hospitalsantamariaec" aria-label="Facebook"><svg aria-hidden="true"><use href="/icons/social.svg#facebook" /></svg></a><a href="https://www.instagram.com/hospitalsantamariaec/" aria-label="Instagram"><svg aria-hidden="true"><use href="/icons/social.svg#instagram" /></svg></a><a href="https://www.tiktok.com/@hospitalsantamariaec" aria-label="TikTok"><svg aria-hidden="true"><use href="/icons/social.svg#tiktok" /></svg></a><a href="https://www.linkedin.com/company/hospital-santamaria" aria-label="LinkedIn"><svg aria-hidden="true"><use href="/icons/social.svg#linkedin" /></svg></a><a href="https://x.com/HospiSantamaria" aria-label="X"><svg aria-hidden="true"><use href="/icons/social.svg#x" /></svg></a><a href="https://www.youtube.com/@hospitalsantamariaec" aria-label="YouTube"><svg aria-hidden="true"><use href="/icons/social.svg#youtube" /></svg></a></nav>
    <a class="whatsapp-float" href="https://wa.me/593980892296" aria-label="WhatsApp"><svg aria-hidden="true"><use href="/icons/social.svg#whatsapp" /></svg></a>
  </header>`,
})
export class SiteHeader {
  readonly onlineOpen = signal(false)
  readonly menuOpen = signal(false)
  private readonly document = inject(DOCUMENT)
  current(path: string) {
    const pathname = this.document.location?.pathname ?? ''
    return (pathname.endsWith('/') ? pathname : pathname + '/') === path ? 'page' : null
  }
}
