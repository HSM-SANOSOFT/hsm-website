import { test, expect } from '@playwright/test'

test('contact form sits beside information, not after the map', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/contactanos/')
  const form = (await page.locator('.contact-form').boundingBox())!
  const info = (await page.getByRole('heading', { name: 'Información' }).first().boundingBox())!
  expect(Math.abs(form.y - info.y)).toBeLessThan(250)
  expect(form.x).toBeLessThan(info.x)
  await expect(page.locator('.contact-form button')).toBeDisabled()
})
