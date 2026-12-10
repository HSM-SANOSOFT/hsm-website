import { test, expect } from '@playwright/test'

test('desktop header contains readable logo, promo nav and Ingreso action', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const logo = page.locator('.header-main img')
  await expect(logo).toBeVisible()
  const dimensions = await logo.evaluate(img => ({ rendered: img.getBoundingClientRect().height, natural: (img as HTMLImageElement).naturalHeight }))
  expect(dimensions.natural).toBeGreaterThan(0)
  expect(dimensions.rendered).toBeGreaterThan(60)
  await expect(page.locator('header a', { hasText: 'Promociones' })).toBeVisible()
  await expect(page.locator('header a', { hasText: 'Ingreso' })).toBeVisible()
})

test('mobile header exposes a working navigation menu', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  await expect(page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Servicios' })).toBeVisible()
})
