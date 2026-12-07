import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from '@playwright/test'

const base = new URL('..', import.meta.url).pathname
const manifest = JSON.parse(await readFile('/root/import/screens-live/capture-manifest.json', 'utf8'))
const priorities = new Map(manifest.map(({ slug, path }) => [slug, path]))
const requested = process.argv.slice(2)
const selected = [...priorities].filter(([slug]) => !requested.length || requested.includes(slug))
if (!selected.length) throw new Error('No priority paths matched')
const destination = join(base, 'docs/parity/layout-spec')
await mkdir(destination, { recursive: true })
const browser = await chromium.launch()

async function captureLayout(page) {
  return page.evaluate(() => {
    const box = node => {
      const { x, y, width, height } = node.getBoundingClientRect()
      return { x: Math.round(x), y: Math.round(y + scrollY), width: Math.round(width), height: Math.round(height) }
    }
    const style = node => {
      const css = getComputedStyle(node)
      return {
        backgroundColor: css.backgroundColor, backgroundImage: css.backgroundImage,
        backgroundSize: css.backgroundSize, backgroundPosition: css.backgroundPosition,
        display: css.display, gridTemplateColumns: css.gridTemplateColumns,
        flexDirection: css.flexDirection, gap: css.gap, columnGap: css.columnGap,
        padding: css.padding, border: css.border, borderRadius: css.borderRadius,
        boxShadow: css.boxShadow, color: css.color,
        fontFamily: css.fontFamily, fontSize: css.fontSize,
        fontWeight: css.fontWeight, lineHeight: css.lineHeight, letterSpacing: css.letterSpacing,
      }
    }
    const descriptor = node => ({ box: box(node), style: style(node) })
    const pick = selector => document.querySelector(selector)
    const header = pick('header')
    const footer = pick('footer')
    const main = pick('main')
    if (!header || !footer || !main) throw new Error('Missing shell in reference')
    const visible = node => {
      const rect = node.getBoundingClientRect()
      const css = getComputedStyle(node)
      return rect.width > 0 && rect.height > 0 && css.display !== 'none' && css.visibility !== 'hidden'
    }
    const nodes = (container, selector, limit = 24) => [...container.querySelectorAll(selector)].filter(visible).slice(0, limit).map(node => ({ ...descriptor(node), text: node.tagName === 'IMG' ? node.getAttribute('alt') || '' : (node.textContent || '').trim().slice(0, 160), tag: node.tagName.toLowerCase(), src: node.tagName === 'IMG' ? node.getAttribute('src') : null }))
    const topSections = main.querySelector(':scope > div > div') ?? main.querySelector(':scope > div') ?? main
    const sections = [...topSections.children].filter(visible).map(node => ({
      ...descriptor(node),
      headings: nodes(node, 'h1, h2, h3, h4', 16),
      bodyText: nodes(node, 'p', 12),
      buttons: nodes(node, 'button, a[class*="button"], a[role="button"]', 16),
      images: nodes(node, 'img', 24),
      cards: nodes(node, 'article, .products > li, [class*="card"]', 12),
      columns: [...node.children].filter(visible).slice(0, 12).map(descriptor),
    }))
    const form = pick('form.contact-form, form[class*="metform"], .metform-form-content, form[action*="metform"]')
    return {
      documentWidth: document.documentElement.scrollWidth,
      header: { ...descriptor(header), links: nodes(header, 'a', 30), images: nodes(header, 'img', 6) },
      footer: { ...descriptor(footer), links: nodes(footer, 'a', 30), headings: nodes(footer, 'h1,h2,h3,h4', 12) },
      sections,
      formBounds: form && visible(form) ? box(form) : null,
    }
  })
}

try {
  for (const [slug, path] of selected) {
    const spec = { path, source: 'read-only Nuxt rendered layout at http://127.0.0.1:3000; numeric measurements only', viewports: {} }
    for (const width of [375, 768, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
      await page.route('**/*', route => route.request().isNavigationRequest() && route.request().frame() !== page.mainFrame() ? route.abort() : route.continue())
      const response = await page.goto(`http://127.0.0.1:3000${path}`, { waitUntil: 'domcontentloaded', timeout: 30000 })
      if (response?.status() !== 200) throw new Error(`${slug} ${width}: ${response?.status()}`)
      await page.waitForLoadState('networkidle', { timeout: 3500 }).catch(() => {})
      spec.viewports[width] = await captureLayout(page)
      await page.close()
    }
    await writeFile(join(destination, `${slug}.json`), JSON.stringify(spec, null, 2) + '\n')
    console.log(`${slug}: extracted 375/768/1440 layout metrics`)
  }
} finally {
  await browser.close()
}
