import { Component, input } from '@angular/core'
import type { Doctor } from '../domain/doctor'
import { SITE_CONTACT, legacyCallCenterLabel } from '../domain/site-contact'
import { SiteSection } from './site-section'
import { SiteCta } from './site-cta'

@Component({
  selector: 'app-doctor-profile',
  styleUrl: './doctor-profile.css',
  imports: [SiteSection, SiteCta],
  template: `<div class="doctor-page"><div class="doctor-profile"><div class="profile-summary"><h1>{{ doctor().name }}</h1><p>{{ doctor().specialties.join(' · ') }}</p><app-site-cta label="Solicite una cita" href="/contactanos/" /></div><div class="profile-image"><img [src]="doctor().portrait" [alt]="doctor().name" /></div></div>
    <div class="profile-details"><div>@for (detail of doctor().details; track $index) { @if (detail.value && !isSupplement(detail.label)) { <app-site-section [heading]="detail.label === doctor().name ? '' : detail.label" [text]="detail.value" /> } }</div><aside class="practice-card"><h2>Ubicacion de práctica</h2><p>Hospital Santamaria</p><p>{{ contact.address }}</p><p>{{ contact.whatsapp.label }}</p><p>{{ practicePhone }}</p></aside></div>
    <div class="profile-support"><h2>Especialistas Similares:</h2><div class="related-doctors">@for (image of doctor().images?.slice(1, 3) ?? []; track image.src) { <a [href]="relatedHref(image.alt)"><img [src]="image.src" [alt]="image.alt" /><span>{{ image.alt }}</span></a> }</div><div class="assistance-cards">@for (detail of doctor().details; track $index) { @if (isAssistance(detail.label)) { <article><h3>{{ detail.label }}</h3><p>{{ detail.value }}</p><a href="/contactanos/">Más información</a></article> } }</div></div>
  </div>`,
})
export class DoctorProfile {
  readonly doctor = input.required<Doctor>()
  readonly contact = SITE_CONTACT
  readonly practicePhone = legacyCallCenterLabel
  isAssistance(label: string) { return ['¿Necesitas asistencia?', 'Consejero financiero', 'Paga tu factura'].includes(label) }
  isSupplement(label: string) { return label === 'Ubicacion de práctica' || label === 'Especialistas Similares:' || label === 'Related products' || this.isAssistance(label) || this.doctor().images?.slice(1).some(image => image.alt === label) === true }
  relatedHref(name: string) { return this.doctor().links.find(link => link.text === name)?.href ?? '/encuentra-a-un-medico/' }
}
