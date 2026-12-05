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
      await page.close()
      if (!bounds) throw new Error(`Contact form section missing at ${width}`)
      const source = await browser.newPage({ viewport: { width, height: 900 } })
      await source.goto('https://hospitalsantamaria.com.ec/contactanos/', { waitUntil: 'domcontentloaded' })
      const sourceBounds = await source.locator('.elementor-490 > .e-con').nth(2).boundingBox()
      await source.close()
      if (!sourceBounds) throw new Error(`Source contact section missing at ${width}`)
      // Exclude the whole contact-form section from both screenshots, not
      // only the form pixels. The form changes the section height and shifts
      // everything beneath it, which must be aligned before comparison.
      const top = Math.max(0, Math.floor(Math.min(bounds.y, sourceBounds.y)))
      const liveBottom = Math.ceil(sourceBounds.y + sourceBounds.height)
      const nuxtBottom = Math.ceil(bounds.y + bounds.height)
      const remaining = Math.max(old.height - liveBottom, current.height - nuxtBottom)
      const compareHeight = top + remaining
      const crop = async (file, original, bottom) => {
        const first = await sharp(file).extract({ left: 0, top: 0, width, height: top }).ensureAlpha().raw().toBuffer()
        const tailHeight = original.height - bottom
        const tail = tailHeight > 0 ? await sharp(file).extract({ left: 0, top: bottom, width, height: tailHeight }).ensureAlpha().raw().toBuffer() : Buffer.alloc(0)
        const combined = Buffer.alloc(width * compareHeight * 4, 255)
        first.copy(combined)
        tail.copy(combined, first.length)
        return combined
      }
      const [a, b] = await Promise.all([crop(live, old, liveBottom), crop(local, current, nuxtBottom)])
      contactMasked[width] = Number((100 * pixelmatch(a, b, null, width, compareHeight, { threshold: 0.1 }) / (width * compareHeight)).toFixed(2))
    }
  }
  const verdict = Object.values(percentages).every(value => value <= 2) ? 'matches' : Object.values(percentages).every(value => value <= 10) ? 'minor diffs' : 'major diffs'
  const file = join(folder, 'report.md')
  let report = await readFile(file, 'utf8')
  report = report.replace(/- Verdict: \*\*[^*]+\*\*[^\n]*/, `- Verdict: **${verdict}** (pixelmatch 375: ${percentages[375]}%, 768: ${percentages[768]}%, 1440: ${percentages[1440]}%; threshold 0.1)`)
  report = report.replace(/- \*\*Verdict: [^\n]+/, `- **Verdict: ${verdict}.** Pixelmatch: 375 **${percentages[375]}%**, 768 **${percentages[768]}%**, 1440 **${percentages[1440]}%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.`)
  if (slug === 'contactanos') {
    const note = `- **Intentional diff (visible safe contact form):** source MetForm mounts into an empty JS wrapper; Nuxt keeps the local non-forwarding form visible. Excluding the entire form section from both pages and re-aligning the following content yields 375 **${contactMasked[375]}%**, 768 **${contactMasked[768]}%**, 1440 **${contactMasked[1440]}%**. Unmasked scores above remain the page-level verdict.`
    report = report.replace(/\n- \*\*Intentional diff \(visible safe contact form\):\*\*[^\n]*/, '')
    report = `${report.trimEnd()}\n\n${note}\n`
  }
  await writeFile(file, report)
  rows.push({ slug, ...percentages, ...(slug === 'contactanos' ? { masked: contactMasked } : {}), verdict })
  console.log(`${slug} ${percentages[375]}% ${percentages[768]}% ${percentages[1440]}% ${verdict}`)
}
await browser.close()
await writeFile(join(root, 'docs/parity/priority-measurements.json'), JSON.stringify(rows, null, 2) + '\n')
