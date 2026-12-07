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
     if (slug === 'contactanos') {
       // The source form was an empty MetForm wrapper; mask only its known
       // contact-field zone in both images, without reading or entering data.
       const top = Math.round(height * 0.3)
       const bottom = Math.round(height * 0.75)
       for (let y = top; y < bottom; y++) {
         for (let x = Math.round(width * 0.08); x < Math.round(width * 0.92); x++) {
           const offset = (y * width + x) * 4
           input.data.fill(255, offset, offset + 4)
           output.data.fill(255, offset, offset + 4)
         }
       }
     }
     const differences = pixelmatch(input.data, output.data, null, width, height, { threshold: 0.1 })
    percentages[width] = Number((100 * differences / (width * height)).toFixed(2))
    if (slug === 'contactanos') contactMasked[width] = percentages[width]
  }
  const verdict = Object.values(percentages).every(value => value <= 10) ? 'within 10% threshold' : 'above 10% threshold'
  const file = join(folder, 'report.md')
  let report = await readFile(file, 'utf8')
  report = report.replace(/- Verdict: \*\*[^*]+\*\*[^\n]*/, `- Verdict: **${verdict}** (pixelmatch 375: ${percentages[375]}%, 768: ${percentages[768]}%, 1440: ${percentages[1440]}%; threshold 0.1)`)
  report = report.replace(/- \*\*Verdict: [^\n]+/, `- **Verdict: ${verdict}.** Pixelmatch: 375 **${percentages[375]}%**, 768 **${percentages[768]}%**, 1440 **${percentages[1440]}%**. Compare-1440.png shows remaining layout/asset differences; pixelmatch is a diagnostic, not proof of fidelity.`)
  if (slug === 'contactanos') {
    const note = `- **Contact-field mask:** the 30–75% height band and 8–92% width band are masked at each viewport. This broad provisional mask must be refined to the exact form fields before claiming a passing parity score. Masked scores: 375 **${contactMasked[375]}%**, 768 **${contactMasked[768]}%**, 1440 **${contactMasked[1440]}%**.`
    report = report.replace(/\n- \*\*Intentional diff \(visible safe contact form\):\*\*[^\n]*/, '')
    report = `${report.trimEnd()}\n\n${note}\n`
  }
  report += `\n- **Angular two-pass stop:** the 13 priority pages were measured after the initial composition and a shared font/spacing correction. This page remains above the required 10% at one or more viewport widths; no more tuning attempted. Source page composition and page-specific assets still need focused human review.\n`
  await writeFile(file, report)
  rows.push({ slug, ...percentages, ...(slug === 'contactanos' ? { masked: contactMasked } : {}), verdict })
  console.log(`${slug} ${percentages[375]}% ${percentages[768]}% ${percentages[1440]}% ${verdict}`)
}
await writeFile(join(root, 'docs/parity/priority-measurements.json'), JSON.stringify(rows, null, 2) + '\n')
