import { test, expect } from '@playwright/test'

test('profile has one location panel and illustrated related doctor cards', async ({ page }) => {
  await page.goto('/encuentra-a-un-medico/medicos/cardiologia/dr-hidalgo-alex/')
  await expect(page.getByRole('heading', { name: 'Ubicacion de práctica' })).toHaveCount(1)
  await expect(page.locator('.practice-card')).toHaveCount(1)
  const related = page.locator('.related-doctors')
  await expect(related.locator('img')).toHaveCount(2)
  await expect(related.getByText('DRA. CARRASCO TANIA')).toBeVisible()
  await expect(page.locator('.assistance-cards article')).toHaveCount(3)
})
