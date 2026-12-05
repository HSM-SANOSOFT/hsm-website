import { readFile, mkdir, writeFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from '@playwright/test'
import sharp from 'sharp'

const root = new URL('..', import.meta.url).pathname
const liveRoot = '/root/import/screens-live'
const manifest = JSON.parse(await readFile(join(liveRoot, 'capture-manifest.json'), 'utf8'))
const priority = [...new Map(manifest.map(({ slug, path }) => [slug, path])).entries()]
const requested = process.argv.slice(2)
const selected = requested.length ? priority.filter(([slug]) => requested.includes(slug)) : priority
if (!selected.length) throw new Error('No captured priority pages for these slugs')
const browser = await chromium.launch()

for (const [slug, path] of selected) {
  const group = slug.startsWith('dr-') && slug !== 'dr-raul-santamaria' && !slug.includes('reconocimiento') ? 'medicos' : 'pages'
  const folder = join(root, 'docs/parity', group, slug)
  await mkdir(folder, { recursive: true })
  const rows = []
  for (const width of [375, 768, 1440]) {
    const live = join(liveRoot, `${slug}-${width}.png`)
    await access(live)
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    // Capturing our own page must not enter the patient application.
    await page.route('**/*', route => route.request().isNavigationRequest() && route.request().frame() !== page.mainFrame() ? route.abort() : route.continue())
    const response = await page.goto('http://127.0.0.1:3000' + path, { waitUntil: 'domcontentloaded', timeout: 30000 })
    if (response?.status() !== 200) throw new Error(`Nuxt ${slug}: ${response?.status()}`)
    await page.waitForLoadState('networkidle', { timeout: 7000 }).catch(() => {})
    const target = join(folder, `new-${width}.png`)
    await page.screenshot({ path: target, fullPage: true, animations: 'disabled' })
    const [source, nuxt] = await Promise.all([sharp(live).metadata(), sharp(target).metadata()])
    rows.push(`| ${width} | ${source.width}×${source.height} | ${nuxt.width}×${nuxt.height} | [Live baseline](${live}) · [Nuxt](new-${width}.png) |`)
    if (width === 1440) {
      // Four equal-height, top-anchored bands preserve actual distance from
      // the top of each page. Do not rescale each page to the same total
      // height: that would hide spacing/section-position differences.
      const tiles = []
      const tileWidth = 570
      const tileHeight = 840
      const scale = tileWidth / Math.max(source.width, nuxt.width)
      const bandHeight = Math.round(tileHeight / scale)
      for (let quarter = 0; quarter < 4; quarter++) {
        for (const [side, file, meta] of [[0, live, source], [1, target, nuxt]]) {
          const y = bandHeight * quarter
          const available = Math.min(bandHeight, meta.height - y)
          const clipped = available > 0 ? await sharp(file).extract({ left: 0, top: y, width: meta.width, height: available }).resize({ width: tileWidth }).png().toBuffer() : null
          if (clipped) tiles.push({ input: clipped, left: side * (tileWidth + 16) + 12, top: quarter * (tileHeight + 32) + 42 })
        }
      }
      const label = Buffer.from('<svg width="1180" height="32"><rect width="1180" height="32" fill="#13448c"/><text x="15" y="23" fill="white" font-size="18" font-family="sans-serif">LIVE — 1440</text><text x="607" y="23" fill="white" font-size="18" font-family="sans-serif">NUXT — 1440</text></svg>')
      await sharp({ create: { width: 1180, height: 4 * (tileHeight + 32) + 24, channels: 4, background: '#e7ecf3' } }).composite([{ input: label, top: 0, left: 0 }, ...tiles]).jpeg({ quality: 72, mozjpeg: true }).toFile(join(folder, 'compare-1440.jpg'))
    }
    await page.close()
  }
  const report = join(folder, 'report.md')
  let text = await readFile(report, 'utf8')
  const marker = '\n## Live visual review\n'
  text = text.split(marker)[0]
  text += `${marker}\n- Baseline: read-only GETs of the live public page on 2026-12-04; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in \`/root/import/screens-live/\`.\n- [Compact 1440 side-by-side](compare-1440.jpg): four fixed-distance bands from the top, live on the left, Nuxt on the right. Compare the original 375/768 captures as well before downgrading a verdict.\n\n| Width | Live | Nuxt | Captures |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n\n- **Current verdict: major diffs** — pending section-by-section assessment against the new live baseline. Do not infer a match from matching text or screenshot heights.\n`
  await writeFile(report, text)
  console.log(`${slug}: comparison and 375/768/1440 Nuxt captures written`)
}
await browser.close()
