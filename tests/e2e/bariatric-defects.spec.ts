import { test, expect } from '@playwright/test'

test('bariatric page renders video-gallery controls and BMI beside article', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/servicios/cirugia-bariatrica/')
  await expect(page.locator('.video-gallery')).toHaveCount(1)
  await expect(page.locator('.video-gallery a')).toHaveCount(3)
  const bmi = page.locator('app-bmi-calculator')
  await expect(bmi).toBeVisible()
  const symptoms = page.getByRole('heading', { name: 'Síntomas' }).first()
  expect((await bmi.boundingBox())!.y).toBeLessThan((await symptoms.boundingBox())!.y + 600)
})
