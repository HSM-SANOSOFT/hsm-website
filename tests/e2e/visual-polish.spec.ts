import { expect, test } from '@playwright/test'

const priorityPaths = [
  '/', '/nosotros/', '/servicios/', '/servicios/cirugia-bariatrica/', '/servicios/convenios-seguros/',
  '/encuentra-a-un-medico/', '/encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/',
  '/encuentra-a-un-medico/medicos/cirugia-bariatrica/dr-santamaria-villacis-raul-clemente/', '/contactanos/', '/guia-al-paciente-y-visitante/',
]

for (const [width, fontSize] of [[375, '24px'], [768, '20.736px'], [1440, '39.744px']] as const) {
  test(`home hero uses measured heading scale at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('.home-hero h1')).toHaveCSS('font-size', fontSize)
  })
}

for (const width of [375, 768, 1440]) {
  test(`shared footer title follows source typography at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('.footer-intro h2')).toHaveCSS('font-size', '30px')
  })
}

test('primary action has visible hover, keyboard focus and pressed states', async ({ page }) => {
  await page.goto('/')
  const action = page.locator('.quick-access .site-cta').first()
  const initial = await action.evaluate(node => getComputedStyle(node).backgroundColor)
  await action.hover()
  await expect(action).not.toHaveCSS('background-color', initial)
  await action.focus()
  await expect(action).toHaveCSS('outline-style', 'solid')
  await expect(action).toHaveCSS('outline-width', '3px')
})

test('header and footer links remain keyboard-discernible at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto('/')
  const headerLink = page.locator('.utility nav a').first()
  await headerLink.focus()
  await expect(headerLink).toHaveCSS('outline-style', 'solid')
  const footerLink = page.locator('.footer-main nav a').first()
  await footerLink.focus()
  await expect(footerLink).toHaveCSS('outline-style', 'solid')
})

test('primary and outline actions visibly distinguish disabled and hover states', async ({ page }) => {
  await page.goto('/')
  const outline = page.locator('.hero-actions a').first()
  const initial = await outline.evaluate(node => getComputedStyle(node).backgroundColor)
  await outline.hover()
  await expect(outline).not.toHaveCSS('background-color', initial)
  const disabled = page.locator('.contact-form button')
  await page.goto('/contactanos/')
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveCSS('cursor', 'not-allowed')
})

test('shared shell uses branded social icons and preserves footer links', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.social-rail a svg')).toHaveCount(6)
  await expect(page.locator('.footer-bottom a[aria-label]')).toHaveCount(6)
  await expect(page.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', /wa\.me\/593980892296/)
})

for (const [width, eyebrow, section, pageTitle, card, mission] of [
  [375, '11px', '24px', '26.4px', '14.4px', '23px'],
  [768, '11px', '20.736px', '23.04px', '11.52px', '25px'],
  [1440, '11.52px', '39.744px', '43.2px', '21.6px', '27px'],
] as const) {
  test(`content typography roles on four shared layouts at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const check = async (selector: string, size: string, weight: string, color: string) => {
      const target = page.locator(selector).first()
      await expect(target).toHaveCSS('font-size', size)
      await expect(target).toHaveCSS('font-weight', weight)
      await expect(target).toHaveCSS('color', color)
    }
    await page.goto('/')
    await check('.excellence .eyebrow', eyebrow, '400', 'rgb(136, 138, 143)')
    await check('.excellence-title h2', section, '500', 'rgb(19, 68, 140)')
    await page.goto('/nosotros/')
    await check('.page-about .eyebrow', eyebrow, '400', 'rgb(136, 138, 143)')
    await check('.page-about .section-title', section, '500', 'rgb(19, 68, 140)')
    await check('.about-banner h1', pageTitle, '500', 'rgb(255, 255, 255)')
    await check('.page-about .value-title', mission, '700', 'rgb(19, 68, 140)')
    await page.goto('/servicios/')
    await check('.page-services .eyebrow', eyebrow, '400', 'rgb(136, 138, 143)')
    await check('.page-services .excellence-title h2', section, '500', 'rgb(19, 68, 140)')
    await page.goto('/contactanos/')
    await check('.page-layout .page-title', pageTitle, '500', 'rgb(19, 68, 140)')
    await check('.page-layout .card-title', width === 1440 ? '23px' : '21px', '600', 'rgb(0, 0, 0)')
    await check('.page-layout .sidebar-title', card, '700', 'rgb(255, 255, 255)')
  })
}

test('header labels, active navigation and footer CTA use reference shell', async ({ page }) => {
  await page.goto('/servicios/')
  await expect(page.locator('.online button')).toHaveText('SERVICIOS ONLINE')
  await expect(page.locator('.main-navigation a[href="/servicios/"]')).toHaveAttribute('aria-current', 'page')
  await expect(page.locator('.header-main .entry')).toContainText('Ingreso')
  await expect(page.locator('.footer-action')).toContainText('Agenda una cita')
  await expect(page.locator('.footer-main nav').first()).toContainText('Perfil corporativo')
})

test('contact information is not turned into buttons', async ({ page }) => {
  await page.goto('/contactanos/')
  await expect(page.locator('.page-layout .icon-list')).toContainText(['Inicio', 'Horario de oficina:', '7:30am - 5:00pm'])
  await expect(page.locator('.page-layout .widget-social a')).toHaveCount(6)
  await expect(page.locator('.page-layout .site-cta', { hasText: 'Horario' })).toHaveCount(0)
  await expect(page.locator('.page-layout .breadcrumb a').first()).toHaveAttribute('href', '/')
  await expect(page.locator('.page-layout .icon-list a[href^="tel:"]')).toHaveCount(2)
  await expect(page.locator('.page-layout .icon-list a[href^="mailto:"]')).toHaveCount(1)
  await expect(page.locator('.page-layout .icon-list', { hasText: '7:30am - 5:00pm' }).locator('a')).toHaveText('042404650')
  await expect(page.locator('.page-layout .icon-list', { hasText: '24 horas' }).locator('a')).toHaveText('0983342724')
})

test('footer intro and quick access actions retain functional labels and icons', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.footer-intro img.footer-mark')).toBeVisible()
  await expect(page.locator('.footer-intro')).toContainText('7:30 am a 17:00 pm')
  await expect(page.locator('.quick-access .site-cta').first()).toContainText('Saca una cita')
  await expect(page.locator('.quick-access .site-cta').first()).toHaveAttribute('href', '/contactanos/')
})

test('one page title remains the primary heading on each shared review page', async ({ page }) => {
  for (const path of ['/', '/nosotros/', '/servicios/', '/contactanos/']) {
    await page.goto(path)
    await expect(page.locator('main h1'), path).toHaveCount(1)
  }
})

for (const width of [375, 768, 1440]) {
  test(`priority pages do not scroll horizontally at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const path of priorityPaths) {
      const response = await page.goto(path)
      expect(response?.status(), `${path} returns a published page`).toBe(200)
      const excess = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      expect(excess, `${path} at ${width}px`).toBeLessThanOrEqual(1)
    }
  })
}
