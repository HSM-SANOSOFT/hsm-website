import { test, expect } from '@playwright/test'

for (const width of [375, 768, 1440]) {
  test(`shared shell uses approved surfaces at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('header.site-header')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    await expect(page.locator('footer.site-footer')).toHaveCSS('background-color', 'rgb(8, 38, 80)')
    await expect(page.locator('body')).toHaveCSS('font-family', /Poppins/)
  })
}
