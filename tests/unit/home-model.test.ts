// @vitest-environment jsdom
import '@angular/compiler'
import { Component } from '@angular/core'
import { readFileSync, existsSync } from 'node:fs'
import { TestBed } from '@angular/core/testing'
import { beforeAll, expect, it } from 'vitest'
import { pages, publishedPaths } from '../../src/app/infrastructure/adapters/content-manifest'
import { homeModel } from '../../src/app/ui/home/home-model'
import { HOME_FACTS } from '../../src/app/domain/home-facts'
import { HOME_MEDIA } from '../../src/app/ui/home/home-media'
import { MediaPlaceholder } from '../../src/app/ui/media-placeholder'

const layout = pages.find(page => page.path === '/')!.layout!

@Component({ imports: [MediaPlaceholder], template: '<app-media-placeholder kind="video" label="Testimonio sin video" />' })
class PlaceholderHost {}

beforeAll(async () => {
  const { BrowserTestingModule, platformBrowserTesting } = await import('@angular/platform-browser/testing')
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting())
})

it('maps eight specialties in manifest order to published paths', () => {
  const specialties = homeModel(layout).specialties
  expect(specialties.map(item => item.name)).toEqual(['Cirugía', 'Cirugía Bariatrica', 'Maternidad', 'Radiología', 'Neurocirugía', 'Gastroenterología', 'Urología', 'Ortopedia'])
  expect(specialties.map(item => item.href)).toEqual(['/contactanos/', '/servicios/cirugia-bariatrica/', ...Array(6).fill('/contactanos/')])
})

it('maps three latest news articles with Spanish dates and published links', () => {
  const news = homeModel(layout).news
  expect(news).toHaveLength(3)
  expect(news[0].date).toBe('27 de octubre de 2025')
  expect(news[0].title).toMatch(/^Una fractura vertebral/)
  expect(news.every(item => item.href.startsWith('/') && publishedPaths.includes(item.href))).toBe(true)
})

it('takes the two lead story cards from the story block', () => {
  const cards = homeModel(layout).stories.cards
  expect(cards[0].title).toBe('Desafiando lo Imposible')
  expect(cards).toHaveLength(2)
})

it('keeps facts in the pure domain and media locally available', () => {
  expect(readFileSync('src/app/domain/home-facts.ts', 'utf8')).not.toContain('@angular')
  expect(HOME_FACTS.beds.value).toBe(70)
  for (const media of Object.values(HOME_MEDIA)) if (media.src) expect(existsSync(`public${media.src}`)).toBe(true)
})

it('keeps all Inicio images and video as labelled swappable placeholders', () => {
  expect(Object.keys(HOME_MEDIA)).toEqual(['hero', 'bariatric', 'minimallyInvasive', 'storyVideo', 'news1', 'news2', 'news3'])
  for (const media of Object.values(HOME_MEDIA)) {
    expect(media.src).toBeNull()
    expect(media.alt.length).toBeGreaterThan(0)
  }
})

it('renders a labelled video placeholder', () => {
  TestBed.configureTestingModule({ imports: [PlaceholderHost] })
  const fixture = TestBed.createComponent(PlaceholderHost)
  fixture.detectChanges()
  expect(fixture.nativeElement.querySelector('[role="img"]').getAttribute('aria-label')).toBe('Testimonio sin video')
})
