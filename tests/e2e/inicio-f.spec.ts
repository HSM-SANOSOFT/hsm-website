import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { publishedPaths } from '../../src/app/infrastructure/adapters/content-manifest'

test('desktop home orders the F sections, links to published routes, and overlaps quick access', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const sections = page.locator('main app-home-page > section')
  await expect(sections).toHaveCount(7)
  await expect(sections.locator('h1, h2')).toContainText(['Liderando la atención médica con tecnología de punta en Guayaquil', 'Accesos rápidos', 'Nuestros doctores se especializan en ti', 'Centros de excelencia', 'Nuestro hospital en cifras', 'Especialistas en resolver los casos médicos más desafiantes', 'Avances y noticias'])
  await expect(page.locator('.home-f-centres h3')).toContainText(['Cirugía Bariátrica', 'Cirugía Mínimamente Invasiva'])
  await expect(page.locator('main h1')).toHaveCount(1)
  await expect(sections.first()).toHaveCSS('background-color', 'rgb(8, 38, 80)')
  const emergency = page.locator('.home-f-quick a.qa-card--emergency')
  await expect(emergency).toHaveAttribute('href', 'tel:+59342404650')
  await expect(emergency).toHaveCSS('background-color', 'rgb(244, 51, 71)')
  await expect(emergency).toHaveCSS('color', 'rgb(255, 255, 255)')
  for (const text of await emergency.locator('strong, span').all()) {
    await expect(text).toHaveCSS('color', 'rgb(255, 255, 255)')
    expect(Number.parseFloat(await text.evaluate(node => getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(19)
    expect(Number.parseInt(await text.evaluate(node => getComputedStyle(node).fontWeight))).toBeGreaterThanOrEqual(700)
  }
  expect((await emergency.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  await emergency.focus()
  await expect(emergency).toHaveCSS('outline-style', 'solid')
  const hero = await sections.first().boundingBox()
  const card = await page.locator('.home-f-quick a').first().boundingBox()
  expect(card!.y).toBeLessThan(hero!.y + hero!.height)
  const hrefs = await page.locator('main a[href]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')))
  expect(hrefs.every(href => href?.startsWith('tel:') || publishedPaths.includes(href || ''))).toBe(true)
  expect(await page.locator('.home-f-quick a').evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(['/guia-al-paciente-y-visitante/resultados/', '/guia-al-paciente-y-visitante/autoadmision/', '/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/', 'tel:+59342404650'])
})

test('every Inicio image has a labelled placeholder instead of a legacy photo', async ({ page }) => {
  await page.goto('/')
  for (const selector of ['.hero-media', '.home-f-centres .feature-media', '.news-grid a']) {
    const containers = page.locator(selector)
    for (const container of await containers.all()) {
      await expect(container.locator('app-media-placeholder[role="img"]')).toHaveCount(1)
      await expect(container.locator('app-media-placeholder')).toHaveAttribute('aria-label', /.+/)
      await expect(container.locator('app-media-placeholder')).toHaveAttribute('kind', 'image')
      await expect(container.locator('img')).toHaveCount(0)
    }
  }
})

test('prerendered home contains final counter values before hydration', () => {
  const html = readFileSync('dist/hsm-website/browser/index.html', 'utf8')
  for (const value of ['100K+', '70+', '90+']) expect(html).toContain(value)
})

test('reduced motion leaves a final counter value immediately visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('.home-f-counters').scrollIntoViewIfNeeded()
  await expect(page.locator('.home-f-counters app-stat').first()).toContainText('70+')
})

test('phone grid and page height match the compact F direction', async ({ page, browser }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
  const tiles = await page.locator('.specialties-grid a').evaluateAll(nodes => nodes.map(node => Math.round(node.getBoundingClientRect().x)))
  expect(new Set(tiles).size).toBe(2)
  const cards = await page.locator('.home-f-quick a').evaluateAll(nodes => nodes.map(node => [Math.round(node.getBoundingClientRect().x), Math.round(node.getBoundingClientRect().y)]))
  expect(new Set(cards.map(card => card[0])).size).toBe(2)
  expect(new Set(cards.map(card => card[1])).size).toBe(2)
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  const referencePage = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await referencePage.goto(`file://${resolve('docs/design/direction-f/f-phone.html')}`)
  await referencePage.evaluate(() => document.fonts.ready)
  const referenceHeight = await referencePage.evaluate(() => document.documentElement.scrollHeight)
  await referencePage.close()
  const sections = await page.locator('main app-home-page > section').evaluateAll(nodes => nodes.map(node => [node.className, Math.round(node.getBoundingClientRect().height)]))
  const shell = await page.locator('header.site-header, footer.site-footer').evaluateAll(nodes => nodes.map(node => [node.className, Math.round(node.getBoundingClientRect().height)]))
  const newsPlaceholderHeights = await page.locator('.news-grid app-media-placeholder').evaluateAll(nodes => nodes.reduce((total, node) => total + node.getBoundingClientRect().height, 0))
  expect(height, JSON.stringify({ referenceHeight, sections, shell, newsPlaceholderHeights })).toBeLessThanOrEqual(referenceHeight * 1.1)
})

test('patient story CTA follows the media on a phone but stays beside it on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const media = page.locator('app-story-band .story-media')
  const cta = page.locator('app-story-band a')
  const phoneMedia = await media.boundingBox()
  const phoneCta = await cta.boundingBox()
  expect(phoneCta!.y).toBeGreaterThanOrEqual(phoneMedia!.y + phoneMedia!.height)
  await page.setViewportSize({ width: 1440, height: 900 })
  const desktopMedia = await media.boundingBox()
  const desktopCta = await cta.boundingBox()
  expect(desktopCta!.y).toBeLessThan(desktopMedia!.y + desktopMedia!.height)
})

for (const width of [390, 1440]) {
  test(`hero placeholder uses the dark-band surface and readable text at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const placeholder = page.locator('.hero-media app-media-placeholder')
    await expect(placeholder).toHaveCSS('background-color', 'rgb(13, 50, 107)')
    await expect(placeholder).toHaveCSS('color', 'rgb(255, 255, 255)')
  })

  test(`Inicio text links have 44 px hit areas at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const selector of ['.specialties-intro a', '.home-f-centres .feature-copy a', '.news-intro a']) {
      const links = page.locator(selector)
      const count = await links.count()
      expect(count, `${selector} should be present`).toBeGreaterThan(0)
      for (let index = 0; index < count; index++) {
        const link = links.nth(index)
        const box = await link.boundingBox()
        expect(box?.height, `${selector} #${index + 1} at ${width} px`).toBeGreaterThanOrEqual(44)
        expect(box?.width, `${selector} #${index + 1} at ${width} px`).toBeGreaterThanOrEqual(44)
      }
    }
  })
}

test('main uses only approved F colors and existing theme text colors', async ({ page }) => {
  await page.goto('/')
  const allowed = new Set(['rgba(0, 0, 0, 0)', 'rgb(0, 0, 0)', 'rgb(255, 255, 255)', 'rgb(19, 68, 140)', 'rgb(13, 50, 107)', 'rgb(8, 38, 80)', 'rgb(244, 51, 71)', 'rgb(248, 249, 248)', 'rgb(238, 243, 250)', 'rgb(221, 228, 234)', 'rgb(136, 138, 143)'])
  const colors = await page.locator('main *').evaluateAll(nodes => nodes.flatMap(node => { const css = getComputedStyle(node); return [css.color, css.backgroundColor, css.borderTopColor] }))
  expect(colors.filter(color => !allowed.has(color))).toEqual([])
})
