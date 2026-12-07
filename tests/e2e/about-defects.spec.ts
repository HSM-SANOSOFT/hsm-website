import { test, expect } from '@playwright/test'

test('about building opens as an image-backed full-width banner, not an inline photo', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/nosotros/')
  const hero = page.locator('.page-layout > app-content-block').first().locator('.about-banner')
  await expect(hero).toContainText('Tu salud es nuestra prioridad')
  expect((await hero.boundingBox())?.width).toBeGreaterThan(1300)
  expect((await hero.boundingBox())?.height).toBeGreaterThan(750)
})
