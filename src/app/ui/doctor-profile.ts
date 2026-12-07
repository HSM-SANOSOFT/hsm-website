import { Component, input } from '@angular/core'
import type { Doctor } from '../domain/doctor'
import { SiteSection } from './site-section'
import { SiteCta } from './site-cta'

@Component({
  selector: 'app-doctor-profile',
  imports: [SiteSection, SiteCta],
  template: `<div class="doctor-page"><div class="doctor-profile"><div class="profile-summary"><h1>{{ doctor().name }}</h1><p>{{ doctor().specialties.join(' · ') }}</p><app-site-cta label="Solicite una cita" href="/contactanos/" /></div><div class="profile-image"><img [src]="doctor().portrait" [alt]="doctor().name" /></div></div>
    <div class="profile-details">@for (detail of doctor().details; track $index) { @if (detail.value) { <app-site-section [heading]="detail.label" [text]="detail.value" /> } }</div>
    <div class="profile-location"><h2>Ubicacion de práctica</h2><p>Hospital Santamaria · Lorenzo de Garaycoa 3209, Guayaquil, EC</p><app-site-cta label="Solicite una cita" href="/contactanos/" /></div>
  </div>`,
})
export class DoctorProfile { readonly doctor = input.required<Doctor>() }
