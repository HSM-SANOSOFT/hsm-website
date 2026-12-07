import { Component } from '@angular/core'

@Component({
  selector: 'app-site-header',
  template: `<header class="site-header"><div class="utility"><span>Hospital Santamaria · Guayaquil</span><nav aria-label="Servicios en línea"><a href="/guia-al-paciente-y-visitante/autoadmision/">Autoadmision</a><a href="/guia-al-paciente-y-visitante/resultados/">Resultados</a></nav></div><div class="main-navigation"><a href="/" aria-label="Hospital Santamaria, inicio"><img src="/media/2024/07/2.-Logo-HSM-2025.webp" alt="Hospital Santamaria" /></a><nav aria-label="Navegación principal"><a href="/nosotros/">Nosotros</a><a href="/servicios/">Servicios</a><a href="/encuentra-a-un-medico/">Encuentra a un médico</a><a href="/guia-al-paciente-y-visitante/">Pacientes y visitantes</a><a href="/noticia/">Noticias</a><a href="/contactanos/">Contáctanos</a></nav></div></header>`,
})
export class SiteHeader {}
