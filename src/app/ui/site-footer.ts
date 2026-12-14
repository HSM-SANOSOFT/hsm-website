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
      <nav aria-label="Sobre Nosotros"><h3>Sobre Nosotros</h3><a href="/nosotros/">Perfil corporativo</a><a href="/guia-al-paciente-y-visitante/resultados/">Resultados clínicos</a><a href="/contactanos/">Ubicaciones</a><a href="/contactanos/">Solicitudes de medios</a><a href="/contactanos/">Contáctanos</a></nav>
      <nav aria-label="Atención al Paciente"><h3>Atención al Paciente</h3><a href="/guia-al-paciente-y-visitante/">Educación para el paciente</a><a href="/servicios/">Especialidades y servicios</a><a href="/guia-al-paciente-y-visitante/">Tu visita al Hospital</a></nav>
      <nav aria-label="Carreras"><h3>Carreras</h3><a href="/nosotros/">Visión general</a><a href="/nosotros/">¿Por qué elegirnos?</a><a href="/contactanos/">Opciones de carrera</a><a href="/contactanos/">Patrocinios</a></nav>
      <nav aria-label="Políticas"><h3>Políticas</h3><a href="/cookies/">Cookies</a><a href="/lopd-2/">Privacidad</a></nav>
    </div>
    <div class="footer-bottom"><span>Copyright © 2024 Hospital Santamaria</span><nav aria-label="Redes sociales">
      @for (social of socials; track social.name) { <a [href]="social.url" [attr.aria-label]="social.name"><svg aria-hidden="true"><use [attr.href]="'/icons/social.svg#' + social.icon" /></svg></a> }
    </nav></div>
  </footer>`,
  styles: `
    .site-footer { background: var(--hsm-blue-pressed); color: var(--hsm-white); }
    .footer-main { max-width: var(--hsm-content-width); margin: auto; padding: var(--hsm-dimension-65) var(--hsm-dimension-24); display: grid; grid-template-columns: 2fr repeat(4, 1fr); gap: var(--hsm-dimension-24); }
    .footer-main h2 { margin: 0 0 var(--hsm-dimension-16); font-size: var(--hsm-type-21); font-weight: var(--hsm-weight-bold); }
    .footer-main h3 { margin: 0 0 var(--hsm-dimension-16); font-size: var(--hsm-type-15); font-weight: var(--hsm-weight-semibold); }
    .footer-main p { margin: 0 0 var(--hsm-dimension-12); font-size: var(--hsm-type-13); }
    .footer-main a { display: flex; align-items: center; min-height: var(--hsm-dimension-44); color: var(--hsm-white); font-size: var(--hsm-type-13); text-decoration: none; overflow-wrap: anywhere; }
    .footer-main a:hover, .footer-bottom a:hover { text-decoration: underline; }
    .footer-bottom { border-top: 1px solid var(--hsm-border-translucent); min-height: var(--hsm-dimension-80); padding: var(--hsm-dimension-12) max(var(--hsm-dimension-24), calc((100% - var(--hsm-content-width))/2)); display: flex; justify-content: space-between; align-items: center; gap: var(--hsm-dimension-16); font-size: var(--hsm-type-13); }
    .footer-bottom nav { display: flex; align-items: center; gap: var(--hsm-dimension-4); }
    .footer-bottom a { display: grid; place-items: center; width: var(--hsm-dimension-44); height: var(--hsm-dimension-44); color: var(--hsm-white); }
    .footer-bottom svg { width: var(--hsm-dimension-20); height: var(--hsm-dimension-20); fill: currentColor; }
    @media (max-width: 1023px) { .footer-main { grid-template-columns: repeat(2, minmax(0, 1fr)); } .footer-contact { grid-column: 1 / -1; } }
    @media (max-width: 500px) { .footer-main { padding: var(--hsm-dimension-48) var(--hsm-dimension-24); gap: var(--hsm-dimension-24); } .footer-bottom { flex-wrap: wrap; justify-content: center; text-align: center; padding-inline: var(--hsm-dimension-16); } }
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
