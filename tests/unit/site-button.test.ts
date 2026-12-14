// @vitest-environment jsdom
import '@angular/compiler'
import { Component, Input } from '@angular/core'
import { TestBed } from '@angular/core/testing'
import { beforeAll, expect, it } from 'vitest'
import { SiteButton } from '../../src/app/ui/site-button'

@Component({ imports: [SiteButton], template: '<a appButton [variant]="variant" href="/contactanos/">Agenda</a>' })
class ButtonHost {
  @Input() variant: 'solid' | 'outline' | 'on-dark' | 'emergency' = 'solid'
}

beforeAll(async () => {
  const { BrowserTestingModule, platformBrowserTesting } = await import('@angular/platform-browser/testing')
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting())
})

it('site button maps each variant to a class', async () => {
  TestBed.configureTestingModule({ imports: [ButtonHost] })
  const fixture = TestBed.createComponent(ButtonHost)
  for (const variant of ['solid', 'outline', 'on-dark', 'emergency'] as const) {
    fixture.componentRef.setInput('variant', variant)
    fixture.detectChanges()
    await fixture.whenStable()
    expect(fixture.nativeElement.querySelector('a').classList.contains(`btn--${variant}`)).toBe(true)
  }
})
