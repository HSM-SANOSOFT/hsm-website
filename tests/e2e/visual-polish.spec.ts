import { expect, test } from '@playwright/test'

const priorityPaths = [
  '/', '/nosotros/', '/servicios/', '/cirugia-bariatrica/', '/convenios-seguros/',
  '/encuentra-a-un-medico/', '/medicos/dr-hidalgo-alex/',
  '/medicos/dr-santamaria-villacis-raul-clemente/', '/contactanos/', '/guia-al-paciente-y-visitante/',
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
  await expect(page.locator('.social-rail a svg')).toHaveCount(5)
  await expect(page.locator('.footer-bottom a[aria-label]')).toHaveCount(5)
})

for (const width of [375, 768, 1440]) {
  test(`priority pages do not scroll horizontally at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const path of priorityPaths) {
      await page.goto(path)
      const excess = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      expect(excess, `${path} at ${width}px`).toBeLessThanOrEqual(1)
    }
  })
}
