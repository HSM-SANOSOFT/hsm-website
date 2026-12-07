import { Component, inject, PendingTasks, signal } from '@angular/core'
import { DOCUMENT } from '@angular/common'
import { Router } from '@angular/router'
import { Meta, Title } from '@angular/platform-browser'
import { GetPublicContent } from '../application/get-public-content'
import { normalizePath, type Page } from '../domain/page'
import type { Doctor, Specialty } from '../domain/doctor'
import { CONTENT_REPOSITORY } from '../infrastructure/tokens'
import { SiteHeader } from '../ui/site-header'
import { SiteFooter } from '../ui/site-footer'
import { SiteHero } from '../ui/site-hero'
import { SiteSection } from '../ui/site-section'
import { DoctorCard } from '../ui/doctor-card'
import { DoctorSearch } from '../ui/doctor-search'
import { BmiCalculator } from '../ui/bmi-calculator'
import { ContentBlock } from '../ui/content-block'
import { PatientFrameUrl } from '../ui/patient-frame-url'
import { DoctorProfile } from '../ui/doctor-profile'
import { PatientPortal } from '../ui/patient-portal'

@Component({
  selector: 'app-published-page',
  imports: [SiteHeader, SiteFooter, SiteHero, SiteSection, DoctorCard, DoctorSearch, BmiCalculator, ContentBlock, DoctorProfile, PatientPortal],
  template: `
    <app-site-header />
    <main>
      @if (page(); as record) {
        @if (isPortal(record)) { <app-patient-portal [src]="record.iframe!" [results]="record.path.endsWith('/resultados/')" /> }
        @else {
        @if (record.path !== '/' && !record.layout?.length) { <app-site-hero [title]="record.sections[0]?.heading || record.title.split(' - ')[0]" /> }
        @if (record.path === '/servicios/cirugia-bariatrica/') { <aside class="bariatric-calculator"><app-bmi-calculator /></aside> }
        @if (record.path === '/encuentra-a-un-medico/') {
          <div class="directory"><h1>Encuentra un Especialista</h1><div class="directory-layout"><aside><h2>Especialidades</h2><app-doctor-search [specialties]="specialtyNames()" (search)="query.set($event); pageIndex.set(0)" (specialtyChange)="specialty.set($event); pageIndex.set(0)" /></aside><div><p>Showing {{ pageIndex() * 12 + 1 }}–{{ Math.min((pageIndex() + 1) * 12, filteredDoctors().length) }} of {{ filteredDoctors().length }} results</p><div class="doctor-grid">@for (doctor of pagedDoctors(); track doctor.path) { <app-doctor-card [path]="doctor.path" [name]="doctor.name" [portrait]="doctor.portrait" [specialty]="doctor.specialties.join(', ')" /> }</div><div class="directory-pagination"><button type="button" [disabled]="pageIndex() === 0" (click)="pageIndex.set(pageIndex() - 1)">Página anterior</button><button type="button" aria-label="Siguiente página" [disabled]="(pageIndex() + 1) * 12 >= filteredDoctors().length" (click)="pageIndex.set(pageIndex() + 1)">Siguiente página</button></div></div></div></div>
        } @else {
          @if (record.layout?.length) { <div class="page-layout" [class.page-home]="record.path === '/'" [class.page-services]="record.path === '/servicios/'" [class.page-guide]="record.path === '/guia-al-paciente-y-visitante/'" [class.page-about]="record.path === '/nosotros/'">@for (block of record.layout; track $index) { <app-content-block [block]="block" [variant]="record.path === '/' ? homeVariant($index) : record.path === '/guia-al-paciente-y-visitante/' ? guideVariant($index) : record.path === '/servicios/' ? ($index === 1 ? 'service-excellence' : $index === 2 ? 'service-letters' : '') : record.path === '/nosotros/' && $index === 0 ? 'about-hero' : ''" /> }</div> }
          @else { @for (section of record.sections; track $index) { <app-site-section [heading]="section.heading || ''" [text]="section.text || ''" /> } }
          @if (record.iframe && !hasEmbeddedFrame(record)) { <iframe class="patient-frame" [src]="patientFrame.trust(record.iframe)" title="Aplicación de pacientes" loading="lazy"></iframe> }
        }
        }
      } @else if (doctor(); as profile) {
        <app-doctor-profile [doctor]="profile" />
      }
    </main>
    <app-site-footer />
  `,
})
export class PublishedPage {
  homeVariant(index: number) { return ({ 0: 'hero', 2: 'quick', 3: 'services', 4: 'excellence', 5: 'doctors', 6: 'stories', 7: 'reasons', 8: 'news' } as Record<number, string>)[index] ?? '' }
  guideVariant(index: number) { return ({ 2: 'visiting', 3: 'resources' } as Record<number, string>)[index] ?? '' }
  private readonly repository = inject(CONTENT_REPOSITORY)
  private readonly router = inject(Router)
  private readonly title = inject(Title)
  private readonly meta = inject(Meta)
  private readonly document = inject(DOCUMENT)
  private readonly pendingTasks = inject(PendingTasks)
  readonly patientFrame = inject(PatientFrameUrl)
  readonly page = signal<Page | null>(null)
  readonly doctor = signal<Doctor | null>(null)
  readonly doctors = signal<Doctor[]>([])
  readonly specialties = signal<Specialty[]>([])
  readonly query = signal('')
  readonly specialty = signal('')
  readonly pageIndex = signal(0)
  readonly Math = Math

  constructor() {
    const path = normalizePath(this.router.url.split('?')[0])
    const canonical = this.document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    canonical.setAttribute('href', `https://hospitalsantamaria.com.ec${path}`)
    this.document.head.appendChild(canonical)
    this.pendingTasks.run(async () => {
      const { page, doctor } = await new GetPublicContent(this.repository).execute(path)
      this.page.set(page)
      this.doctor.set(doctor)
      const title = page?.title ?? `${doctor?.name} - Hospital Santamaria`
      this.title.setTitle(title)
      if (page?.description) this.meta.updateTag({ name: 'description', content: page.description })
      this.meta.updateTag({ name: 'robots', content: 'index, follow' })
      if (path === '/encuentra-a-un-medico/') {
        this.doctors.set(await this.repository.listDoctors())
        this.specialties.set(await this.repository.listSpecialties())
      }
    })
  }

  specialtyNames() { return this.specialties().map(item => item.name) }
  filteredDoctors() {
    return this.doctors().filter(doctor => doctor.name.toLocaleLowerCase().includes(this.query().toLocaleLowerCase()) && (!this.specialty() || doctor.specialties.includes(this.specialty())))
  }
  pagedDoctors() { return this.filteredDoctors().slice(this.pageIndex() * 12, (this.pageIndex() + 1) * 12) }
  hasEmbeddedFrame(page: Page) { return JSON.stringify(page.layout ?? []).includes('"iframe"') }
  isPortal(page: Page) { return !!page.iframe && ['/guia-al-paciente-y-visitante/autoadmision/', '/guia-al-paciente-y-visitante/resultados/', '/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/'].includes(page.path) }
}
