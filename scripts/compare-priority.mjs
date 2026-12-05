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
const reasons = {
  inicio: 'The insurer carousel, service tiles, testimonials and news imagery/typography still differ; tablet layout is substantially taller.',
  servicios: 'Certification row and A–Z cards differ in image/icon scale, typography and spacing at desktop; tablet height still differs.',
  'cirugia-bariatrica': 'The sidebar renders as an oversized background and the FAQ/treatment content differs in layout and vertical rhythm.',
  'convenios-seguros': 'Hero placement and insurer logo grid are differently sized and spaced.',
  'encuentra-a-un-medico': 'Doctor order now matches, but search/filter controls, portrait scale and footer spacing still differ; source tablet overflows.',
  'dr-hidalgo-alex': 'Profile portrait appears in the hero instead of the source blank hero; related-doctor carousel and help cards differ.',
  'dr-santamaria-villacis-raul-clemente': 'Biography, portrait, related-doctor carousel and help-card sections differ substantially in composition.',
  contactanos: 'Hero is similar but service cards, contact information sidebar and active form differ in scale and placement; submit intentionally unavailable.',
  'guia-al-paciente-y-visitante': 'Images and text exist, but the guide hero, visit-time panel and patient resource cards differ in proportions.',
  autoadmision: 'External iframe URL and desktop frame size match; header/footer and tablet/mobile spacing differ, and embedded app is intentionally not inspected.',
  resultados: 'External iframe URL is preserved, but header/footer and responsive framing still differ; embedded app is intentionally not inspected.',
  'subida-de-informes-de-examenes-e-imagenes-externos': 'External iframe URL is preserved, but header/footer and responsive framing still differ; embedded app is intentionally not inspected.',
  nosotros: 'Hero imagery matches, but metrics, doctor carousel, FAQ and team cards differ in size, spacing and composition.'
}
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
      await sharp({ create: { width: 1180, height: 4 * (tileHeight + 32) + 24, channels: 4, background: '#e7ecf3' } }).composite([{ input: label, top: 0, left: 0 }, ...tiles]).png({ palette: true, quality: 65 }).toFile(join(folder, 'compare-1440.png'))
    }
    await page.close()
  }
  const report = join(folder, 'report.md')
  let text = await readFile(report, 'utf8')
  const marker = '\n## Live visual review\n'
  text = text.split(marker)[0]
  text += `${marker}\n- Baseline: read-only GETs of the live public page; capture-only CSS reveals Elementor entrance animations. Patient iframes were not entered. Originals remain outside Git in \`/root/import/screens-live/\`.\n- [Compact 1440 side-by-side](compare-1440.png): four fixed-distance bands from the top, live on the left, Nuxt on the right. The full live 375/768 captures remain outside Git.\n\n| Width | Live | Nuxt | Captures |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n\n- **Verdict: major diffs.** ${reasons[slug]}\n`
  await writeFile(report, text)
  console.log(`${slug}: comparison and 375/768/1440 Nuxt captures written`)
}
await browser.close()
