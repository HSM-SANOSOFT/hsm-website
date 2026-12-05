import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

const inventory = [readFileSync('docs/inventory/pages.md', 'utf8'), readFileSync('docs/inventory/doctors.md', 'utf8')].join('\n')
const routes = [...new Set([...inventory.matchAll(/https:\/\/hospitalsantamaria\.com\.ec(\/[^\s|)]*)/g)].map(match => match[1]))].filter(path => !path.includes('{'))

test('serves all 82 source URLs with the original canonical URL', async ({ request }) => {
  expect(routes).toHaveLength(82)
  for (const path of routes) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    expect(await response.text(), path).toContain(`https://hospitalsantamaria.com.ec${path}`)
  }
})

test('rejects unknown paths with 404', async ({ request }) => {
  expect((await request.get('/definitely-not-a-published-page/')).status()).toBe(404)
})

test('lists the source doctor portraits and local specialty options', async ({ page }) => {
  await page.goto('/encuentra-a-un-medico/')
  await expect(page.getByRole('heading', { name: /encuentra un especialista/i })).toBeVisible()
  const portraits = page.locator('.elementor-3524 .products.columns-4 > li img').first()
  await expect(portraits).toHaveAttribute('alt', 'AUCANCELA GINA')
  await expect(page.getByRole('combobox', { name: 'Especialidad médica' }).locator('option', { hasText: 'cardiologia' })).toHaveCount(1)
})

test('doctor archive keeps the original shopengine grid and twelve first-page portraits', async ({ page }) => {
  await page.goto('/encuentra-a-un-medico/')
  const cards = page.locator('.elementor-3524 .products.columns-4 > li')
  await expect(cards).toHaveCount(12)
  await expect(cards.first().locator('img').first()).toHaveAttribute('alt', 'AUCANCELA GINA')
  await expect(page.getByRole('searchbox', { name: 'Buscar médicos' })).toBeVisible()
  await page.getByRole('searchbox', { name: 'Buscar médicos' }).fill('HIDALGO')
  await expect(page.locator('.elementor-3524 .legacy-doctor-search .search-results > li')).toHaveCount(1)
  await expect(page.locator('.elementor-3524 .legacy-doctor-search .search-results > li')).toContainText('DR. HIDALGO ALEX')
})

test('doctor archive stacks full-width profile cards on phone and tablet', async ({ page }) => {
  for (const width of [375, 768]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/encuentra-a-un-medico/')
    const metrics = await page.locator('.elementor-3524 .products.columns-4').evaluate(node => ({ grid: node.getBoundingClientRect().width, first: node.querySelector('li')!.getBoundingClientRect().width }))
    expect(metrics.first / metrics.grid, `${width}px`).toBeGreaterThan(0.95)
  }
})

test('fixes the five documented source overflow cases', async ({ page }) => {
  for (const [path, width] of [['/lopd-2/', 375], ['/encuentra-a-un-medico/', 768], ['/noticia/', 1440], ['/nosotros/investigacion-y-docencia/', 375], ['/', 768]] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(path)
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(documentWidth, `${path} at ${width}px`).toBeLessThanOrEqual(width)
  }
})

test('home associates source headings with their own image panels and action links', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('main .elementor-182 [data-id="4cbeccce"]')
  await expect(section).toHaveCSS('background-image', /20260703_110547\.jpg/)
  await expect(section).toContainText('Consulta Externa')
  await expect(section.locator('a[href="/contactanos/"]').first()).toHaveAttribute('href', '/contactanos/')
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.reload()
  const dimensions = await page.locator('main .elementor-182 > .e-con').evaluateAll(sections => ({ logoBand: Math.round(sections[1]!.getBoundingClientRect().height), services: Math.round(sections[4]!.getBoundingClientRect().height), news: Math.round(sections[8]!.getBoundingClientRect().height) }))
  expect(dimensions.logoBand).toBeLessThan(360)
  expect(dimensions.services).toBeLessThan(710)
  expect(dimensions.news).toBeLessThan(650)
})

test('home uses the saved Elementor node tree with locally hosted CSS and media', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('main .elementor.elementor-182')).toHaveCount(1)
  await expect(page.locator('main .elementor-element-2ba6480b')).toHaveCount(1)
  await expect(page.locator('link[href="/legacy-css/wp-content/uploads/elementor/css/post-182.css"]')).toHaveCount(1)
  const remoteResources = await page.locator('main img').evaluateAll(images => images.filter(image => image.getAttribute('src')?.includes('i0.wp.com')).length)
  expect(remoteResources).toBe(0)
})

test('home carousel band maintains source height and positions following sections', async ({ page }) => {
  for (const [width, bandHeight] of [[375, 149], [768, 204], [1440, 206]]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const band = page.locator('main .elementor-182 > .e-con[data-id="48f9f088"]')
    expect(Math.abs(Math.round((await band.boundingBox())!.height) - bandHeight), `${width}px`).toBeLessThanOrEqual(1)
  }
})

test('shared header has the source online-services bar and footer navigation columns', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.legacy-site-header a', { hasText: 'Autoadmision' })).toHaveAttribute('href', '/guia-al-paciente-y-visitante/autoadmision/')
  await expect(page.locator('.legacy-site-header a', { hasText: 'Resultados' })).toHaveAttribute('href', '/guia-al-paciente-y-visitante/resultados/')
  await expect(page.locator('.legacy-site-footer').getByRole('heading', { name: 'Atención al Paciente' })).toBeVisible()
  await expect(page.locator('.legacy-site-footer').getByRole('heading', { name: 'Políticas' })).toBeVisible()
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.reload()
  const metrics = await page.evaluate(() => ({ header: Math.round(document.querySelector('.legacy-site-header')!.getBoundingClientRect().height), logoX: Math.round(document.querySelector('.legacy-site-header img[src*="2.-Logo-HSM"]')!.getBoundingClientRect().x), logoWidth: Math.round(document.querySelector('.legacy-site-header img[src*="2.-Logo-HSM"]')!.getBoundingClientRect().width) }))
  expect(metrics.header).toBeGreaterThan(145)
  expect(metrics.logoX).toBeLessThan(35)
  expect(metrics.logoWidth).toBeGreaterThan(220)
  const footer = await page.evaluate(() => ({ band: document.querySelector('.legacy-site-footer > .elementor > .e-con')?.getBoundingClientRect().height ?? 0, columns: document.querySelectorAll('.legacy-site-footer > .elementor > .e-con')[1]?.getBoundingClientRect().height ?? 0 }))
  expect(footer.band).toBeGreaterThan(120)
  expect(footer.columns).toBeLessThan(390)
})

test('service directory preserves the A–Z grouping and bariatric page FAQ', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/servicios/')
  await expect(page.getByRole('heading', { name: 'Anestesiología' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Traumatología' }).first()).toBeVisible()
  const serviceSections = await page.locator('main .elementor > .e-con').evaluateAll(items => items.map(item => Math.round(item.getBoundingClientRect().height)))
  expect(serviceSections[1]).toBeLessThan(720)
  expect(serviceSections[2]).toBeGreaterThan(1900)
  await page.goto('/servicios/cirugia-bariatrica/')
  await expect(page.locator('.jkit-accordion .card-wrapper')).toHaveCount(18)
})

test('doctor profile associates portrait with the detailed specialty and practice location', async ({ page }) => {
  await page.goto('/encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/')
  await expect(page.getByRole('heading', { name: 'DR. HIDALGO ALEX' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'DR. HIDALGO ALEX' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Ubicacion de práctica' })).toBeVisible()
  await expect(page.locator('.elementor-3485 .related.products > ul > li')).toHaveCount(2)
  await expect(page.locator('.elementor-3485 .related.products img').first()).toHaveAttribute('alt', 'DRA. CARRASCO TANIA')
})

test('doctor directory filters by specialty, including profiles in two categories', async ({ page }) => {
  await page.goto('/encuentra-a-un-medico/')
  const specialty = page.getByRole('combobox', { name: 'Especialidad médica' })
  await page.waitForLoadState('networkidle')
  await specialty.selectOption('cardiologia')
  await expect(page.locator('.legacy-doctor-search .search-results > li')).toHaveCount(3)
  await specialty.selectOption('cirugia-general')
  await expect(page.locator('.legacy-doctor-search .search-results > li')).toHaveCount(3)
})

test('patient application frames retain the exact source destinations', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  const destinations = [
    ['/guia-al-paciente-y-visitante/autoadmision/', 'https://hospitalsm.org/sanosoft/has/adm%20admision/autoadmision//'],
    ['/guia-al-paciente-y-visitante/resultados/', 'https://hospitalsm.org/sanosoft/his/LABORATORIO/Resultados_Examenes/#no-back-button'],
    ['/guia-al-paciente-y-visitante/subida-de-informes-de-examenes-e-imagenes-externos/', 'https://hospitalsm.org/sanosoft/HAS/ADM%20ADMISION/Formatos_externos/']
  ]
  for (const [path, src] of destinations) {
    await page.goto(path)
    await expect(page.locator('main iframe')).toHaveAttribute('src', src)
    await expect(page.locator('main iframe')).toHaveCount(1)
    if (path.includes('autoadmision')) {
      const rect = await page.locator('main iframe').boundingBox()
      expect(rect?.height).toBeGreaterThanOrEqual(890)
      expect(rect?.width).toBeGreaterThan(1300)
    }
  }
})

test('news article places its original images within the body section', async ({ page }) => {
  await page.goto('/una-fractura-vertebral-que-pudo-dejarlo-inmovil-la-cirugia-que-le-devolvio-la-estabilidad/')
  const article = page.locator('main .elementor')
  await expect(article).toContainText('El equipo médico del Hospital Santamaria')
  await expect(article.locator('img')).not.toHaveCount(0)
})

test('promotions render their complete source text alongside each promotional image', async ({ page }) => {
  await page.goto('/promociones/')
  const first = page.locator('.bdt-ep-image-accordion-item', { has: page.locator('img[src*="BARIATRICA-AGOSTO-2026"]') })
  await expect(first).toContainText('a cirugía bariátrica puede ser el inicio de una nueva etapa')
  await expect(first).toContainText('Manga gástrica desde $3.890')
  await expect(first.locator('img')).toHaveAttribute('src', /BARIATRICA-AGOSTO-2026/)
})

test('about-page FAQ answers stay collapsed until clicked', async ({ page }) => {
  await page.goto('/nosotros/')
  const faq = page.locator('.elementor-298 .jkit-accordion')
  await expect(faq.locator('.card-expand').first()).toBeHidden()
  await expect(faq.locator('.card-header-button .normal-icon .jki-plus-light').first()).toBeVisible()
  await faq.locator('.card-header-button').first().click()
  await expect(faq.locator('.card-expand').first()).toBeVisible()
  await expect(faq.locator('.card-header-button .active-icon .jki-minus-light').first()).toBeVisible()
})

test('about-page alliance logo band keeps its captured responsive height', async ({ page }) => {
  for (const [width, height] of [[375, 197], [768, 244], [1440, 272]]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/nosotros/')
    const band = await page.locator('.elementor-298 > .e-con[data-id="4e8c0f77"]').boundingBox()
    expect(Math.abs(Math.round(band!.height) - height), `${width}px`).toBeLessThanOrEqual(1)
  }
})

test('bariatric FAQ questions wrap within their mobile accordion', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto('/servicios/cirugia-bariatrica/')
  const faq = page.locator('.elementor-649 .jkit-accordion')
  await expect(faq.locator('.card-wrapper')).toHaveCount(18)
  const widths = await faq.evaluate(element => ({ row: element.querySelector('.card-header-button')!.getBoundingClientRect().width, accordion: element.getBoundingClientRect().width }))
  expect(widths.row).toBeLessThanOrEqual(widths.accordion)
  await faq.locator('.card-header-button').first().click()
  await expect(faq.locator('.card-expand').first()).toBeVisible()
})
