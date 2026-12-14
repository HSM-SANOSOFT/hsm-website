import { Component } from '@angular/core'
import { SITE_CONTACT, telHref } from '../domain/site-contact'
import { SiteButton } from './site-button'

export const ONLINE_SERVICES = [
  { label: 'Autoadmisión', href: '/guia-al-paciente-y-visitante/autoadmision/' },
  { label: 'Call Center', href: '/call-center/' },
  { label: 'Resultados', href: '/guia-al-paciente-y-visitante/resultados/' },
  { label: 'Subida de informes', href: '/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/' },
] as const

@Component({
  selector: 'app-utility-bar',
  imports: [SiteButton],
  template: `<div class="utility-bar"><div class="utility-inner">
    <nav class="utility-services" aria-label="Servicios en línea">
      @for (service of services; track service.href) { <a [href]="service.href">{{ service.label }}</a> }
    </nav>
    <div class="utility-contact"><a class="utility-entry" href="/contactanos/">Ingreso</a>
       <a class="utility-phone" [href]="callHref">Call Center {{ contact.callCenter.label }}</a>
      <a appButton variant="emergency" [href]="emergencyHref">Emergencia</a>
    </div>
  </div></div>`,
  styles: `
    .utility-bar { background: var(--hsm-white); border-bottom: 1px solid var(--hsm-line); }
     .utility-inner { max-width: var(--hsm-dimension-1280); min-height: var(--hsm-dimension-56); margin: auto; padding: 0 var(--hsm-dimension-32); display: flex; align-items: center; justify-content: space-between; gap: var(--hsm-space-2); }
    .utility-services, .utility-contact { display: flex; align-items: center; gap: var(--hsm-space-2); }
     .utility-bar a:not(.btn) { display: inline-flex; align-items: center; min-height: var(--hsm-dimension-44); color: var(--hsm-blue-pressed); text-decoration: none; font-size: var(--hsm-type-14); font-weight: var(--hsm-weight-regular); white-space: nowrap; }
    .utility-bar a:hover { text-decoration: underline; }
     .utility-phone { font-weight: var(--hsm-weight-semibold) !important; }
     @media (max-width: 1150px) { .utility-services { gap: var(--hsm-space-1); } .utility-bar a:not(.btn) { font-size: var(--hsm-type-12); } .utility-inner { padding-inline: var(--hsm-dimension-16); } }
     @media (min-width: 768px) and (max-width: 1023px) { .utility-services { display: none; } }
     @media (max-width: 767px) { .utility-services, .utility-entry { display: none !important; } .utility-inner { justify-content: space-between; padding-inline: var(--hsm-dimension-16); } .utility-bar a:not(.btn) { font-size: var(--hsm-type-13); } .utility-contact { width: 100%; justify-content: space-between; gap: var(--hsm-dimension-8); } }
  `,
})
export class UtilityBar {
  readonly contact = SITE_CONTACT
  readonly services = ONLINE_SERVICES
  readonly callHref = telHref(SITE_CONTACT.callCenter.tel)
  readonly emergencyHref = telHref(SITE_CONTACT.emergency.tel)
}
