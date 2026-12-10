import { test, expect } from '@playwright/test'

// The 375px header includes the 38px social band documented in docs/parity/deviations.md.
for (const [width, targetHeader, targetFooter] of [[375, 175, 1436], [768, 180, 452], [1440, 173, 586]]) {
  test(`shared shell tracks reference geometry at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const sizes = await page.evaluate(() => ({
      header: Math.round(document.querySelector('header')!.getBoundingClientRect().height),
      footer: Math.round(document.querySelector('footer')!.getBoundingClientRect().height),
      font: getComputedStyle(document.body).fontFamily,
    }))
    expect(Math.abs(sizes.header - targetHeader), 'header within 15px').toBeLessThanOrEqual(15)
    expect(Math.abs(sizes.footer - targetFooter), 'footer within 50px').toBeLessThanOrEqual(50)
    expect(sizes.font).toContain('Poppins')
  })
}
