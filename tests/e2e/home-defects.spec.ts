import { test, expect } from '@playwright/test'

test('home renders one hero H1 and three quick access buttons', async ({ page }) => {
  await page.goto('/')
  const hero = page.locator('.page-home > app-content-block').first()
  await expect(hero.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText('Liderando la Atención Médica con Tecnología de Punta en Guayaquil')
  await expect(hero.getByText('Centro de Excelencia en Cirugía Bariátrica')).toBeVisible()
  const quick = page.locator('.page-home > app-content-block').nth(2)
  await expect(quick.locator('a.site-cta')).toHaveCount(3)
})

test('home service tiles and excellence icons render without overlap', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const tiles = page.locator('.page-home > app-content-block').nth(3).locator('.service-tile')
  await expect(tiles).toHaveCount(4)
  await expect(tiles.nth(1)).toContainText('Emergencia')
  await expect(tiles.nth(2)).toContainText('Hospitalización')
  for (let i = 0; i < 4; i++) {
    const a = (await tiles.nth(i).boundingBox())!
    for (let j = i + 1; j < 4; j++) {
      const b = (await tiles.nth(j).boundingBox())!
      expect(Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) <= 1 || Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) <= 1).toBe(true)
    }
  }
  const excellence = page.locator('.page-home > app-content-block').nth(4)
  await expect(excellence.locator('.specialty-card')).toHaveCount(8)
  await expect(excellence.getByText('Cirugía Bariatrica', { exact: true })).toBeVisible()
})

test('home specialists collage and story cards remain in separate columns', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const photo = page.locator('.page-home > app-content-block').nth(5).locator('img').first()
  expect((await photo.boundingBox())?.width).toBeGreaterThan(390)
  const cards = page.locator('.page-home > app-content-block').nth(6).locator('.story-card')
  await expect(cards).toHaveCount(4)
  const boxes = await cards.evaluateAll(elements => elements.map(element => element.getBoundingClientRect().toJSON()))
  expect(boxes[1].x).toBeGreaterThan(boxes[0].x + boxes[0].width - 1)
})

test('home rationale and news show illustrated cards rather than plain text', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.page-home > app-content-block').nth(7).locator('.reason-card')).toHaveCount(4)
  const news = page.locator('.page-home > app-content-block').nth(8).locator('.news-card')
  await expect(news).toHaveCount(4)
  await expect(news.first().locator('img')).toHaveAttribute('src', /Portada-paginas-web-noticia/)
})
