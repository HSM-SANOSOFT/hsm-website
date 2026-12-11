import { Component, inject, input } from '@angular/core'
import { SiteAccordion } from './site-accordion'
import { SiteCta } from './site-cta'
import type { ContentBlock as Block } from '../domain/page'
import { PatientFrameUrl } from './patient-frame-url'
import { HomeHero, QuickAccess, ServiceTiles, Excellence, homeTiles, homeExcellence } from './home-sections'
import { ContactForm } from './contact-form'
import { Router } from '@angular/router'

@Component({
  selector: 'app-content-block',
  imports: [SiteAccordion, SiteCta, HomeHero, QuickAccess, ServiceTiles, Excellence, ContactForm],
  template: `
    @if (variant() === 'hero') { <app-home-hero heading="Liderando la Atención Médica con Tecnología de Punta en Guayaquil" subtitle="Centro de Excelencia en Cirugía Bariátrica" /> }
    @else if (variant() === 'quick') { <app-quick-access [items]="quickAccess" /> }
    @else if (variant() === 'services') { <app-service-tiles [tiles]="tiles(block())" /> }
    @else if (variant() === 'excellence') { <app-excellence [title]="excellence(block()).title" [iso]="excellence(block()).iso" [aimis]="excellence(block()).aimis" [specialties]="excellence(block()).specialties" /> }
    @else if (variant() === 'service-excellence') { <app-excellence [title]="excellence(block()).title" [iso]="excellence(block()).iso" [aimis]="excellence(block()).aimis" [specialties]="excellence(block()).specialties" /> }
    @else if (variant() === 'service-letters') { <section class="service-directory"><h2>Explorar todas las especialidades y servicios</h2><p>Explorar de la A a la Z</p><nav class="service-alphabet" aria-label="Índice alfabético">@for (group of block().children?.[2]?.children ?? []; track $index) { <a [href]="'#letter-' + $index">{{ group.children?.[1]?.text }}</a> }</nav><div class="service-letters">@for (group of block().children?.[2]?.children ?? []; track $index) { <article class="letter-card" [attr.id]="'letter-' + $index"><h3>{{ group.children?.[1]?.text }}</h3>@for (service of (group.children ?? []).slice(2); track $index) { <a [href]="service.links?.[0]?.href || '/contactanos/'">{{ service.text }}</a> }</article> }</div></section> }
    @else if (variant() === 'about-hero') { <section class="about-banner" [style.background-image]="'linear-gradient(var(--hsm-overlay-clear), var(--hsm-overlay-about)),url(' + block().children?.[0]?.background + ')'"><h1 class="page-title">Tu salud es nuestra prioridad</h1></section> }
    @else if (variant() === 'doctors') { <div class="home-doctors"><img [src]="block().children?.[0]?.children?.[0]?.images?.[0]?.src" alt="Equipo médico del Hospital Santamaria" /><div><h2>{{ block().children?.[1]?.children?.[0]?.children?.[0]?.text }}</h2><p>{{ block().children?.[1]?.children?.[0]?.children?.[1]?.text }}</p><a href="/encuentra-a-un-medico/">Elige por especialidad</a><div class="doctor-facts">@for (fact of block().children?.[1]?.children?.[1]?.children ?? []; track $index) { <span>{{ fact.text }}</span> }</div></div></div> }
    @else if (variant() === 'stories') { <div class="home-stories"><div><h2>{{ block().children?.[0]?.children?.[0]?.children?.[0]?.text }}</h2><h3>{{ block().children?.[0]?.children?.[0]?.children?.[1]?.text }}</h3><p>{{ block().children?.[0]?.children?.[0]?.children?.[2]?.text }}</p></div><div class="story-grid">@for (row of block().children?.[1]?.children ?? []; track $index) { @for (card of row.children ?? []; track $index) { <article class="story-card" [style.background-image]="'linear-gradient(var(--hsm-overlay-clear), var(--hsm-overlay-story)),url(' + card.background + ')'"><h3>{{ card.children?.[1]?.text }}</h3></article> } }</div></div> }
    @else if (variant() === 'reasons') { <section class="home-reasons"><h2>{{ block().children?.[1]?.text }}</h2><div class="reason-grid">@for (card of block().children?.[2]?.children ?? []; track $index) { <article class="reason-card"><img [src]="card.children?.[0]?.images?.[0]?.src" alt="" /><p>{{ card.children?.[1]?.text }}</p></article> }</div></section> }
    @else if (variant() === 'news') { <section class="home-news"><h2>{{ block().children?.[0]?.text }}</h2><div class="news-grid">@for (image of block().children?.[1]?.images ?? []; track image.src) { <a class="news-card" [href]="block().children?.[1]?.links?.[$index]?.href || '/noticia/'"><img [src]="image.src" [alt]="image.alt" /></a> }</div></section> }
    @else if (variant() === 'visiting') { <section class="guide-visiting"><img [src]="block().children?.[0]?.children?.[0]?.images?.[0]?.src" alt="Hospital Santamaria, espacio para visitantes" /><div><h2>Horarios de visita</h2><div class="visiting-grid">@for (item of block().children?.[1]?.children?.[1]?.children ?? []; track $index) { <article class="visiting-card"><h3>{{ item.children?.[0]?.text?.split('\n')?.[0] }}</h3><p>{{ item.children?.[0]?.text?.split('\n')?.[1] }}</p></article> }</div></div></section> }
    @else if (variant() === 'resources') { <section class="guide-resources">@for (item of block().children ?? []; track $index) { <article class="guide-resource"><img [src]="item.children?.[0]?.images?.[0]?.src" alt="" /><h3>{{ item.children?.[1]?.children?.[0]?.text?.split('\n')?.[0] }}</h3><a href="/contactanos/">Más información</a></article> }</section> }
    @else if (block().type === 'row' || block().type === 'column') {
      <div [class]="block().type === 'row' ? 'content-row' : 'content-column'" [style.background-image]="block().background ? 'url(' + block().background + ')' : null" [style.min-height]="safeHeight()" [style.padding-top]="safeSpacing(block().paddingTop)" [style.padding-bottom]="safeSpacing(block().paddingBottom)">
        @for (child of block().children ?? []; track $index) { <app-content-block [block]="child" /> }
      </div>
    } @else if (block().type === 'bdt-logo-grid') {
      <div class="partner-grid">@for (image of block().images ?? []; track image.src) { <div><img [src]="image.src" [alt]="image.alt" loading="lazy" /></div> }</div>
    } @else if (block().type === 'jkit_product_carousel') {
      <div class="doctor-carousel">@for (image of block().images ?? []; track image.src) { <a [href]="block().links?.[$index * 2]?.href || '/encuentra-a-un-medico/'"><img [src]="image.src" [alt]="image.alt" loading="lazy" /></a> }</div>
    } @else if (block().type === 'bdt-video-gallery') {
      <div class="video-gallery"><div class="video-placeholder" aria-label="Galería de videos"></div><nav aria-label="Videos de cirugía bariátrica">@for (link of (block().links ?? []).slice(0, 3); track link.href) { <a [href]="link.href" target="_blank" rel="noopener noreferrer">{{ link.text.trim() || 'Ver video' }}</a> }</nav></div>
    } @else if (block().type === 'icon-list') {
      <div class="icon-list" [class.breadcrumb]="isBreadcrumb()">@for (line of lines(); track $index) { @if (isBreadcrumb() && $index === 0) { <a href="/">{{ line }}</a> } @else if (!isBreadcrumb() && $index === lines().length - 1 && block().links?.[0]; as link) { <a [href]="link.href">{{ line }}</a> } @else { <span>{{ line }}</span> } }</div>
    } @else if (block().type === 'social-icons') {
      <nav class="widget-social" aria-label="Redes sociales">@for (link of block().links ?? []; track $index) { <a [href]="link.href" [attr.aria-label]="socialName($index)"><svg aria-hidden="true"><use [attr.href]="'/icons/social.svg#' + socialIcon($index)" /></svg></a> }</nav>
    } @else if (block().type === 'button') {
      <a class="site-cta" [href]="block().links?.[0]?.href || '#'">{{ block().text }} <span aria-hidden="true">→</span></a>
    } @else if (block().type === 'metform' && isContactForm()) {
      <app-contact-form />
    } @else if (block().type === 'jkit_icon_box' || block().type === 'icon-box') {
      <a class="specialty-card" [href]="block().links?.[0]?.href || '/contactanos/'"><strong [class.card-title]="block().type === 'jkit_icon_box'">{{ block().text?.split('\n')?.[0] }}</strong><small>{{ block().text?.split('\n')?.slice(1)?.join(' ') }}</small></a>
    } @else if (block().type === 'jkit_client_logo') {
      <div class="logo-strip">@for (image of (block().images ?? []).slice(0, 7); track image.src) { <img [src]="image.src" [alt]="image.alt" loading="lazy" /> }</div>
    } @else if (block().items?.length) {
      <app-site-accordion [items]="block().items!" />
    } @else if (block().iframe) {
      <iframe class="patient-frame" [src]="patientFrame.trust(block().iframe!)" title="Aplicación de pacientes" loading="lazy"></iframe>
    } @else {
      @if (block().text?.trim()) {
        @if (isHeading()) { @if (isPrimaryHeading()) { <h1 [class]="headingRole()">{{ block().text }}</h1> } @else { <h2 [class]="headingRole()">@if (accentParts(); as parts) { {{ parts[0] }}<strong>{{ parts[1] }}</strong> } @else { {{ block().text }} }</h2> } }
        @else if (block().links?.length && block().text!.trim().length < 110) { <app-site-cta [label]="block().text!.trim()" [href]="block().links![0].href" /> }
        @else { <p>{{ block().text }}</p> }
      }
      @for (image of (block().images ?? []).slice(0, 9); track image.src) { <img [src]="image.src" [alt]="image.alt" loading="lazy" /> }
      @if (!block().text?.trim()) { @for (link of block().links ?? []; track link.href) { <a [href]="link.href">{{ link.text.trim() }}</a> } }
    }
  `,
})
export class ContentBlock {
  readonly variant = input('')
  readonly patientFrame = inject(PatientFrameUrl)
  private readonly currentPath = inject(Router).url
  readonly block = input.required<Block>()
  readonly quickAccess = [
    { title: 'Citas', action: 'Saca una cita', href: '/contactanos/' },
    { title: 'Encuentra un doctor', action: 'Encuentra doctores', href: '/encuentra-a-un-medico/' },
    { title: 'Pacientes y visitantes', action: 'Más información', href: '/guia-al-paciente-y-visitante/' },
  ]
  tiles = (block: Block) => homeTiles([{}, {}, {}, block] as Block[])
  excellence = (block: Block) => homeExcellence([{}, {}, {}, {}, block] as Block[])
  isHeading() { return /heading|title/.test(this.block().type) }
  isPrimaryHeading() { return !!(this.block().text?.trim().startsWith('Especialidades Médicas') || this.block().text?.trim() === '¿Cómo podemos ayudarte?') }
  headingRole() {
    const text = this.block().text?.trim() ?? ''
    if (['Quiénes somos', 'Especialidades & servicios', 'Especilidades & servicios', 'Conoce al equipo', 'Pregunta general', 'Testimonio de nuestro paciente', '¿Por qué elegirnos?'].includes(text)) return 'eyebrow'
    if (['Tu salud es nuestra prioridad', '¿Cómo podemos ayudarte?'].includes(text)) return 'page-title'
    if (['Misión', 'Visión', 'Valores'].includes(text)) return 'value-title'
    if (['Información', 'Redes Sociales'].includes(text)) return 'sidebar-title'
    if (text === 'Contáctenos') return 'section-title'
    return 'section-title'
  }
  accentParts(): [string, string] | null {
    const text = this.block().text ?? ''
    for (const end of ['Compromiso con la Salud', 'Futuro Mejor']) {
      if (text.endsWith(end)) return [text.slice(0, -end.length), end]
    }
    return null
  }
  lines() { return this.block().text?.split('\n').filter(Boolean) ?? [] }
  isBreadcrumb() { return this.lines()[0] === 'Inicio' }
  socialName(index: number) { return ['Facebook', 'Instagram', 'TikTok', 'LinkedIn', 'X', 'YouTube'][index] ?? 'Red social' }
  socialIcon(index: number) { return ['facebook', 'instagram', 'tiktok', 'linkedin', 'x', 'youtube'][index] ?? 'facebook' }
  isContactForm() { return this.currentPath.startsWith('/contactanos') }
  safeHeight() { return /^\d+(?:\.\d+)?(?:px|em|vh)$/.test(this.block().minHeight ?? '') ? this.block().minHeight : null }
  safeSpacing(value?: string) { return /^\d+(?:\.\d+)?(?:px|em)$/.test(value ?? '') ? value : null }
}
