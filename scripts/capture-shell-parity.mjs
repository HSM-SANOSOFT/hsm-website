import { readFile, mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import sharp from 'sharp'

const output = new URL('../docs/parity/site-shell/', import.meta.url)
const browser = await chromium.launch()
await mkdir(output, { recursive: true })

try {
  for (const [name, width, reference] of [
    ['desktop', 1440, '/root/scratch/specs/design-f/f-desktop.html'],
    ['phone', 390, '/root/scratch/specs/design-f/f-phone.html'],
  ]) {
    const old = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
    const current = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
    try {
      await old.setContent(await readFile(reference, 'utf8'))
      await current.route('**/*', route => route.request().isNavigationRequest() && route.request().frame() !== current.mainFrame() ? route.abort() : route.continue())
      await current.goto('http://127.0.0.1:4200/', { waitUntil: 'domcontentloaded' })
      await Promise.all([old.evaluate(() => document.fonts.ready), current.evaluate(() => document.fonts.ready)])
      for (const part of ['header', 'footer']) {
        const oldImage = part === 'header'
          ? await old.screenshot({ clip: { x: 0, y: 0, width, height: name === 'phone' ? 126 : 147 } })
          : await old.locator('body > div > footer').screenshot()
        const newImage = part === 'header'
          ? await current.locator('header.site-header').screenshot()
          : await current.locator('footer.site-footer').screenshot()
        const left = await sharp(oldImage).metadata()
        const right = await sharp(newImage).metadata()
        const height = Math.max(left.height, right.height)
        const labels = Buffer.from(`<svg width="${width * 2}" height="32"><rect width="100%" height="100%" fill="#082650"/><text x="12" y="22" fill="white" font-size="15">F reference</text><text x="${width + 12}" y="22" fill="white" font-size="15">Branch</text></svg>`)
        await sharp({ create: { width: width * 2, height: height + 32, channels: 4, background: '#ffffff' } })
          .composite([{ input: labels, top: 0, left: 0 }, { input: oldImage, top: 32, left: 0 }, { input: newImage, top: 32, left: width }])
          .png().toFile(new URL(`${name}-${part}.png`, output).pathname)
      }
      if (name === 'phone') {
        await current.getByRole('button', { name: 'Abrir menú' }).click()
        await current.getByRole('dialog', { name: 'Menú' }).screenshot({ path: new URL('phone-menu.png', output).pathname })
      }
    } finally {
      await Promise.all([old.close(), current.close()])
    }
  }
} finally {
  await browser.close()
}
