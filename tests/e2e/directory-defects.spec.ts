import { test, expect } from '@playwright/test'

test('directory starts with source 12 doctors and offers pagination', async ({ page }) => {
  await page.goto('/encuentra-a-un-medico/')
  const cards = page.locator('.directory .doctor-card')
  await expect(cards).toHaveCount(12)
  await expect(cards.first().locator('img')).toHaveAttribute('alt', 'AUCANCELA GINA')
  await expect(page.getByText('Showing 1–12 of 32 results')).toBeVisible()
  await page.getByRole('button', { name: 'Siguiente página' }).click()
  await expect(cards.first().locator('img')).not.toHaveAttribute('alt', 'AUCANCELA GINA')
})
