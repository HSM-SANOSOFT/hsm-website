import { Component, inject, input } from '@angular/core'
import { PatientFrameUrl } from './patient-frame-url'

@Component({ selector: 'app-patient-portal', styleUrl: './patient-portal.css', template: `<section class="patient-portal" [class.results-portal]="results()"><iframe [src]="trusted.trust(src())" title="Aplicación de pacientes" loading="lazy"></iframe></section>` })
export class PatientPortal { readonly src = input.required<string>(); readonly results = input(false); readonly trusted = inject(PatientFrameUrl) }
