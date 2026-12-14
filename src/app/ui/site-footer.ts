import { Component } from '@angular/core'
import { SITE_CONTACT, telHref, mailHref } from '../domain/site-contact'

@Component({
  selector: 'app-site-footer',
  template: `<footer class="site-footer">
    <div class="footer-main">
      <div class="footer-contact"><h2>Hospital Santamaria</h2><p>{{ contact.address }}</p><p>{{ contact.city }}</p><p>{{ contact.hours }}</p>
        <a [href]="callHref">Call Center · {{ contact.callCenter.label }}</a>
        <a [href]="contact.whatsapp.url">WhatsApp · {{ contact.whatsapp.label }}</a>
        <a [href]="infoHref">{{ contact.email.info }}</a>
      </div>
       <div class="footer-links">
       <nav aria-label="Sobre Nosotros"><h3>Sobre Nosotros</h3><a href="/nosotros/">Perfil corporativo</a><a href="/guia-al-paciente-y-visitante/resultados/">Resultados clínicos</a><a href="/contactanos/">Ubicaciones</a><a href="/contactanos/">Solicitudes de medios</a><a href="/contactanos/">Contáctanos</a></nav>
      <nav aria-label="Atención al Paciente"><h3>Atención al Paciente</h3><a href="/guia-al-paciente-y-visitante/">Educación para el paciente</a><a href="/servicios/">Especialidades y servicios</a><a href="/guia-al-paciente-y-visitante/">Tu visita al Hospital</a></nav>
      <nav aria-label="Carreras"><h3>Carreras</h3><a href="/nosotros/">Visión general</a><a href="/nosotros/">¿Por qué elegirnos?</a><a href="/contactanos/">Opciones de carrera</a><a href="/contactanos/">Patrocinios</a></nav>
       <nav aria-label="Políticas"><h3>Políticas</h3><a href="/cookies/">Cookies</a><a href="/lopd-2/">Privacidad</a></nav></div>
       <nav class="footer-quick" aria-label="Accesos del pie de página"><a href="/nosotros/">Perfil corporativo</a><a href="/guia-al-paciente-y-visitante/">Tu visita</a><a href="/contactanos/">Carreras</a><a href="/lopd-2/">Privacidad</a></nav>
       <details class="footer-extra"><summary>Más enlaces</summary><nav aria-label="Otros enlaces del hospital">
         <a href="/guia-al-paciente-y-visitante/resultados/">Resultados clínicos</a><a href="/contactanos/">Ubicaciones</a><a href="/contactanos/">Solicitudes de medios</a><a href="/contactanos/">Contáctanos</a><a href="/guia-al-paciente-y-visitante/">Educación para el paciente</a><a href="/servicios/">Especialidades y servicios</a><a href="/nosotros/">Visión general</a><a href="/nosotros/">¿Por qué elegirnos?</a><a href="/contactanos/">Opciones de carrera</a><a href="/contactanos/">Patrocinios</a><a href="/cookies/">Cookies</a>
       </nav></details>
    </div>
    <div class="footer-bottom"><span>Copyright © 2024 Hospital Santamaria</span><nav aria-label="Redes sociales">
      @for (social of socials; track social.name) { <a [href]="social.url" [attr.aria-label]="social.name"><svg aria-hidden="true"><use [attr.href]="'/icons/social.svg#' + social.icon" /></svg></a> }
    </nav></div>
  </footer>`,
  styles: `
     .site-footer { background: var(--hsm-blue-pressed); color: var(--hsm-shell-footer-text); }
     .footer-main { max-width: var(--hsm-dimension-1280); margin: auto; padding: var(--hsm-dimension-56) var(--hsm-dimension-32) var(--hsm-dimension-24); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: var(--hsm-dimension-32); }
     .footer-main h2 { margin: 0 0 var(--hsm-dimension-12); color: var(--hsm-white); font-size: var(--hsm-type-20); font-weight: var(--hsm-weight-bold); }
     .footer-links { display: contents; }
     .footer-quick, .footer-extra { display: none; }
     .footer-main h3 { margin: 0 0 var(--hsm-dimension-8); color: var(--hsm-white); font-size: var(--hsm-type-14); font-weight: var(--hsm-weight-semibold); }
     .footer-main p { margin: 0 0 var(--hsm-dimension-6); font-size: var(--hsm-type-13); }
     .footer-main a { display: flex; align-items: center; min-height: var(--hsm-dimension-44); color: var(--hsm-shell-footer-text); font-size: var(--hsm-type-13); text-decoration: none; overflow-wrap: anywhere; }
    .footer-main a:hover, .footer-bottom a:hover { text-decoration: underline; }
     .footer-bottom { border-top: 1px solid var(--hsm-border-translucent); max-width: var(--hsm-dimension-1230); min-height: var(--hsm-dimension-80); margin: auto; padding: var(--hsm-dimension-12) 0; display: flex; justify-content: space-between; align-items: center; gap: var(--hsm-dimension-16); font-size: var(--hsm-type-13); }
    .footer-bottom nav { display: flex; align-items: center; gap: var(--hsm-dimension-4); }
    .footer-bottom a { display: grid; place-items: center; width: var(--hsm-dimension-44); height: var(--hsm-dimension-44); color: var(--hsm-white); }
    .footer-bottom svg { width: var(--hsm-dimension-20); height: var(--hsm-dimension-20); fill: currentColor; }
    @media (max-width: 1023px) { .footer-main { grid-template-columns: repeat(2, minmax(0, 1fr)); } .footer-contact { grid-column: 1 / -1; } }
     @media (max-width: 500px) { .footer-main { display: block; padding: var(--hsm-dimension-36) var(--hsm-dimension-16) var(--hsm-dimension-16); } .footer-contact p:first-of-type { display: none; } .footer-contact p { margin-bottom: 0; } .footer-links { display: none; } .footer-quick { display: flex; flex-wrap: wrap; column-gap: var(--hsm-dimension-18); margin-top: var(--hsm-dimension-12); } .footer-quick a { color: var(--hsm-white); } .footer-extra { display: block; border-top: 1px solid var(--hsm-border-translucent); margin-top: var(--hsm-dimension-12); } .footer-extra summary { min-height: var(--hsm-dimension-44); padding: var(--hsm-dimension-12) 0; color: var(--hsm-white); font-size: var(--hsm-type-14); cursor: pointer; } .footer-bottom { flex-wrap: wrap; justify-content: center; text-align: center; padding-inline: var(--hsm-dimension-16); } }
  `,
})
export class SiteFooter {
  readonly contact = SITE_CONTACT
  readonly callHref = telHref(SITE_CONTACT.callCenter.tel)
  readonly infoHref = mailHref(SITE_CONTACT.email.info)
  readonly socials = [
    { name: 'Facebook', icon: 'facebook', url: SITE_CONTACT.social.facebook },
    { name: 'Instagram', icon: 'instagram', url: SITE_CONTACT.social.instagram },
    { name: 'TikTok', icon: 'tiktok', url: SITE_CONTACT.social.tiktok },
    { name: 'LinkedIn', icon: 'linkedin', url: SITE_CONTACT.social.linkedin },
    { name: 'X', icon: 'x', url: SITE_CONTACT.social.x },
    { name: 'YouTube', icon: 'youtube', url: SITE_CONTACT.social.youtube },
  ]
}
