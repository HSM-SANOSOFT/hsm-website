// @vitest-environment jsdom
import '@angular/compiler'
import { TestBed } from '@angular/core/testing'
import { beforeAll, expect, it } from 'vitest'
import { pages } from '../../src/app/infrastructure/adapters/content-manifest'
import { HomePage } from '../../src/app/ui/home/home-page'

beforeAll(async () => {
  const { BrowserTestingModule, platformBrowserTesting } = await import('@angular/platform-browser/testing')
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting())
})

it('renders seven direction F sections and one heading at level one', () => {
  const fixture = TestBed.createComponent(HomePage)
  fixture.componentRef.setInput('layout', pages.find(page => page.path === '/')!.layout!)
  fixture.detectChanges()
  const root: HTMLElement = fixture.nativeElement
  expect([...root.querySelectorAll(':scope > section')].map(section => section.classList[0])).toEqual(['home-f-hero', 'home-f-quick', 'home-f-specialties', 'home-f-centres', 'home-f-counters', 'home-f-stories', 'home-f-news'])
  expect(root.querySelectorAll('h1')).toHaveLength(1)
  expect(root.textContent).toContain('100K+')
  expect(root.textContent).toContain('70+')
  expect(root.textContent).toContain('90+')
})
