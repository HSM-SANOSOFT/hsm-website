import { Component, inject, input } from '@angular/core'
import { PatientFrameUrl } from './patient-frame-url'

@Component({ selector: 'app-patient-portal', template: `<section class="patient-portal"><iframe [src]="trusted.trust(src())" title="Aplicación de pacientes" loading="lazy"></iframe></section>` })
export class PatientPortal { readonly src = input.required<string>(); readonly trusted = inject(PatientFrameUrl) }
