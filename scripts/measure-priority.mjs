import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import pixelmatch from 'pixelmatch'

const root = new URL('..', import.meta.url).pathname
const manifest = JSON.parse(await readFile('/root/import/screens-live/capture-manifest.json', 'utf8'))
const groups = new Map()
for (const entry of manifest) {
  const list = groups.get(entry.slug) ?? []
  list.push(entry)
  groups.set(entry.slug, list)
}
const rows = []
for (const [slug, captures] of groups) {
  const group = slug.startsWith('dr-') && slug !== 'dr-raul-santamaria' && !slug.includes('reconocimiento') ? 'medicos' : 'pages'
  const folder = join(root, 'docs/parity', group, slug)
  const percentages = {}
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
  }
  const verdict = Object.values(percentages).every(value => value <= 2) ? 'matches' : Object.values(percentages).every(value => value <= 10) ? 'minor diffs' : 'major diffs'
  const file = join(folder, 'report.md')
  let report = await readFile(file, 'utf8')
  report = report.replace(/- Verdict: \*\*[^*]+\*\*[^\n]*/, `- Verdict: **${verdict}** (pixelmatch 375: ${percentages[375]}%, 768: ${percentages[768]}%, 1440: ${percentages[1440]}%; threshold 0.1)`)
  report = report.replace(/- \*\*Verdict: [^\n]+/, `- **Verdict: ${verdict}.** Pixelmatch: 375 **${percentages[375]}%**, 768 **${percentages[768]}%**, 1440 **${percentages[1440]}%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.`)
  await writeFile(file, report)
  rows.push({ slug, ...percentages, verdict })
  console.log(`${slug} ${percentages[375]}% ${percentages[768]}% ${percentages[1440]}% ${verdict}`)
}
await writeFile(join(root, 'docs/parity/priority-measurements.json'), JSON.stringify(rows, null, 2) + '\n')
