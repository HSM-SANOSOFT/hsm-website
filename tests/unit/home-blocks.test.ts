// @vitest-environment jsdom
import '@angular/compiler'
import { Component, Input } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { beforeAll, expect, it, vi } from 'vitest'
import { Eyebrow } from '../../src/app/ui/eyebrow'
import { SectionHeading } from '../../src/app/ui/section-heading'
import { QuickAccessCard } from '../../src/app/ui/home/quick-access-card'
import { SpecialtyTile } from '../../src/app/ui/home/specialty-tile'
import { FeatureBlock } from '../../src/app/ui/home/feature-block'
import { Stat } from '../../src/app/ui/home/stat'
import { StoryBand } from '../../src/app/ui/home/story-band'
import { NewsItem } from '../../src/app/ui/home/news-item'

@Component({ imports: [Eyebrow, SectionHeading, QuickAccessCard, SpecialtyTile], template: `<app-eyebrow tone="dark">Historias</app-eyebrow><app-section-heading eyebrow="Especialidades" heading="Nuestros doctores" [level]="level" /><a appQuickAccess title="Emergencia" caption="Llámanos" [emergency]="true" href="/contactanos/"></a><a appSpecialtyTile name="Cirugía" href="/servicios/"></a>` })
class BlocksHost { @Input() level: 2 | 3 = 2 }

beforeAll(async () => {
  const { BrowserTestingModule, platformBrowserTesting } = await import('@angular/platform-browser/testing')
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting())
})

it('renders projected eyebrow, section heading and both types of link cards', () => {
  const fixture = TestBed.createComponent(BlocksHost)
  fixture.detectChanges()
  const root: HTMLElement = fixture.nativeElement
  expect(root.querySelector('app-eyebrow')?.textContent).toContain('Historias')
  expect(root.querySelector('app-section-heading h2')?.textContent).toContain('Nuestros doctores')
  expect(root.querySelector('a[appQuickAccess]')?.classList.contains('qa-card--emergency')).toBe(true)
  expect(root.querySelector('a[appQuickAccess]')?.textContent).toContain('Llámanos')
  expect(root.querySelector('a[appSpecialtyTile]')?.textContent).toContain('Cirugía')
})

it('uses an h3 for a nested section heading', () => {
  const fixture = TestBed.createComponent(BlocksHost)
  fixture.componentRef.setInput('level', 3)
  fixture.detectChanges()
  expect(fixture.nativeElement.querySelector('app-section-heading h3')?.textContent).toContain('Nuestros doctores')
})

@Component({ imports: [Stat, FeatureBlock, NewsItem, StoryBand], template: `<app-stat [value]="70" suffix="+" label="Camas hospitalarias"/><app-feature-block eyebrow="Centro de excelencia" heading="Cirugía" text="Atención" href="/servicios/" linkLabel="Conoce el centro" [media]="{ src: null, alt: 'Imagen pendiente' }" [reverse]="true"/><a appNewsItem title="Noticias" date="27 de octubre de 2025" [media]="{ src: null, alt: 'Imagen de noticia pendiente' }" href="/noticia/"></a><app-story-band [stories]="{ heading: 'Historias', text: 'Texto', moreHref: '/noticia/', cards: [{title: 'Historia', image: ''}] }"/>` })
class FeaturesHost {}

it('renders stats with the final accessible value under reduced motion', () => {
  const fixture = TestBed.createComponent(FeaturesHost)
  fixture.detectChanges()
  const stat = fixture.nativeElement.querySelector('app-stat')
  expect(stat.getAttribute('aria-label')).toBe('70+ Camas hospitalarias')
  expect(stat.textContent).toContain('70+')
})

it('starts counting only after at least half the stat is visible', async () => {
  let notify!: IntersectionObserverCallback
  const disconnect = vi.fn()
  const scheduleFrame = vi.fn(() => 1)
  vi.stubGlobal('IntersectionObserver', class {
    constructor(callback: IntersectionObserverCallback) { notify = callback }
    observe() {}
    disconnect = disconnect
  })
  vi.stubGlobal('requestAnimationFrame', scheduleFrame)
  vi.stubGlobal('matchMedia', () => ({ matches: false }))

  try {
    const fixture = TestBed.createComponent(FeaturesHost)
    fixture.detectChanges()
    await fixture.whenStable()
    const stat: HTMLElement = fixture.nativeElement.querySelector('app-stat')
    const entry = (ratio: number): IntersectionObserverEntry => ({
      target: stat,
      isIntersecting: true,
      intersectionRatio: ratio,
      boundingClientRect: stat.getBoundingClientRect(),
      intersectionRect: stat.getBoundingClientRect(),
      rootBounds: null,
      time: 0,
    })
    scheduleFrame.mockClear()

    notify([entry(0.49)], {} as IntersectionObserver)
    expect(stat.querySelector('strong')?.textContent).toBe('70+')
    expect(scheduleFrame).not.toHaveBeenCalled()
    expect(disconnect).not.toHaveBeenCalled()

    notify([entry(0.5)], {} as IntersectionObserver)
    expect(scheduleFrame).toHaveBeenCalledOnce()
    expect(disconnect).toHaveBeenCalledOnce()
    fixture.destroy()
  } finally {
    vi.unstubAllGlobals()
  }
})

it('reverses feature media, labels a missing image and renders news', () => {
  const fixture = TestBed.createComponent(FeaturesHost)
  fixture.detectChanges()
  expect(fixture.nativeElement.querySelector('app-feature-block').classList.contains('feature--reverse')).toBe(true)
  expect(fixture.nativeElement.querySelector('app-feature-block [role="img"]').getAttribute('aria-label')).toBe('Imagen pendiente')
  expect(fixture.nativeElement.querySelector('a[appNewsItem]').textContent).toContain('27 de octubre de 2025')
  expect(fixture.nativeElement.querySelector('a[appNewsItem] app-media-placeholder').getAttribute('aria-label')).toBe('Imagen de noticia pendiente')
  expect(fixture.nativeElement.querySelector('app-story-band [role="img"]').getAttribute('aria-label')).toContain('Video')
})

@Component({ imports: [FeatureBlock], template: `<app-feature-block eyebrow="Centro de excelencia" heading="Cirugía Bariátrica" text="Un nuevo comienzo para una vida saludable" href="/servicios/cirugia-bariatrica/" linkLabel="Un nuevo comienzo para una vida saludable" [media]="{ src: null, alt: 'Cirugía bariátrica' }"/><app-feature-block eyebrow="Centro de excelencia" heading="Cirugía Mínimamente Invasiva" text="Conoce el centro" href="/servicios/" linkLabel="Conoce el centro" [media]="{ src: null, alt: 'Cirugía mínimamente invasiva' }"/>` })
class MatchingFeatureCopyHost {}

it('shows each centre link phrase once when its description is identical', () => {
  const fixture = TestBed.createComponent(MatchingFeatureCopyHost)
  fixture.detectChanges()
  const blocks: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('app-feature-block'))
  expect(blocks[0].textContent?.match(/Un nuevo comienzo para una vida saludable/g)).toHaveLength(1)
  expect(blocks[1].textContent?.match(/Conoce el centro/g)).toHaveLength(1)
  expect(blocks[0].querySelector('a')?.getAttribute('href')).toBe('/servicios/cirugia-bariatrica/')
  expect(blocks[1].querySelector('a')?.getAttribute('href')).toBe('/servicios/')
})

it('keeps a distinct feature description above its link', () => {
  const fixture = TestBed.createComponent(FeaturesHost)
  fixture.detectChanges()
  const block: HTMLElement = fixture.nativeElement.querySelector('app-feature-block')
  expect(block.querySelector('p')?.textContent).toBe('Atención')
  expect(block.querySelector('a')?.textContent).toContain('Conoce el centro')
})

@Component({ imports: [Stat], template: '<app-stat label="ISO · AIMIS Latin America" caption="Calidad certificada" />' })
class CertificationHost {}

it('shows the certification label prominently when no number is present', () => {
  const fixture = TestBed.createComponent(CertificationHost)
  fixture.detectChanges()
  expect(fixture.nativeElement.querySelector('app-stat strong')?.textContent).toContain('ISO · AIMIS Latin America')
})
