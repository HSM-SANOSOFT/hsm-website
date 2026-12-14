// @vitest-environment jsdom
import '@angular/compiler'
import { Component, Input } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { beforeAll, expect, it } from 'vitest'
import { Eyebrow } from '../../src/app/ui/eyebrow'
import { SectionHeading } from '../../src/app/ui/section-heading'
import { QuickAccessCard } from '../../src/app/ui/home/quick-access-card'
import { SpecialtyTile } from '../../src/app/ui/home/specialty-tile'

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
