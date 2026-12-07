import { test, expect } from '@playwright/test'

test('patient guide has four resource cards and two illustrated visiting-hour panels', async ({ page }) => {
  await page.goto('/guia-al-paciente-y-visitante/')
  const resources = page.locator('.page-guide > app-content-block').nth(3)
  await expect(resources.locator('.guide-resource')).toHaveCount(4)
  const visits = page.locator('.page-guide > app-content-block').nth(2)
  await expect(visits.locator('.visiting-card')).toHaveCount(2)
})
