import { Injectable, inject } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'

const patientFrames = new Set([
  'https://hospitalsm.org/sanosoft/has/adm%20admision/autoadmision//',
  'https://hospitalsm.org/sanosoft/HAS/ADM%20ADMISION/Formatos_externos/',
  'https://hospitalsm.org/sanosoft/his/LABORATORIO/Resultados_Examenes/#no-back-button',
])

@Injectable({ providedIn: 'root' })
export class PatientFrameUrl {
  private readonly sanitizer = inject(DomSanitizer)
  trust(url: string) {
    if (!patientFrames.has(url)) throw new Error('Unapproved patient iframe URL')
    return this.sanitizer.bypassSecurityTrustResourceUrl(url)
  }
}
