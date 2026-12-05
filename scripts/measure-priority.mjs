import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import pixelmatch from 'pixelmatch'
import { chromium } from '@playwright/test'

const root = new URL('..', import.meta.url).pathname
const manifest = JSON.parse(await readFile('/root/import/screens-live/capture-manifest.json', 'utf8'))
const groups = new Map()
for (const entry of manifest) {
  const list = groups.get(entry.slug) ?? []
  list.push(entry)
  groups.set(entry.slug, list)
}
const rows = []
const browser = await chromium.launch()
for (const [slug, captures] of groups) {
  const group = slug.startsWith('dr-') && slug !== 'dr-raul-santamaria' && !slug.includes('reconocimiento') ? 'medicos' : 'pages'
  const folder = join(root, 'docs/parity', group, slug)
  const percentages = {}
  const contactMasked = {}
  for (const { width } of captures) {
    const live = join('/root/import/screens-live', `${slug}-${width}.png`)
    const local = join(folder, `new-${width}.png`)
    const [old, current] = await Promise.all([sharp(live).metadata(), sharp(local).metadata()])
    // Compare equal, native viewport widths. Pad shorter pages white rather
    // than scaling their content, so extra/missing vertical sections count.
    // The source directory at 768px overflows to 1623px; crop its right side
    // to the viewport, while its overflow remains an explicit report item.
    const height = Math.max(old.height, current.height)
    const size = { width, height, channels: 4 }
    const input = await sharp(live).extract({ left: 0, top: 0, width: Math.min(width, old.width), height: old.height }).extend({ top: 0, bottom: height - old.height, left: 0, right: width - Math.min(width, old.width), background: '#fff' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const output = await sharp(local).extract({ left: 0, top: 0, width: Math.min(width, current.width), height: current.height }).extend({ top: 0, bottom: height - current.height, left: 0, right: width - Math.min(width, current.width), background: '#fff' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    if (input.info.width !== size.width || output.info.width !== size.width) throw new Error(`${slug} ${width}: bad alignment`)
    const differences = pixelmatch(input.data, output.data, null, width, height, { threshold: 0.1 })
    percentages[width] = Number((100 * differences / (width * height)).toFixed(2))
    if (slug === 'contactanos') {
      const page = await browser.newPage({ viewport: { width, height: 900 } })
      await page.goto('http://127.0.0.1:3000/contactanos/', { waitUntil: 'networkidle' })
      const bounds = await page.locator('.elementor-490 > .e-con').nth(2).boundingBox()
      const form = await page.locator('.contact-form').boundingBox()
      const info = await page.locator('.elementor-490 [data-id="4c762b54"]').boundingBox()
      await page.close()
      if (!bounds || !form || !info) throw new Error(`Contact form region missing at ${width}`)
      const source = await browser.newPage({ viewport: { width, height: 900 } })
      await source.goto('https://hospitalsantamaria.com.ec/contactanos/', { waitUntil: 'domcontentloaded' })
      const sourceBounds = await source.locator('.elementor-490 > .e-con').nth(2).boundingBox()
      const sourceInfo = await source.locator('.elementor-490 [data-id="4c762b54"]').boundingBox()
      await source.close()
      if (!sourceBounds || !sourceInfo) throw new Error(`Source contact region missing at ${width}`)
      // Compare the whole source page. The contact form grows the local section;
      // align the next section, and on mobile align the info card inside it.
      // Only form-inner pixels are masked; section borders, info cards, map
      // placeholder and footer remain in the comparison.
      const liveEnd = Math.round(sourceBounds.y + sourceBounds.height)
      const localEnd = Math.round(bounds.y + bounds.height)
      const infoShift = Math.round(info.y - sourceInfo.y)
      const tailShift = localEnd - liveEnd
      const masked = Buffer.from(input.data.subarray(0, width * old.height * 4))
      const adjusted = Buffer.alloc(masked.length, 255)
      const innerLeft = Math.max(0, Math.ceil(form.x + (width < 768 ? 18 : 35)))
      const innerRight = Math.min(width, Math.floor(form.x + form.width - (width < 768 ? 18 : 35)))
      const formTop = Math.max(0, Math.floor(form.y))
      const formEnd = Math.min(liveEnd, Math.ceil(form.y + form.height))
      const sourceInfoTop = Math.floor(sourceInfo.y)
      const localInfoTop = Math.floor(info.y)
      for (let y = 0; y < old.height; y++) {
        const localY = y >= liveEnd ? y + tailShift : y >= sourceInfoTop && localInfoTop > sourceInfoTop ? y + infoShift : y
        if (localY >= 0 && localY < current.height) output.data.copy(adjusted, y * width * 4, localY * width * 4, (localY + 1) * width * 4)
        if (y >= formTop && y < formEnd && !(localInfoTop > sourceInfoTop && y >= sourceInfoTop)) {
          for (let x = innerLeft; x < innerRight; x++) {
            const index = (y * width + x) * 4
            masked.copy(adjusted, index, index, index + 4)
          }
        }
      }
      contactMasked[width] = Number((100 * pixelmatch(masked, adjusted, null, width, old.height, { threshold: 0.1 }) / (width * old.height)).toFixed(2))
    }
  }
  const verdict = slug === 'contactanos' && Object.values(contactMasked).every(value => value <= 2) ? 'matches (form intentional)' : Object.values(percentages).every(value => value <= 2) ? 'matches' : Object.values(percentages).every(value => value <= 10) ? 'minor diffs' : 'major diffs'
  const file = join(folder, 'report.md')
  let report = await readFile(file, 'utf8')
  report = report.replace(/- Verdict: \*\*[^*]+\*\*[^\n]*/, `- Verdict: **${verdict}** (pixelmatch 375: ${percentages[375]}%, 768: ${percentages[768]}%, 1440: ${percentages[1440]}%; threshold 0.1)`)
  report = report.replace(/- \*\*Verdict: [^\n]+/, `- **Verdict: ${verdict}.** Pixelmatch: 375 **${percentages[375]}%**, 768 **${percentages[768]}%**, 1440 **${percentages[1440]}%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.`)
  if (slug === 'contactanos') {
    const note = `- **Intentional diff (visible safe contact form):** source MetForm mounts into an empty JS wrapper; Nuxt keeps the local non-forwarding form visible. Masking only the local form's inner area and aligning the info card and following section yields 375 **${contactMasked[375]}%**, 768 **${contactMasked[768]}%**, 1440 **${contactMasked[1440]}%**. The raw scores above include the intentional form and remain published.`
    report = report.replace(/\n- \*\*Intentional diff \(visible safe contact form\):\*\*[^\n]*/, '')
    report = `${report.trimEnd()}\n\n${note}\n`
  }
  await writeFile(file, report)
  rows.push({ slug, ...percentages, ...(slug === 'contactanos' ? { masked: contactMasked } : {}), verdict })
  console.log(`${slug} ${percentages[375]}% ${percentages[768]}% ${percentages[1440]}% ${verdict}`)
}
await browser.close()
await writeFile(join(root, 'docs/parity/priority-measurements.json'), JSON.stringify(rows, null, 2) + '\n')
