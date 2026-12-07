import { Component, signal } from '@angular/core'

@Component({
  selector: 'app-site-header',
  template: `<header class="site-header">
    <div class="utility">
      <div class="online"><button type="button" (click)="onlineOpen.set(!onlineOpen())" [attr.aria-expanded]="onlineOpen()">Servicios Online</button>
        @if (onlineOpen()) { <nav aria-label="Servicios en línea"><a href="/guia-al-paciente-y-visitante/autoadmision/">Autoadmision</a><a href="/call-center/">Call Center</a><a href="/guia-al-paciente-y-visitante/resultados/">Resultados</a><a href="/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/">Subida de informes externos</a></nav> }
      </div>
      <nav aria-label="Accesos rápidos"><a href="/contactanos/">Emergencia</a><a href="/encuentra-a-un-medico/">Encuentra un médico</a><a href="/contactanos/">Contáctanos</a><span>Paga una factura</span></nav>
    </div>
    <div class="header-main"><a href="/" aria-label="Hospital Santamaria, inicio"><img src="/media/2024/07/2.-Logo-HSM-2025.webp" alt="Hospital Santamaria" /></a><a class="entry" href="/contactanos/">Ingreso</a></div>
    <nav class="main-navigation" aria-label="Navegación principal"><a href="/">Inicio</a><a href="/nosotros/">Hospital</a><a href="/servicios/">Servicios</a><a href="/encuentra-a-un-medico/">Nuestros Médicos</a><a href="/guia-al-paciente-y-visitante/">Pacientes y visitantes</a><a href="/noticia/">Noticias</a><a href="/contactanos/">Contáctanos</a></nav>
  </header>`,
})
export class SiteHeader { readonly onlineOpen = signal(false) }
