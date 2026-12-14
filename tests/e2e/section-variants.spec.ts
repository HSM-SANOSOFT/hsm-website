import { test, expect } from '@playwright/test'

for (const [path, expectedSections, heights] of [
  ['/', 10, [448, 206, 175, 748]],
  ['/servicios/', 3, [488, 606, 2126]],
  ['/guia-al-paciente-y-visitante/', 4, [542, 823, 584, 502]],
] as const) {
  test(`composes measured sections at ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(path)
    const sections = page.locator('.page-layout > app-content-block')
    await expect(sections).toHaveCount(expectedSections)
    for (let index = 0; index < heights.length; index++) {
      const box = await sections.nth(index).boundingBox()
      expect(Math.abs((box?.height ?? 0) - heights[index]), `${path} section ${index}`).toBeLessThan(100)
    }
  })
}

test('services sections begin where the reference begins at 1440', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/servicios/')
  const sections = await page.locator('.page-services > app-content-block').evaluateAll(nodes => nodes.map(n => Math.round(n.getBoundingClientRect().y + scrollY)))
  const shellHeight = await page.locator('header.site-header').evaluate(header => header.getBoundingClientRect().height)
  for (const [index, y] of [173, 661, 1267].entries()) expect(Math.abs(sections[index] - y - (shellHeight - 173)), `services section ${index}`).toBeLessThan(20)
})
