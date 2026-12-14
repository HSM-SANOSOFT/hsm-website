import { test } from '@playwright/test'
import { resolve } from 'node:path'

for (const width of [390, 1440]) {
  test(`capture Inicio and approved F reference at ${width}`, async ({ page, browser }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.route('**/*', route => route.request().isNavigationRequest() && route.request().frame() !== page.mainFrame() ? route.abort() : route.continue())
    await page.goto('/')
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].filter(image => image.loading !== 'lazy' || image.complete).map(image => image.decode().catch(() => {}))) })
    await page.screenshot({ path: `docs/parity/inicio-vs-f/inicio-${width}.png`, fullPage: true, animations: 'disabled' })
    const reference = await browser.newPage({ viewport: { width, height: 844 } })
    await reference.goto(`file://${resolve(`docs/design/direction-f/f-${width === 390 ? 'phone' : 'desktop'}.html`)}`)
    await reference.screenshot({ path: `docs/parity/inicio-vs-f/reference-${width}.png`, fullPage: true, animations: 'disabled' })
    await reference.close()
  })
}
