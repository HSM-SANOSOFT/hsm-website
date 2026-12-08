import { test, expect } from '@playwright/test'

test('shared header has a fixed vertical social rail with six destinations', async ({ page }) => {
  await page.goto('/')
  const rail = page.locator('.social-rail')
  await expect(rail.locator('a')).toHaveCount(6)
  const box = (await rail.boundingBox())!
  expect(box.x).toBeGreaterThan(1100)
  expect(box.height).toBeGreaterThan(220)
})
