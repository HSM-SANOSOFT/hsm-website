import { test, expect } from '@playwright/test'

test('home specialty icons use real media rather than empty placeholders', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('.page-home > app-content-block').nth(4).locator('.specialty-card')
  await expect(cards).toHaveCount(8)
  await expect(cards.first().locator('img')).toHaveCount(1)
  await expect(cards.last().locator('img')).toHaveCount(1)
})
