import { test, expect } from '@playwright/test'

test('insurance partner grid displays all 21 logos as bounded cells', async ({ page }) => {
  await page.goto('/servicios/convenios-seguros/')
  const images = page.locator('.partner-grid img')
  await expect(images).toHaveCount(21)
  const maxWidth = await images.evaluateAll(nodes => Math.max(...nodes.map(n => n.getBoundingClientRect().width)))
  expect(maxWidth).toBeLessThan(270)
})

test('services page displays eight specialty cards instead of plain text', async ({ page }) => {
  await page.goto('/servicios/')
  const cards = page.locator('.page-services > app-content-block').nth(1).locator('.specialty-card')
  await expect(cards).toHaveCount(8)
  const bounds = await cards.evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().toJSON()))
  expect(new Set(bounds.map(box => Math.round(box.y))).size).toBe(2)
  expect(new Set(bounds.map(box => Math.round(box.x))).size).toBe(4)
})

test('about page displays doctor cards in a bounded grid', async ({ page }) => {
  await page.goto('/nosotros/')
  const gallery = page.locator('.doctor-carousel')
  await expect(gallery.locator('img')).toHaveCount(12)
  expect((await gallery.boundingBox())?.height).toBeLessThan(700)
  await expect(gallery.locator('img').first()).toHaveAttribute('alt', 'DR. ESPINOZA ALFONSO')
  await expect(gallery.locator('img').first()).toHaveAttribute('src', /7-espi/)
})

test('services A–Z directory has fourteen bordered letter groups', async ({ page }) => {
  await page.goto('/servicios/')
  const groups = page.locator('.service-letters .letter-card')
  await expect(groups).toHaveCount(14)
  await expect(groups.first().getByRole('heading', { name: 'A' })).toBeVisible()
  await expect(groups.first().getByRole('link', { name: 'Anestesiología' })).toBeVisible()
})
