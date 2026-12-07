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
import { SiteCta } from '../ui/site-cta'
import { DoctorCard } from '../ui/doctor-card'
import { DoctorSearch } from '../ui/doctor-search'
import { BmiCalculator } from '../ui/bmi-calculator'
import { ContentBlock } from '../ui/content-block'
import { PatientFrameUrl } from '../ui/patient-frame-url'

@Component({
  selector: 'app-published-page',
  imports: [SiteHeader, SiteFooter, SiteHero, SiteSection, SiteCta, DoctorCard, DoctorSearch, BmiCalculator, ContentBlock],
  template: `
    <app-site-header />
    <main>
      @if (page(); as record) {
        @if (record.path !== '/') { <app-site-hero [title]="record.sections[0]?.heading || record.title.split(' - ')[0]" /> }
        @if (record.path === '/encuentra-a-un-medico/') {
          <div class="directory"><h1>Encuentra un Especialista</h1><app-doctor-search [specialties]="specialtyNames()" (search)="query.set($event)" (specialtyChange)="specialty.set($event)" /><div class="doctor-grid">@for (doctor of filteredDoctors(); track doctor.path) { <app-doctor-card [path]="doctor.path" [name]="doctor.name" [portrait]="doctor.portrait" [specialty]="doctor.specialties.join(', ')" /> }</div></div>
        } @else {
          @if (record.path === '/') { <h1 class="home-heading">{{ record.sections[0]?.heading }}</h1> }
          @if (record.layout?.length) { <div class="page-layout">@for (block of record.layout; track $index) { <app-content-block [block]="block" /> }</div> }
          @else { @for (section of record.sections; track $index) { <app-site-section [heading]="section.heading || ''" [text]="section.text || ''" /> } }
          @if (record.iframe && !hasEmbeddedFrame(record)) { <iframe class="patient-frame" [src]="patientFrame.trust(record.iframe)" title="Aplicación de pacientes" loading="lazy"></iframe> }
          @if (record.path === '/servicios/cirugia-bariatrica/') { <app-bmi-calculator /> }
          @if (record.path === '/contactanos/') { <p class="notice">El formulario de contacto no está disponible temporalmente. Llámanos al 04 2404650.</p> }
        }
      } @else if (doctor(); as profile) {
        <app-site-hero [title]="profile.name" />
        <div class="doctor-profile"><img [src]="profile.portrait" [alt]="profile.name" /><div><p>{{ profile.specialties.join(' · ') }}</p>@for (detail of profile.details; track $index) { @if (detail.value) { <app-site-section [heading]="detail.label" [text]="detail.value" /> } }<app-site-cta label="Solicite una cita" href="/contactanos/" /></div></div>
      }
    </main>
    <app-site-footer />
  `,
})
export class PublishedPage {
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
  hasEmbeddedFrame(page: Page) { return JSON.stringify(page.layout ?? []).includes('"iframe"') }
}
